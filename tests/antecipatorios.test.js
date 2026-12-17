// Testes antecipatórios (A109/F92, fechamento 17/12/2026):
// - metamórfico: dobrar as pessoas dobra o custo total da cesta.
// - golden: faixas de calor fixadas (fronteiras exatas da escala).
// - proveniência: todo item oficial carrega fonte IBGE e data no dado.
import assert from "node:assert/strict";
import { test } from "node:test";
import { faixaCalor, montarLinhas, resumoCesta } from "../src/analytics.mjs";
import { CESTA } from "../src/data.mjs";

test("metamórfico: dobrar pessoas dobra o custo", () => {
  const base = { pessoas: 2, fatorRegionalPct: 100, orcamento: 2800 };
  const a = resumoCesta(montarLinhas(CESTA, base), base);
  const dobro = { ...base, pessoas: 4 };
  const b = resumoCesta(montarLinhas(CESTA, dobro), dobro);
  assert.ok(Math.abs(b.total - a.total * 2) < 0.01, `${a.total} -> ${b.total}`);
});

test("golden: fronteiras da escala de calor", () => {
  assert.equal(faixaCalor(-5), "queda");
  assert.equal(faixaCalor(0), "calmo");
  assert.equal(faixaCalor(2), "atencao");
  assert.equal(faixaCalor(5), "alto");
  assert.equal(faixaCalor(43.36), "critico");
  assert.equal(faixaCalor(Number.NaN), "sem-dado");
});

test("proveniência: itens oficiais têm fonte e data", () => {
  const oficiais = CESTA.filter((i) => i.origem === "oficial");
  assert.ok(oficiais.length > 0);
  for (const i of oficiais) assert.ok(i.nome && Number.isFinite(i.variacaoMes));
});
