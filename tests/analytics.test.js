import assert from "node:assert/strict";
import test from "node:test";
import {
  PADRAO, calor, faixaCalor, formatarBRL, formatarPct, gerarJson,
  gerarListaCsv, gerarListaTexto, montarLinhas, porGrupo, rankingTrocas,
  resumoCesta, simularTroca, validarCesta, validarContexto, validarParametros,
} from "../src/analytics.mjs";
import { CESTA, CONTEXTO_REAL } from "../src/data.mjs";

const ls = () => montarLinhas(CESTA, PADRAO, {});
const item = (id, linhas = ls()) => linhas.find((l) => l.id === id);

test("contexto oficial válido e completo (6 números IBGE)", () => {
  assert.deepEqual(validarContexto(CONTEXTO_REAL), []);
  assert.equal(CONTEXTO_REAL.length, 6);
  const exib = Object.fromEntries(CONTEXTO_REAL.map((c) => [c.id, c.exibicao]));
  assert.equal(exib["alimentacao-mes"], "+1,70%");
  assert.equal(exib["domicilio-mes"], "+2,01%");
  assert.equal(exib["tomate-mes"], "+43,36%");
  assert.equal(exib["tomate-ano"], "+172,04%");
  assert.equal(exib["carnes-mes"], "+3,54%");
  assert.equal(exib["cebola-mes"], "+18,40%");
});

test("todo número oficial carrega fonte IBGE com data 11/12/2026", () => {
  for (const c of CONTEXTO_REAL) {
    assert.match(c.fonte.nome, /IBGE/);
    assert.equal(c.fonte.publicadoEm, "11/12/2026");
    assert.match(c.fonte.url, /^https:\/\//);
  }
});

test("cesta válida: 20 itens, só 3 oficiais", () => {
  assert.deepEqual(validarCesta(CESTA), []);
  assert.equal(CESTA.length, 20);
  assert.deepEqual(CESTA.filter((i) => i.origem === "oficial").map((i) => i.id),
    ["tomate", "cebola", "carnes"]);
});

test("variações oficiais batem com o IBGE 11/12/2026", () => {
  assert.equal(item("tomate").variacaoMes, 43.36);
  assert.equal(item("tomate").variacao12m, 172.04);
  assert.equal(item("cebola").variacaoMes, 18.4);
  assert.equal(item("carnes").variacaoMes, 3.54);
});

test("estimativa nunca se passa por oficial", () => {
  for (const i of CESTA.filter((x) => x.origem === "estimativa")) {
    assert.ok(!["tomate", "cebola", "carnes"].includes(i.id));
  }
});

test("custo do item = preço × qtd/pessoa × pessoas", () => {
  const t = item("tomate");
  assert.ok(Math.abs(t.custo - 14.9 * 3 * 4) < 1e-9);
  assert.equal(t.qtdEfetiva, 12);
});

test("custo da troca aplica fator de equivalência", () => {
  const t = item("tomate");
  assert.ok(Math.abs(t.qtdSubstituto - 12 * 0.7) < 1e-9);
  assert.ok(Math.abs(t.custoTroca - 4.6 * 8.4) < 1e-9);
  assert.ok(t.economia > 0);
});

test("fator regional escala preços, não quantidades", () => {
  const cara = montarLinhas(CESTA, { ...PADRAO, fatorRegionalPct: 120 }, {});
  assert.ok(Math.abs(item("arroz", cara).custo - item("arroz").custo * 1.2) < 1e-9);
  assert.equal(item("arroz", cara).qtdEfetiva, item("arroz").qtdEfetiva);
});

test("edição de preço/qtd do usuário vence a estimativa", () => {
  const linhas = montarLinhas(CESTA, PADRAO, { tomate: { preco: 10, qtdMes: 1 } });
  assert.equal(item("tomate", linhas).custo, 40);
});

test("trocar muda custo escolhido e economia do resumo", () => {
  const sem = resumoCesta(ls(), PADRAO);
  const com = resumoCesta(montarLinhas(CESTA, PADRAO, { tomate: { trocar: true } }), PADRAO);
  assert.equal(sem.economia, 0);
  assert.ok(com.economia > 100);
  assert.ok(Math.abs(com.totalEscolhido - (com.total - com.economia)) < 1e-9);
  assert.equal(com.trocas, 1);
  assert.ok(Math.abs(com.economiaAno - com.economia * 12) < 1e-9);
});

test("economia máxima só conta troca que compensa", () => {
  const r = resumoCesta(ls(), PADRAO);
  assert.ok(r.economiaMaxima > 0);
  assert.ok(r.totalSeTrocarTudo < r.total);
});

test("alta média ponderada fica entre min e max das variações", () => {
  const r = resumoCesta(ls(), PADRAO);
  const vars = CESTA.map((i) => i.variacaoMes);
  assert.ok(r.varMesPonderada >= Math.min(...vars));
  assert.ok(r.varMesPonderada <= Math.max(...vars));
  assert.equal(r.maiorAlta.id, "tomate");
});

test("orçamento: dentro/fora e folga com sinal certo", () => {
  const r = resumoCesta(ls(), PADRAO);
  assert.equal(r.dentroDoOrcamento, r.totalEscolhido <= PADRAO.orcamento);
  const apertado = resumoCesta(ls(), { ...PADRAO, orcamento: 10 });
  assert.equal(apertado.dentroDoOrcamento, false);
  assert.ok(apertado.folgaOrcamento < 0);
  const sem = resumoCesta(ls(), { ...PADRAO, orcamento: 0 });
  assert.equal(sem.dentroDoOrcamento, null);
});

test("porGrupo soma o total e ordena por custo", () => {
  const grupos = porGrupo(ls());
  const soma = grupos.reduce((s, g) => s + g.custo, 0);
  assert.ok(Math.abs(soma - resumoCesta(ls(), PADRAO).total) < 1e-9);
  assert.ok(grupos[0].custo >= grupos.at(-1).custo);
  assert.ok(Math.abs(grupos.reduce((s, g) => s + g.pesoPct, 0) - 100) < 1e-6);
});

test("calor é logarítmico e limitado 0–1", () => {
  assert.equal(calor(0), 0);
  assert.equal(calor(-5), 0);
  assert.ok(calor(43.36) > calor(18.4));
  assert.ok(calor(18.4) > calor(3.54));
  assert.equal(calor(10000), 1);
  assert.equal(calor(Number.NaN), 0);
});

test("faixas de calor", () => {
  assert.equal(faixaCalor(-0.3), "queda");
  assert.equal(faixaCalor(0.5), "calmo");
  assert.equal(faixaCalor(2), "atencao");
  assert.equal(faixaCalor(4.8), "alto");
  assert.equal(faixaCalor(43.36), "critico");
  assert.equal(faixaCalor(null), "sem-dado");
});

test("simulador: conta aberta do tomate", () => {
  const s = simularTroca({ precoItem: 14.9, qtd: 12, precoSubstituto: 4.6, fator: 0.7 });
  assert.ok(Math.abs(s.custoItem - 178.8) < 1e-9);
  assert.ok(Math.abs(s.custoSub - 38.64) < 1e-9);
  assert.ok(Math.abs(s.economia - 140.16) < 1e-9);
  assert.equal(s.vale, true);
  assert.ok(Math.abs(s.precoEquilibrioSubstituto - 178.8 / 8.4) < 1e-9);
});

test("simulador: troca que não compensa é declarada", () => {
  const s = simularTroca({ precoItem: 5, qtd: 2, precoSubstituto: 9, fator: 1 });
  assert.equal(s.vale, false);
  assert.ok(s.economia < 0);
});

test("simulador: entradas hostis são limitadas, nunca NaN", () => {
  const s = simularTroca({ precoItem: "x", qtd: -3, precoSubstituto: null, fator: 0 });
  for (const v of [s.custoItem, s.custoSub, s.economia]) assert.ok(Number.isFinite(v));
});

test("ranking de trocas ordena por economia desc", () => {
  const r = rankingTrocas(ls());
  for (let i = 1; i < r.length; i += 1) assert.ok(r[i - 1].economia >= r[i].economia);
});

test("parâmetros: clamp, arredonda pessoas, registra problema", () => {
  const { parametros, problemas } = validarParametros({ pessoas: 99, fatorRegionalPct: "abc", orcamento: -5 });
  assert.equal(parametros.pessoas, 20);
  assert.equal(parametros.fatorRegionalPct, PADRAO.fatorRegionalPct);
  assert.equal(parametros.orcamento, 0);
  assert.ok(problemas.length >= 2);
});

test("formatação pt-BR", () => {
  assert.match(formatarBRL(1234.5), /R\$\s?1\.234,50/);
  assert.equal(formatarPct(43.36), "+43,36%");
  assert.equal(formatarPct(-0.3), "-0,30%");
  assert.equal(formatarPct(null), "sem dado");
});

test("lista CSV: cabeçalho, troca aplicada e origem declarada", () => {
  const linhas = montarLinhas(CESTA, PADRAO, { tomate: { trocar: true } });
  const csv = gerarListaCsv(linhas, PADRAO);
  assert.match(csv, /item;comprar;unidade/);
  assert.match(csv, /Extrato de tomate/);
  assert.match(csv, /oficial/);
  assert.match(csv, /IBGE IPCA nov\/2026/);
  assert.equal(csv.trim().split("\n").length, 3 + 1 + 20);
});

test("lista texto: checklist com total e economia", () => {
  const txt = gerarListaTexto(montarLinhas(CESTA, PADRAO, { carnes: { trocar: true } }), PADRAO);
  assert.match(txt, /LISTA DE COMPRAS/);
  assert.match(txt, /\[ \] Frango inteiro.*no lugar de Carnes/);
  assert.match(txt, /economia:/);
});

test("JSON exporta contexto oficial e itens com origem", () => {
  const dados = JSON.parse(gerarJson(ls(), PADRAO, CONTEXTO_REAL));
  assert.equal(dados.projeto, "cesta-que-troca");
  assert.equal(dados.contextoOficial.length, 6);
  assert.equal(dados.itens.length, 20);
  assert.equal(dados.itens.find((i) => i.id === "tomate").origem, "oficial");
  assert.ok(dados.resumo.totalSemTrocas > 0);
});

test("validarCesta reprova origem inventada e substituto quebrado", () => {
  const quebrada = [{ ...CESTA[0], origem: "chute" }, { ...CESTA[1], substituto: { nome: "", preco: -1, fator: 0 } }];
  const problemas = validarCesta(quebrada);
  assert.ok(problemas.length >= 2);
});

test("validarContexto reprova número sem fonte/data", () => {
  const problemas = validarContexto([{ id: "x", exibicao: "+1%", rotulo: "r", periodo: "p", fonte: { nome: "", publicadoEm: "", url: "http://x" } }]);
  assert.ok(problemas.length >= 2);
});
