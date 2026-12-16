import assert from "node:assert/strict";
import test from "node:test";
import { CESTA } from "../src/data.mjs";
import { MAX_CARACTERES, parseCsvPrecos, parseValorBr } from "../src/pipeline.mjs";

const IDS = CESTA.map((i) => i.id);

test("parseValorBr aceita pt-BR e simples", () => {
  assert.equal(parseValorBr("14,90"), 14.9);
  assert.equal(parseValorBr("1.234,56"), 1234.56);
  assert.equal(parseValorBr("R$ 9,80"), 9.8);
  assert.equal(parseValorBr("42.9"), 42.9);
  assert.equal(parseValorBr(""), null);
  assert.equal(parseValorBr("abc"), null);
  assert.equal(parseValorBr("1;DROP"), null);
});

test("CSV válido vira edições por id", () => {
  const { edicoes, rejeitadas, erro } = parseCsvPrecos(
    "item;preco;qtd\ntomate;12,50;2,5\narroz;5,99;5\n", IDS);
  assert.equal(erro, null);
  assert.equal(rejeitadas.length, 0);
  assert.deepEqual(edicoes.tomate, { preco: 12.5, qtdMes: 2.5 });
  assert.deepEqual(edicoes.arroz, { preco: 5.99, qtdMes: 5 });
});

test("aceita separador vírgula e acento/caixa no id", () => {
  const { edicoes, erro } = parseCsvPrecos("item,preco,qtd\nFeijão,7.40,3\n", [...IDS, "feijao"]);
  assert.equal(erro, null);
  assert.equal(edicoes.feijao.preco, 7.4);
});

test("cabeçalho errado recusa o arquivo inteiro", () => {
  const { erro } = parseCsvPrecos("produto;valor\ntomate;10\n", IDS);
  assert.match(erro, /cabeçalho esperado/);
});

test("item desconhecido é rejeitado e contado, válido entra", () => {
  const { edicoes, rejeitadas, erro } = parseCsvPrecos(
    "item;preco;qtd\ncaviar;999;1\ncebola;8,00;2\n", IDS);
  assert.equal(erro, null);
  assert.equal(rejeitadas.length, 1);
  assert.match(rejeitadas[0].motivo, /desconhecido/);
  assert.ok(edicoes.cebola);
});

test("duplicado, preço negativo e HTML são rejeitados", () => {
  const { edicoes, rejeitadas } = parseCsvPrecos(
    "item;preco;qtd\ntomate;10;1\ntomate;11;1\ncebola;-1;1\narroz;<script>;1\n", IDS);
  assert.equal(Object.keys(edicoes).length, 1);
  assert.equal(rejeitadas.length, 3);
});

test("arquivo vazio / só rejeitadas / gigante: erro explícito", () => {
  assert.match(parseCsvPrecos("", IDS).erro, /vazio/);
  assert.match(parseCsvPrecos("item;preco;qtd\ncaviar;1;1\n", IDS).erro, /nenhuma linha válida/);
  assert.match(parseCsvPrecos("x".repeat(MAX_CARACTERES + 1), IDS).erro, /teto/);
  assert.match(parseCsvPrecos(null, IDS).erro, /não é texto/);
});

test("comentários # e BOM são tolerados (lista exportada reimporta)", () => {
  const { edicoes, erro } = parseCsvPrecos(
    "﻿# comentário\nitem;preco;qtd\npao;15,00;3\n", IDS);
  assert.equal(erro, null);
  assert.equal(edicoes.pao.preco, 15);
});
