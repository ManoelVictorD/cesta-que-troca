// ESP-14 (ISTQB 4.2.3, 2026-12-25): tabela de decisão de
// validarParametros. Condições por campo: ausente, não numérico,
// abaixo do mínimo e acima do máximo. Cobertura: 8/8 colunas viáveis.
import assert from "node:assert/strict";
import test from "node:test";

import { PADRAO, validarParametros } from "../src/analytics.mjs";

test("coluna 1: sem entrada vale o padrão, sem problema", () => {
  const { parametros, problemas } = validarParametros({});
  assert.deepEqual(parametros, PADRAO);
  assert.deepEqual(problemas, []);
});

test("coluna 2: valores dentro da faixa são aceitos como estão", () => {
  const { parametros, problemas } = validarParametros({
    pessoas: 6, fatorRegionalPct: 110, orcamento: 3200,
  });
  assert.deepEqual(parametros, { pessoas: 6, fatorRegionalPct: 110, orcamento: 3200 });
  assert.deepEqual(problemas, []);
});

test("coluna 3: pessoas abaixo do mínimo é ajustado e avisado", () => {
  const { parametros, problemas } = validarParametros({ pessoas: 0 });
  assert.equal(parametros.pessoas, 1);
  assert.equal(problemas.length, 1);
});

test("coluna 4: fator regional acima do máximo é ajustado e avisado", () => {
  const { parametros, problemas } = validarParametros({ fatorRegionalPct: 500 });
  assert.equal(parametros.fatorRegionalPct, 200);
  assert.equal(problemas.length, 1);
});

test("coluna 5: orçamento negativo é ajustado para zero e avisado", () => {
  const { parametros, problemas } = validarParametros({ orcamento: -10 });
  assert.equal(parametros.orcamento, 0);
  assert.equal(problemas.length, 1);
});

test("coluna 6: valor não numérico é ignorado e o padrão fica", () => {
  const { parametros, problemas } = validarParametros({ pessoas: "muita gente" });
  assert.equal(parametros.pessoas, PADRAO.pessoas);
  assert.equal(problemas.length, 1);
});

test("coluna 7: desvios nos três campos ao mesmo tempo", () => {
  const { parametros, problemas } = validarParametros({
    pessoas: 99, fatorRegionalPct: 10, orcamento: 999999,
  });
  assert.deepEqual(parametros, { pessoas: 20, fatorRegionalPct: 50, orcamento: 100000 });
  assert.equal(problemas.length, 3);
});

test("coluna 8: texto numérico com vírgula é lido como número", () => {
  const { parametros, problemas } = validarParametros({ fatorRegionalPct: "112,5" });
  assert.equal(parametros.fatorRegionalPct, 112.5);
  assert.deepEqual(problemas, []);
});
