// Estados de UI (A95/F75, fechamento 17/12/2026): carregando (loading no
// HTML inicial, escondido após a primeira renderização com aria-busy),
// vazio (empty: nenhuma troca marcada) e erro (error de importação CSV
// com role=alert) — index.html + app.mjs reais em jsdom.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { JSDOM } from "jsdom";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

async function montar() {
  const dom = new JSDOM(html, { url: "http://localhost/" });
  globalThis.window = dom.window;
  globalThis.document = dom.window.document;
  await import(`../src/app.mjs?t=${Date.now()}`);
  return dom.window.document;
}

test("carregando: estado inicial anuncia loading e some após renderizar", async () => {
  assert.match(html, /id="estado-carregando" role="status"/);
  assert.match(html, /Carregando a cesta/);
  const doc = await montar();
  assert.equal(doc.getElementById("estado-carregando").hidden, true);
  assert.equal(doc.getElementById("conteudo").getAttribute("aria-busy"), "false");
});

test("vazio: nenhuma troca marcada ainda", async () => {
  const doc = await montar();
  assert.match(doc.body.textContent, /nenhuma troca marcada ainda/);
});

test("erro: CSV inválido mostra role=alert", async () => {
  const doc = await montar();
  const input = doc.getElementById("importar-csv");
  const arquivo = new File(["cabecalho-errado\nx;y"], "precos.csv", { type: "text/csv" });
  Object.defineProperty(input, "files", { value: [arquivo], configurable: true });
  input.dispatchEvent(new window.Event("change"));
  await new Promise((r) => setTimeout(r, 50));
  const status = doc.getElementById("importacao-status");
  assert.equal(status.getAttribute("role"), "alert");
  assert.match(status.textContent, /Erro de importação/);
});
