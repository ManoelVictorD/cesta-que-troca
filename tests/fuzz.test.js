import assert from "node:assert/strict";
import test from "node:test";
import { montarLinhas, resumoCesta, simularTroca, validarParametros } from "../src/analytics.mjs";
import { CESTA } from "../src/data.mjs";
import { parseCsvPrecos, parseValorBr } from "../src/pipeline.mjs";

// Fuzz determinístico (seed fixa): entrada hostil nunca gera NaN,
// exceção ou custo negativo silencioso.
function rng(seed) {
  let s = seed;
  return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
}

test("fuzz 2000: simulador sempre finito", () => {
  const r = rng(42);
  for (let i = 0; i < 2000; i += 1) {
    const s = simularTroca({
      precoItem: (r() - 0.3) * 1e6, qtd: (r() - 0.3) * 1e5,
      precoSubstituto: r() * 1e6, fator: r() * 200 - 10,
    });
    for (const v of [s.custoItem, s.custoSub, s.economia, s.economiaAno]) {
      assert.ok(Number.isFinite(v), `não finito em ${i}`);
    }
  }
});

test("fuzz 2000: parâmetros sempre dentro dos limites", () => {
  const r = rng(7);
  for (let i = 0; i < 2000; i += 1) {
    const { parametros } = validarParametros({
      pessoas: (r() - 0.5) * 100, fatorRegionalPct: r() * 1000 - 100, orcamento: (r() - 0.5) * 1e6,
    });
    assert.ok(parametros.pessoas >= 1 && parametros.pessoas <= 20);
    assert.ok(parametros.fatorRegionalPct >= 50 && parametros.fatorRegionalPct <= 200);
    assert.ok(parametros.orcamento >= 0 && parametros.orcamento <= 100000);
  }
});

test("fuzz 500: cesta com edições aleatórias nunca NaN", () => {
  const r = rng(99);
  for (let i = 0; i < 500; i += 1) {
    const edicoes = {};
    for (const item of CESTA) {
      if (r() < 0.5) edicoes[item.id] = { preco: r() * 200, qtdMes: r() * 20, trocar: r() < 0.5 };
    }
    const linhas = montarLinhas(CESTA, { pessoas: 1 + Math.floor(r() * 10), fatorRegionalPct: 50 + r() * 150, orcamento: 1000 }, edicoes);
    const resumo = resumoCesta(linhas, { orcamento: 1000 });
    assert.ok(Number.isFinite(resumo.total) && resumo.total >= 0);
    assert.ok(Number.isFinite(resumo.totalEscolhido) && resumo.totalEscolhido >= 0);
  }
});

test("fuzz 1000: parser de CSV nunca lança exceção", () => {
  const r = rng(1234);
  const alfabeto = "item;preco;qtd\n,0123456789.<>\"#tomaceb";
  for (let i = 0; i < 1000; i += 1) {
    let texto = "";
    const n = Math.floor(r() * 200);
    for (let j = 0; j < n; j += 1) texto += alfabeto[Math.floor(r() * alfabeto.length)];
    const resultado = parseCsvPrecos(texto, CESTA.map((x) => x.id));
    assert.ok(resultado && typeof resultado === "object");
    assert.ok(Array.isArray(resultado.rejeitadas));
  }
});

test("fuzz 1000: parseValorBr só devolve número finito ou null", () => {
  const r = rng(555);
  for (let i = 0; i < 1000; i += 1) {
    const texto = String((r() - 0.5) * 1e9) + (r() < 0.5 ? ",99" : "x");
    const v = parseValorBr(texto);
    assert.ok(v === null || Number.isFinite(v));
  }
});
