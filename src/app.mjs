// app.mjs, interface da Cesta que Troca (DOM, sem framework).
// Segurança: nenhum dado do usuário entra via HTML dinâmico; tudo é
// montado com createElement/textContent. Nada sai do navegador.
import {
  calor, faixaCalor, formatarBRL, formatarPct, formatarQtd,
  gerarJson, gerarListaCsv, gerarListaTexto, montarLinhas, porGrupo,
  rankingTrocas, resumoCesta, simularTroca, validarParametros,
} from "./analytics.mjs";
import { CESTA, CHECKLIST_COMPRA, CONTEXTO_REAL, FONTE_IBGE, ROTULO_ESTIMATIVA } from "./data.mjs";
import { parseCsvPrecos } from "./pipeline.mjs";

// Frame-buster (Pages não permite header frame-ancestors; A39/A7).
if (window.top !== window.self) {
  try { if (window.top) window.top.location.href = window.self.location.href; } catch { /* cross-origin: segue */ }
}

/**
 * Busca por id com tipo aberto: os ids são do index.html deste repo e os
 * elementos variam (input/select/button); o restante do arquivo é
 * conferido por tsc --checkJs (npm run typecheck, A107).
 * @type {(id: string) => any}
 */
const $ = (id) => document.getElementById(id);
function el(tag, classe, texto) {
  const n = document.createElement(tag);
  if (classe) n.className = classe;
  if (texto !== undefined) n.textContent = texto;
  return n;
}

const estado = {
  parametros: { pessoas: 4, fatorRegionalPct: 100, orcamento: 2800 },
  edicoes: {}, // id -> { preco?, qtdMes?, precoSubstituto?, trocar? }
  filtroGrupo: "",
  simItemId: "tomate",
  sim: null, // valores do simulador quando o usuário mexe
};

function linhas() {
  return montarLinhas(CESTA, estado.parametros, estado.edicoes);
}

function renderContexto() {
  $("aviso-origem").textContent = ROTULO_ESTIMATIVA;
  const caixa = $("contexto-kpis");
  caixa.replaceChildren();
  for (const c of CONTEXTO_REAL) {
    const card = el("article", "kpi kpi-total");
    card.append(el("p", "kpi-valor", c.exibicao), el("p", "kpi-rotulo", c.rotulo));
    const f = el("p", "fonte", `${c.periodo} · Fonte: ${c.fonte.nome}, ${c.fonte.publicadoEm}. `);
    const a = el("a", null, "Conferir no IBGE");
    a.href = c.fonte.url; a.rel = "noopener noreferrer"; a.target = "_blank";
    f.append(a);
    card.append(f);
    caixa.append(card);
  }
  $("contexto-fonte").textContent =
    `Fonte única do bloco oficial: ${FONTE_IBGE.nome}, divulgado em ${FONTE_IBGE.publicadoEm} (conferido em ${FONTE_IBGE.verificadoEm}).`;
  const fontes = $("fontes-lista");
  fontes.replaceChildren();
  const p = el("p");
  p.append(document.createTextNode(`Oficial: ${FONTE_IBGE.nome} (${FONTE_IBGE.publicadoEm}), `));
  const a = el("a", null, FONTE_IBGE.url);
  a.href = FONTE_IBGE.url; a.rel = "noopener noreferrer"; a.target = "_blank";
  p.append(a, document.createTextNode(". Estimativas: preços/quantidades/variações editáveis declarados no código (src/data.mjs), nunca apresentados como oficiais."));
  fontes.append(p);
}

function renderResumo(ls) {
  const r = resumoCesta(ls, estado.parametros);
  $("kpi-total").textContent = formatarBRL(r.total);
  $("kpi-total-detalhe").textContent =
    `${estado.parametros.pessoas} pessoa(s) · maior peso: ${r.maiorPeso.nome} (${formatarBRL(r.maiorPeso.custo)})`;
  $("kpi-escolhido").textContent = formatarBRL(r.totalEscolhido);
  $("kpi-escolhido-detalhe").textContent =
    r.trocas ? `${r.trocas} troca(s) marcada(s)` : "nenhuma troca marcada ainda";
  $("kpi-economia").textContent = formatarBRL(r.economia);
  $("kpi-economia-detalhe").textContent =
    `${formatarPct(r.economiaPct)} da cesta · ${formatarBRL(r.economiaAno)} em 12 meses · teto trocando tudo que compensa: ${formatarBRL(r.economiaMaxima)}/mês`;
  $("kpi-inflacao").textContent = formatarPct(r.varMesPonderada);
  $("kpi-inflacao-detalhe").textContent =
    `média ponderada pelo custo (oficial + estimativas) · maior alta: ${r.maiorAlta.nome} ${formatarPct(r.maiorAlta.variacaoMes)} no mês`;
  const v = $("veredito");
  if (r.dentroDoOrcamento === null) {
    v.textContent = `Cesta escolhida: ${formatarBRL(r.totalEscolhido)}/mês. Defina um orçamento para ver se cabe.`;
    v.classList.remove("estourou");
  } else if (r.dentroDoOrcamento) {
    v.textContent = `Cabe no orçamento: ${formatarBRL(r.totalEscolhido)} de ${formatarBRL(estado.parametros.orcamento)}, sobram ${formatarBRL(r.folgaOrcamento)}${r.economia > 0 ? `, com ${formatarBRL(r.economia)}/mês de economia das trocas (${formatarBRL(r.economiaAno)}/ano)` : ""}.`;
    v.classList.remove("estourou");
  } else {
    v.textContent = `Estourou o orçamento em ${formatarBRL(-r.folgaOrcamento)} (${formatarBRL(r.totalEscolhido)} de ${formatarBRL(estado.parametros.orcamento)}). Maior economia disponível: trocar ${r.maiorEconomia.nome} por ${r.maiorEconomia.substituto.nome} corta ${formatarBRL(r.maiorEconomia.economia)}/mês.`;
    v.classList.add("estourou");
  }
  return r;
}

function inputNumero(valor, passo, rotulo, aoMudar) {
  const input = el("input");
  input.type = "number"; input.min = "0"; input.step = passo;
  input.value = String(valor); input.setAttribute("aria-label", rotulo);
  input.addEventListener("change", () => aoMudar(input.value));
  return input;
}

function renderTabela(ls) {
  const corpo = $("tabela-cesta").querySelector("tbody");
  corpo.replaceChildren();
  for (const l of ls) {
    if (estado.filtroGrupo && l.grupo !== estado.filtroGrupo) continue;
    const tr = el("tr", l.trocar ? "trocado" : null);
    const tdNome = el("td");
    tdNome.append(el("strong", null, l.nome), el("div", "nota", `por ${l.unidade}`));
    tr.append(tdNome, el("td", null, l.grupo));
    const tdPreco = el("td");
    tdPreco.append(inputNumero(estado.edicoes[l.id]?.preco ?? l.preco, "0.1", `Preço de ${l.nome}`, (v) => {
      estado.edicoes[l.id] = { ...estado.edicoes[l.id], preco: Number(v) };
      atualizar();
    }));
    tr.append(tdPreco);
    const tdQtd = el("td");
    tdQtd.append(inputNumero(estado.edicoes[l.id]?.qtdMes ?? l.qtdMes, "0.5", `Quantidade mensal por pessoa de ${l.nome}`, (v) => {
      estado.edicoes[l.id] = { ...estado.edicoes[l.id], qtdMes: Number(v) };
      atualizar();
    }));
    tr.append(tdQtd);
    tr.append(el("td", null, formatarBRL(l.custo)));
    const tdMes = el("td", `var var-${faixaCalor(l.variacaoMes)}`, formatarPct(l.variacaoMes));
    const td12 = el("td", l.variacao12m === null ? "nota" : `var var-${faixaCalor(l.variacao12m)}`,
      l.variacao12m === null ? "sem dado oficial" : formatarPct(l.variacao12m));
    tr.append(tdMes, td12);
    const tdOrigem = el("td");
    tdOrigem.append(el("span", `selo selo-${l.origem}`,
      l.origem === "oficial" ? "oficial IBGE 11/12/2026" : "estimativa editável"));
    tr.append(tdOrigem);
    const tdSub = el("td");
    tdSub.append(el("div", null, l.substituto.nome),
      el("div", "nota", `${formatarBRL(l.precoSubstitutoEfetivo)}/${l.substituto.unidade} · fator ${formatarQtd(l.substituto.fator)}`));
    tr.append(tdSub);
    tr.append(el("td", null, `${formatarBRL(l.economia)} (${formatarPct(l.economiaPct, 0)})`));
    const tdTrocar = el("td");
    const check = el("input");
    check.type = "checkbox"; check.checked = l.trocar;
    check.setAttribute("aria-label", `Trocar ${l.nome} por ${l.substituto.nome}`);
    check.addEventListener("change", () => {
      estado.edicoes[l.id] = { ...estado.edicoes[l.id], trocar: check.checked };
      atualizar();
    });
    tdTrocar.append(check);
    tr.append(tdTrocar);
    corpo.append(tr);
  }
}

function renderGrupos(ls) {
  const caixa = $("grupos");
  caixa.replaceChildren();
  for (const g of porGrupo(ls)) {
    const card = el("article", "grupo");
    card.append(el("h4", null, g.grupo));
    const trilho = el("div", "barra-peso");
    const preenchida = el("div");
    preenchida.style.width = `${Math.min(100, g.pesoPct)}%`;
    trilho.append(preenchida);
    card.append(trilho);
    card.append(el("p", "fonte",
      `${formatarBRL(g.custo)}/mês · ${formatarPct(g.pesoPct, 1).replace("+", "")} da cesta · alta média ${formatarPct(g.varMesPonderada)} no mês${g.economia > 0 ? ` · economia marcada ${formatarBRL(g.economia)}` : ""}`));
    caixa.append(card);
  }
}

function classeCalor(v) {
  const c = calor(v);
  if (v < 0) return "calor-0";
  return `calor-${Math.min(5, Math.floor(c * 6))}`;
}

function renderCalor(ls) {
  const mapa = $("mapa-calor");
  mapa.replaceChildren();
  const total = ls.reduce((s, l) => s + l.custo, 0) || 1;
  for (const l of [...ls].sort((a, b) => b.custo - a.custo)) {
    const peso = (l.custo / total) * 100;
    const bloco = el("button", `bloco ${classeCalor(l.variacaoMes)}`);
    bloco.type = "button";
    bloco.style.flex = `1 1 ${Math.max(120, Math.min(340, peso * 22))}px`;
    bloco.append(
      el("span", "b-selo", l.origem === "oficial" ? "oficial IBGE" : "estimativa"),
      el("span", "b-nome", l.nome),
      el("span", "b-var", formatarPct(l.variacaoMes)),
      el("span", "b-custo", `${formatarBRL(l.custo)}/mês · ${formatarPct(peso, 1).replace("+", "")} da cesta`),
    );
    bloco.addEventListener("click", () => {
      estado.simItemId = l.id;
      estado.sim = null;
      $("calor-detalhe").textContent =
        `${l.nome}: ${formatarPct(l.variacaoMes)} no mês${l.variacao12m === null ? "" : `, ${formatarPct(l.variacao12m)} em 12 meses`} (${l.origem === "oficial" ? "oficial IBGE, 11/12/2026" : "estimativa editável"}). Custo ${formatarBRL(l.custo)}/mês; trocar por ${l.substituto.nome} economiza ${formatarBRL(l.economia)}/mês. Item enviado ao simulador abaixo.`;
      atualizar();
    });
    mapa.append(bloco);
  }
  const grafico = $("grafico-altas");
  grafico.replaceChildren();
  const ordenadas = [...ls].sort((a, b) => b.variacaoMes - a.variacaoMes);
  const maxLog = Math.log1p(Math.max(1, ordenadas[0].variacaoMes));
  for (const l of ordenadas) {
    const linha = el("div", "barra-linha");
    const trilho = el("div", "barra-trilho");
    const preenchida = el("div", "barra-preenchida");
    const largura = l.variacaoMes <= 0 ? 2 : Math.max(3, (Math.log1p(l.variacaoMes) / maxLog) * 100);
    preenchida.style.width = `${largura}%`;
    trilho.append(preenchida);
    linha.append(el("span", null, l.nome), trilho,
      el("span", `var var-${faixaCalor(l.variacaoMes)}`, formatarPct(l.variacaoMes)));
    grafico.append(linha);
  }
}

function valoresSim(ls) {
  const l = ls.find((x) => x.id === estado.simItemId) ?? ls[0];
  if (!estado.sim || estado.sim.id !== l.id) {
    estado.sim = {
      id: l.id,
      precoItem: Math.round(l.precoEfetivo * 100) / 100,
      qtd: Math.round(l.qtdEfetiva * 100) / 100,
      precoSubstituto: Math.round(l.precoSubstitutoEfetivo * 100) / 100,
      fator: l.substituto.fator,
    };
  }
  return { linha: l, valores: estado.sim };
}

function renderSimulador(ls) {
  const select = $("sim-item");
  if (!select.options.length) {
    for (const item of CESTA) {
      const opt = el("option", null, `${item.nome} → ${item.substituto.nome}`);
      opt.value = item.id;
      select.append(opt);
    }
  }
  select.value = estado.simItemId;
  const { linha: l, valores } = valoresSim(ls);
  $("sim-nota").textContent = `${l.substituto.nota} (${l.origem === "oficial" ? "variação oficial IBGE 11/12/2026" : "estimativa editável"}: ${formatarPct(l.variacaoMes)} no mês)`;
  $("sim-preco").value = String(valores.precoItem);
  $("sim-qtd").value = String(valores.qtd);
  $("sim-preco-sub").value = String(valores.precoSubstituto);
  $("sim-fator").value = String(valores.fator);
  const s = simularTroca(valores);
  const kpis = $("sim-kpis");
  kpis.replaceChildren();
  const cards = [
    ["kpi kpi-total", formatarBRL(s.custoItem), `custo atual: ${l.nome}`, `${formatarQtd(s.qtd)} ${l.unidade} × ${formatarBRL(s.precoItem)}`],
    ["kpi kpi-escolhido", formatarBRL(s.custoSub), `custo trocado: ${l.substituto.nome}`, `${formatarQtd(s.qtdSub)} ${l.substituto.unidade} × ${formatarBRL(s.precoSubstituto)} (fator ${formatarQtd(s.fator)})`],
    ["kpi kpi-economia", formatarBRL(s.economia), "economia estimada por mês", `${formatarPct(s.economiaPct)} do item · ${formatarBRL(s.economiaAno)} em 12 meses`],
  ];
  for (const [classe, valor, rotulo, detalhe] of cards) {
    const card = el("article", classe);
    card.append(el("p", "kpi-valor", valor), el("p", "kpi-rotulo", rotulo), el("p", "fonte", detalhe));
    kpis.append(card);
  }
  $("sim-conta").textContent =
    `Conta aberta: ${formatarQtd(s.qtd)} × ${formatarBRL(s.precoItem)} = ${formatarBRL(s.custoItem)}; ` +
    `substituto: ${formatarQtd(s.qtd)} × fator ${formatarQtd(s.fator)} = ${formatarQtd(s.qtdSub)} ${l.substituto.unidade} × ${formatarBRL(s.precoSubstituto)} = ${formatarBRL(s.custoSub)}; ` +
    `economia = ${formatarBRL(s.custoItem)} − ${formatarBRL(s.custoSub)} = ${formatarBRL(s.economia)}/mês. ` +
    (s.precoEquilibrioSubstituto !== null
      ? `A troca só deixa de valer se o substituto passar de ${formatarBRL(s.precoEquilibrioSubstituto)}/${l.substituto.unidade}.`
      : "") +
    (s.vale ? " Vale trocar nestes preços." : " Nestes preços, não compensa, ajuste os valores do seu mercado.");
}

function renderTrocas(ls) {
  const corpo = $("tabela-trocas").querySelector("tbody");
  corpo.replaceChildren();
  rankingTrocas(ls).forEach((l, i) => {
    const tr = el("tr", l.trocar ? "trocado" : null);
    tr.append(
      el("td", null, String(i + 1)),
      el("td", null, `${l.nome} → ${l.substituto.nome}`),
      el("td", null, formatarBRL(l.custo)),
      el("td", null, formatarBRL(l.custoTroca)),
      el("td", null, formatarBRL(l.economia)),
      el("td", null, formatarBRL(l.economia * 12)),
      el("td", null, l.trocar ? "marcada na cesta" : "não marcada"),
    );
    corpo.append(tr);
  });
}

function renderLista(ls) {
  $("lista-preview").textContent = gerarListaTexto(ls, estado.parametros);
}

function atualizar() {
  const carregando = $("estado-carregando");
  if (carregando) carregando.hidden = true;
  $("conteudo").setAttribute("aria-busy", "false");
  const ls = linhas();
  renderResumo(ls);
  renderTabela(ls);
  renderGrupos(ls);
  renderCalor(ls);
  renderSimulador(ls);
  renderTrocas(ls);
  renderLista(ls);
}

function baixar(nome, conteudo, tipo) {
  const blob = new Blob([conteudo], { type: tipo });
  const url = URL.createObjectURL(blob);
  const a = el("a");
  a.href = url; a.download = nome;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function ligarControles() {
  const lerParametros = () => {
    const { parametros, problemas } = validarParametros({
      pessoas: $("pessoas").value,
      fatorRegionalPct: $("regional").value,
      orcamento: $("orcamento").value,
    });
    estado.parametros = parametros;
    $("problemas").textContent = problemas.join(" · ");
    estado.sim = null;
    atualizar();
  };
  for (const id of ["pessoas", "regional", "orcamento"]) $(id).addEventListener("change", lerParametros);
  $("pessoas-range").addEventListener("input", (e) => { $("pessoas").value = e.target.value; lerParametros(); });

  const filtro = $("filtro-grupo");
  for (const grupo of [...new Set(CESTA.map((i) => i.grupo))]) {
    const opt = el("option", null, grupo);
    opt.value = grupo;
    filtro.append(opt);
  }
  filtro.addEventListener("change", () => { estado.filtroGrupo = filtro.value; atualizar(); });

  $("trocar-altas").addEventListener("click", () => {
    for (const item of CESTA) {
      if (item.variacaoMes >= 3) estado.edicoes[item.id] = { ...estado.edicoes[item.id], trocar: true };
    }
    atualizar();
  });
  $("limpar-trocas").addEventListener("click", () => {
    for (const id of Object.keys(estado.edicoes)) estado.edicoes[id] = { ...estado.edicoes[id], trocar: false };
    atualizar();
  });
  $("restaurar").addEventListener("click", () => {
    estado.edicoes = {};
    estado.sim = null;
    $("importacao-status").textContent = "Estimativas de partida restauradas.";
    atualizar();
  });

  $("importar-csv").addEventListener("change", async (e) => {
    const arquivo = e.target.files?.[0];
    if (!arquivo) return;
    // Teto conferido ANTES de carregar o arquivo inteiro na memória.
    if (arquivo.size > 1_000_000) {
      $("importacao-status").textContent = "Importação recusada: arquivo acima do teto de 1 MB.";
      return;
    }
    const texto = await arquivo.text();
    const { edicoes, rejeitadas, erro } = parseCsvPrecos(texto, CESTA.map((i) => i.id));
    if (erro) {
      $("importacao-status").setAttribute("role", "alert");
      $("importacao-status").textContent = `Erro de importação recusada: ${erro}. ${rejeitadas.length} linha(s) rejeitada(s).`;
      return;
    }
    for (const [id, ed] of Object.entries(edicoes)) {
      estado.edicoes[id] = { ...estado.edicoes[id], ...ed };
    }
    estado.sim = null;
    $("importacao-status").textContent =
      `${Object.keys(edicoes).length} item(ns) atualizado(s) com os seus preços; ${rejeitadas.length} linha(s) rejeitada(s)` +
      (rejeitadas.length ? `: ${rejeitadas.slice(0, 5).map((r) => `linha ${r.numero} (${r.motivo})`).join("; ")}` : "") + ".";
    atualizar();
  });

  $("sim-item").addEventListener("change", (e) => {
    estado.simItemId = e.target.value;
    estado.sim = null;
    atualizar();
  });
  const lerSim = () => {
    const { valores } = valoresSim(linhas());
    valores.precoItem = Number($("sim-preco").value);
    valores.qtd = Number($("sim-qtd").value);
    valores.precoSubstituto = Number($("sim-preco-sub").value);
    valores.fator = Number($("sim-fator").value);
    renderSimulador(linhas());
  };
  for (const id of ["sim-preco", "sim-qtd", "sim-preco-sub", "sim-fator"]) $(id).addEventListener("change", lerSim);
  $("sim-aplicar").addEventListener("click", () => {
    estado.edicoes[estado.simItemId] = { ...estado.edicoes[estado.simItemId], trocar: true };
    atualizar();
  });

  $("exportar-csv").addEventListener("click", () => baixar("lista-de-compras.csv", gerarListaCsv(linhas(), estado.parametros), "text/csv;charset=utf-8"));
  $("exportar-txt").addEventListener("click", () => baixar("lista-de-compras.txt", gerarListaTexto(linhas(), estado.parametros), "text/plain;charset=utf-8"));
  $("exportar-json").addEventListener("click", () => baixar("cesta-que-troca.json", gerarJson(linhas(), estado.parametros, CONTEXTO_REAL), "application/json;charset=utf-8"));
  $("copiar-lista").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(gerarListaTexto(linhas(), estado.parametros));
      $("copia-status").textContent = "Lista copiada, cole onde quiser (WhatsApp, notas, e-mail).";
    } catch {
      $("copia-status").textContent = "O navegador não liberou a cópia automática; selecione o texto da prévia abaixo e copie manualmente.";
    }
  });
}

function renderChecklist() {
  const lista = $("checklist-lista");
  lista.replaceChildren();
  const progresso = () => {
    const marcados = lista.querySelectorAll("input:checked").length;
    $("checklist-progresso").textContent = `${marcados} de ${CHECKLIST_COMPRA.length} hábitos marcados.`;
  };
  for (const item of CHECKLIST_COMPRA) {
    const li = el("li");
    li.append(el("span", "frente", item.frente));
    const label = el("label");
    const check = el("input");
    check.type = "checkbox";
    check.addEventListener("change", progresso);
    label.append(check, document.createTextNode(item.titulo));
    li.append(label, el("p", null, item.acao));
    lista.append(li);
  }
  progresso();
}

renderContexto();
ligarControles();
renderChecklist();
atualizar();

// Offline/PWA (2026-12-23): registra o service worker do casco
// estatico somente em contexto seguro; falha de registro nunca
// quebra o painel nem escreve no console.
if ("serviceWorker" in navigator && window.isSecureContext) {
  navigator.serviceWorker.register("./sw.js").catch(() => { /* offline é bônus: sem registro, o painel segue online e o console do produto fica silencioso */ });
}
