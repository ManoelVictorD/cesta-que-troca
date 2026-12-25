// analytics.mjs, núcleo puro da Cesta que Troca (sem DOM).
// Toda a conta é aberta e testável: custo do item, custo da troca,
// economia, calor da variação, agregados por grupo e exportações.

export const LIMITES = {
  pessoas: { min: 1, max: 20 },
  fatorRegionalPct: { min: 50, max: 200 },
  orcamento: { min: 0, max: 100000 },
  preco: { min: 0, max: 100000 },
  qtd: { min: 0, max: 10000 },
  fator: { min: 0.01, max: 100 },
};

export const PADRAO = { pessoas: 4, fatorRegionalPct: 100, orcamento: 2800 };

function numero(v) {
  const n = typeof v === "string" ? Number(v.replace(",", ".")) : Number(v);
  return Number.isFinite(n) ? n : null;
}

function clamp(v, { min, max }) {
  return Math.min(max, Math.max(min, v));
}

export function validarParametros(bruto = {}) {
  const problemas = [];
  const parametros = { ...PADRAO };
  for (const campo of Object.keys(PADRAO)) {
    if (bruto[campo] === undefined || bruto[campo] === "") continue;
    const n = numero(bruto[campo]);
    if (n === null) {
      problemas.push(`${campo}: valor não numérico ignorado`);
      continue;
    }
    const lim = LIMITES[campo];
    if (n < lim.min || n > lim.max) {
      problemas.push(`${campo}: fora da faixa ${lim.min} a ${lim.max}, ajustado`);
    }
    parametros[campo] = clamp(n, lim);
  }
  parametros.pessoas = Math.round(parametros.pessoas);
  return { parametros, problemas };
}

// Valida o contexto oficial: cada número precisa de fonte+data e
// link https, número sem fonte não entra no painel.
export function validarContexto(contexto) {
  const problemas = [];
  if (!Array.isArray(contexto) || contexto.length === 0) return ["contexto vazio"];
  const ids = new Set();
  for (const c of contexto) {
    if (!c.id || ids.has(c.id)) problemas.push(`id ausente/duplicado: ${c.id}`);
    ids.add(c.id);
    if (!c.exibicao || !c.rotulo || !c.periodo) problemas.push(`${c.id}: campo vazio`);
    if (!c.fonte?.nome || !c.fonte?.publicadoEm) problemas.push(`${c.id}: fonte sem nome/data`);
    if (!/^https:\/\//.test(c.fonte?.url ?? "")) problemas.push(`${c.id}: fonte sem URL https`);
  }
  return problemas;
}

export function validarCesta(cesta) {
  const problemas = [];
  if (!Array.isArray(cesta) || cesta.length === 0) return ["cesta vazia"];
  const ids = new Set();
  for (const item of cesta) {
    if (!item.id || ids.has(item.id)) problemas.push(`id ausente/duplicado: ${item.id}`);
    ids.add(item.id);
    if (!["oficial", "estimativa"].includes(item.origem)) problemas.push(`${item.id}: origem inválida`);
    if (!(item.preco >= 0) || !(item.qtdMes >= 0)) problemas.push(`${item.id}: preço/qtd inválidos`);
    if (!Number.isFinite(item.variacaoMes)) problemas.push(`${item.id}: variação do mês ausente`);
    if (item.variacao12m !== null && !Number.isFinite(item.variacao12m)) problemas.push(`${item.id}: variação 12m inválida`);
    const s = item.substituto;
    if (!s?.nome || !(s.preco >= 0) || !(s.fator > 0)) problemas.push(`${item.id}: substituto inválido`);
  }
  return problemas;
}

// Aplica parâmetros + edições do usuário (preço/qtd/troca por item).
// edicoes: { [id]: { preco?, qtdMes?, precoSubstituto?, trocar? } }
export function montarLinhas(cesta, parametros, edicoes = {}) {
  const regional = parametros.fatorRegionalPct / 100;
  return cesta.map((item) => {
    const e = edicoes[item.id] ?? {};
    const preco = clamp(numero(e.preco) ?? item.preco, LIMITES.preco) * regional;
    const precoSub = clamp(numero(e.precoSubstituto) ?? item.substituto.preco, LIMITES.preco) * regional;
    const qtd = clamp(numero(e.qtdMes) ?? item.qtdMes, LIMITES.qtd) * parametros.pessoas;
    const custo = preco * qtd;
    const qtdSub = qtd * item.substituto.fator;
    const custoTroca = precoSub * qtdSub;
    const economia = custo - custoTroca;
    return {
      ...item,
      precoEfetivo: preco,
      precoSubstitutoEfetivo: precoSub,
      qtdEfetiva: qtd,
      qtdSubstituto: qtdSub,
      custo,
      custoTroca,
      economia,
      economiaPct: custo > 0 ? (economia / custo) * 100 : 0,
      trocar: Boolean(e.trocar),
      custoEscolhido: e.trocar ? custoTroca : custo,
    };
  });
}

export function resumoCesta(linhas, parametros) {
  const total = linhas.reduce((s, l) => s + l.custo, 0);
  const totalEscolhido = linhas.reduce((s, l) => s + l.custoEscolhido, 0);
  const totalSeTrocarTudo = linhas.reduce((s, l) => s + Math.min(l.custo, l.custoTroca), 0);
  const economia = total - totalEscolhido;
  const economiaMaxima = total - totalSeTrocarTudo;
  const trocas = linhas.filter((l) => l.trocar).length;
  // Inflação implícita da cesta no mês: média ponderada pelo custo
  // (só itens com variação conhecida; todos têm variação do mês).
  const varMesPonderada = total > 0
    ? linhas.reduce((s, l) => s + l.custo * l.variacaoMes, 0) / total
    : 0;
  const com12 = linhas.filter((l) => l.variacao12m !== null);
  const custo12 = com12.reduce((s, l) => s + l.custo, 0);
  const var12Ponderada = custo12 > 0
    ? com12.reduce((s, l) => s + l.custo * l.variacao12m, 0) / custo12
    : null;
  const maiorAlta = [...linhas].sort((a, b) => b.variacaoMes - a.variacaoMes)[0] ?? null;
  const maiorEconomia = [...linhas].sort((a, b) => b.economia - a.economia)[0] ?? null;
  const maiorPeso = [...linhas].sort((a, b) => b.custo - a.custo)[0] ?? null;
  return {
    total,
    totalEscolhido,
    totalSeTrocarTudo,
    economia,
    economiaPct: total > 0 ? (economia / total) * 100 : 0,
    economiaAno: economia * 12,
    economiaMaxima,
    trocas,
    varMesPonderada,
    var12Ponderada,
    cobertura12Pct: total > 0 ? (custo12 / total) * 100 : 0,
    maiorAlta,
    maiorEconomia,
    maiorPeso,
    dentroDoOrcamento: parametros.orcamento > 0 ? totalEscolhido <= parametros.orcamento : null,
    folgaOrcamento: parametros.orcamento > 0 ? parametros.orcamento - totalEscolhido : null,
  };
}

export function porGrupo(linhas) {
  const mapa = new Map();
  for (const l of linhas) {
    const g = mapa.get(l.grupo) ?? { grupo: l.grupo, custo: 0, custoEscolhido: 0, itens: 0, somaVar: 0 };
    g.custo += l.custo;
    g.custoEscolhido += l.custoEscolhido;
    g.itens += 1;
    g.somaVar += l.custo * l.variacaoMes;
    mapa.set(l.grupo, g);
  }
  const total = linhas.reduce((s, l) => s + l.custo, 0);
  return [...mapa.values()]
    .map((g) => ({
      ...g,
      pesoPct: total > 0 ? (g.custo / total) * 100 : 0,
      varMesPonderada: g.custo > 0 ? g.somaVar / g.custo : 0,
      economia: g.custo - g.custoEscolhido,
    }))
    .sort((a, b) => b.custo - a.custo);
}

// Escala de calor 0–1 (log para o tomate não apagar o resto).
export function calor(variacaoPct) {
  if (!Number.isFinite(variacaoPct)) return 0;
  if (variacaoPct <= 0) return 0;
  return Math.min(1, Math.log1p(variacaoPct) / Math.log1p(50));
}

export function faixaCalor(variacaoPct) {
  if (!Number.isFinite(variacaoPct)) return "sem-dado";
  if (variacaoPct < 0) return "queda";
  if (variacaoPct < 1) return "calmo";
  if (variacaoPct < 3) return "atencao";
  if (variacaoPct < 10) return "alto";
  return "critico";
}

// Simulador de uma troca, com a conta aberta passo a passo.
export function simularTroca({ precoItem, qtd, precoSubstituto, fator }) {
  const p = clamp(numero(precoItem) ?? 0, LIMITES.preco);
  const q = clamp(numero(qtd) ?? 0, LIMITES.qtd);
  const ps = clamp(numero(precoSubstituto) ?? 0, LIMITES.preco);
  const f = clamp(numero(fator) ?? 1, LIMITES.fator);
  const custoItem = p * q;
  const qtdSub = q * f;
  const custoSub = ps * qtdSub;
  const economia = custoItem - custoSub;
  return {
    precoItem: p, qtd: q, precoSubstituto: ps, fator: f,
    custoItem, qtdSub, custoSub, economia,
    economiaPct: custoItem > 0 ? (economia / custoItem) * 100 : 0,
    economiaAno: economia * 12,
    vale: economia > 0,
    precoEquilibrioSubstituto: qtdSub > 0 ? custoItem / qtdSub : null,
  };
}

export function rankingTrocas(linhas) {
  return [...linhas].sort((a, b) => b.economia - a.economia);
}

export function formatarBRL(v) {
  if (!Number.isFinite(v)) return "sem dado";
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function formatarPct(v, casas = 2) {
  if (!Number.isFinite(v)) return "sem dado";
  const sinal = v > 0 ? "+" : "";
  return `${sinal}${v.toFixed(casas).replace(".", ",")}%`;
}

export function formatarQtd(v) {
  if (!Number.isFinite(v)) return "sem dado";
  return Number.isInteger(v) ? String(v) : v.toFixed(2).replace(".", ",").replace(/0+$/, "").replace(/,$/, "");
}

function escaparCsv(campo) {
  let t = String(campo ?? "");
  // Neutraliza fórmula de planilha (prefixo = + - @, com espaço líder).
  if (/^\s*[=+@-]/.test(t) && !/^\s*-\d/.test(t)) t = `'${t}`;
  return /[";\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t;
}

// Lista de compras exportável (CSV pt-BR, separador ;).
export function gerarListaCsv(linhas, parametros) {
  const cab = ["item", "comprar", "unidade", "quantidade", "preco_unitario_rs", "custo_rs", "origem_dado", "observacao"];
  const corpo = linhas.map((l) => {
    const comprar = l.trocar ? l.substituto.nome : l.nome;
    const unidade = l.trocar ? l.substituto.unidade : l.unidade;
    const qtd = l.trocar ? l.qtdSubstituto : l.qtdEfetiva;
    const preco = l.trocar ? l.precoSubstitutoEfetivo : l.precoEfetivo;
    const obs = l.trocar ? `troca por ${l.nome}: ${l.substituto.nota}` : l.origem === "oficial" ? "variação oficial IBGE 11/12/2026" : "preço estimativa editável";
    return [l.nome, comprar, unidade, formatarQtd(qtd), preco.toFixed(2).replace(".", ","), l.custoEscolhido.toFixed(2).replace(".", ","), l.origem, obs]
      .map(escaparCsv).join(";");
  });
  const r = resumoCesta(linhas, parametros);
  const rodape = [
    `# Cesta que Troca: lista para ${parametros.pessoas} pessoa(s); fator regional ${parametros.fatorRegionalPct}%`,
    `# Total escolhido: ${formatarBRL(r.totalEscolhido)}; sem trocas: ${formatarBRL(r.total)}; economia estimada: ${formatarBRL(r.economia)}/mês`,
    "# Oficial: IBGE IPCA nov/2026 (11/12/2026). Preços demais: estimativa editável do usuário.",
  ];
  return [...rodape, cab.join(";"), ...corpo].join("\n") + "\n";
}

export function gerarListaTexto(linhas, parametros) {
  const r = resumoCesta(linhas, parametros);
  const itens = linhas.map((l) => {
    const nome = l.trocar ? `${l.substituto.nome} (no lugar de ${l.nome})` : l.nome;
    const qtd = l.trocar ? l.qtdSubstituto : l.qtdEfetiva;
    const unidade = l.trocar ? l.substituto.unidade : l.unidade;
    return `[ ] ${nome}, ${formatarQtd(qtd)} ${unidade} · ${formatarBRL(l.custoEscolhido)}`;
  });
  return [
    `LISTA DE COMPRAS: Cesta que Troca (${parametros.pessoas} pessoa(s))`,
    `Total estimado: ${formatarBRL(r.totalEscolhido)} (sem trocas: ${formatarBRL(r.total)}; economia: ${formatarBRL(r.economia)}/mês)`,
    "Oficial: IBGE IPCA nov/2026, 11/12/2026. Preços: estimativa editável.",
    "",
    ...itens,
  ].join("\n") + "\n";
}

export function gerarJson(linhas, parametros, contexto) {
  const r = resumoCesta(linhas, parametros);
  return JSON.stringify({
    projeto: "cesta-que-troca",
    geradoEm: "2026-12-16",
    parametros,
    contextoOficial: contexto,
    resumo: {
      totalSemTrocas: r.total, totalEscolhido: r.totalEscolhido,
      economiaMes: r.economia, economiaAno: r.economiaAno,
      variacaoMesPonderadaPct: r.varMesPonderada,
    },
    itens: linhas.map((l) => ({
      id: l.id, nome: l.nome, grupo: l.grupo, origem: l.origem,
      variacaoMesPct: l.variacaoMes, variacao12mPct: l.variacao12m,
      precoEfetivo: l.precoEfetivo, qtdEfetiva: l.qtdEfetiva, custo: l.custo,
      trocar: l.trocar,
      substituto: { nome: l.substituto.nome, precoEfetivo: l.precoSubstitutoEfetivo, qtd: l.qtdSubstituto, custo: l.custoTroca, economia: l.economia },
    })),
  }, null, 2);
}
