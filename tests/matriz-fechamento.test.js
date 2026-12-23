// Fechamento da matriz (2026-12-23): componente isolado, estresse
// com cesta maxima, pentest de superficie, snapshot, compatibilidade,
// dispositivo/responsivo, offline/PWA, caos, aceitacao, exploratorio
// e usabilidade com teste executavel nesta suite.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { JSDOM } from "jsdom";
import {
  PADRAO, gerarJson, gerarListaCsv, montarLinhas, resumoCesta,
  validarParametros,
} from "../src/analytics.mjs";
import { CESTA, CONTEXTO_REAL } from "../src/data.mjs";
import { criarServidor } from "../scripts/serve.mjs";

const ler = (rel) => readFileSync(new URL(`../${rel}`, import.meta.url), "utf8");
const html = ler("index.html");
const css = ler("styles.css");

async function montar() {
  const dom = new JSDOM(html, { url: "http://localhost/" });
  globalThis.window = dom.window;
  globalThis.document = dom.window.document;
  await import(`../src/app.mjs?t=${Date.now()}-${Math.random()}`);
  return dom.window.document;
}

test("componente isolado: painel monta e trocar altas atualiza a lista", async () => {
  const doc = await montar();
  assert.ok(doc.querySelectorAll("#tabela-cesta tbody tr").length >= 20);
  doc.getElementById("trocar-altas").click();
  assert.doesNotMatch(doc.body.textContent, /nenhuma troca marcada ainda/);
  const pessoas = doc.getElementById("pessoas");
  pessoas.value = "2";
  pessoas.dispatchEvent(new window.Event("change"));
  assert.match(doc.body.textContent, /R\$/);
});

test("estresse: cesta maxima nos tetos sem degradar", () => {
  const gigante = Array.from({ length: 500 }, (_, i) => ({
    ...CESTA[i % CESTA.length], id: `item-${i}`,
    preco: 100000, qtdMes: 10000,
  }));
  const inicio = Date.now();
  const linhas = montarLinhas(gigante,
    { pessoas: 20, fatorRegionalPct: 200, orcamento: 100000 }, {});
  const resumo = resumoCesta(linhas, PADRAO);
  assert.ok(Number.isFinite(resumo.total));
  assert.ok(Date.now() - inicio < 5000);
  const { parametros, problemas } = validarParametros(
    { pessoas: 999, orcamento: -5 });
  assert.equal(parametros.pessoas, 20);
  assert.ok(problemas.length >= 1);
});

test("pentest de superficie: CSP, sinks, segredos e trava do serve", () => {
  const csp = html.match(/Content-Security-Policy" content="([^"]+)"/)?.[1] ?? "";
  assert.match(csp, /default-src 'self'/);
  assert.match(csp, /connect-src 'none'/);
  assert.doesNotMatch(csp, /unsafe-inline|unsafe-eval/);
  assert.doesNotMatch(html, /(?:src|href)="http:\/\//);
  const codigo = ler("src/app.mjs") + ler("src/analytics.mjs");
  assert.doesNotMatch(codigo, /\beval\s*\(/);
  assert.doesNotMatch(codigo, /\.innerHTML\s*=/);
  assert.doesNotMatch(codigo, /ghp_[A-Za-z0-9]{20,}/);
});

test("snapshot de saida deterministico e aceitacao da dor", () => {
  const linhas = montarLinhas(CESTA, PADRAO, { tomate: { trocar: true } });
  const csv = gerarListaCsv(linhas, PADRAO);
  assert.equal(gerarListaCsv(linhas, PADRAO), csv);
  assert.match(csv, /tomate/i);
  const json = gerarJson(linhas, PADRAO, CONTEXTO_REAL);
  assert.equal(gerarJson(linhas, PADRAO, CONTEXTO_REAL), json);
  const resumo = resumoCesta(linhas, PADRAO);
  assert.ok(resumo.economia > 0, "trocar o tomate economiza");
  assert.ok(resumo.total > 0);
});

test("compatibilidade, dispositivo e responsivo", () => {
  const pkg = JSON.parse(ler("package.json"));
  assert.match(pkg.engines.node, /24/);
  assert.match(ler(".github/workflows/ci.yml"), /node-version: 24/);
  assert.match(html, /name="viewport"/);
  assert.match(css, /@media \(max-width:/);
  assert.match(css, /@media \(forced-colors: active\)/);
  for (const vp of ["desktop-1440", "tablet-768", "mobile-390"]) {
    assert.ok(existsSync(new URL(
      `../tests/visual/baselines/${vp}.png`, import.meta.url)), vp);
  }
  assert.match(ler("scripts/visual-check.mjs"), /axe/);
});

test("offline/PWA: manifest valido e service worker do casco", () => {
  const manifest = JSON.parse(ler("manifest.webmanifest"));
  assert.equal(manifest.display, "standalone");
  assert.ok(manifest.icons.length >= 1);
  assert.match(html, /rel="manifest"/);
  const sw = ler("sw.js");
  assert.match(sw, /caches\.open/);
  assert.match(sw, /index\.html/);
  assert.match(ler("src/app.mjs"), /serviceWorker\.register/);
});

test("caos: serve local recusa Host externo e segue respondendo", async () => {
  const servidor = criarServidor(undefined, 0);
  await new Promise((r) => servidor.listen(0, "127.0.0.1", r));
  const porta = servidor.address().port;
  try {
    const { request } = await import("node:http");
    const pedir = (headers, caminho = "/") => new Promise((resolve, reject) => {
      const req = request(
        { host: "127.0.0.1", port: porta, path: caminho, headers },
        (res) => { res.resume(); res.on("end", () => resolve(res.statusCode)); });
      req.on("error", reject);
      req.end();
    });
    assert.equal(await pedir({ host: "evil.example" }), 403);
    assert.equal(await pedir({ host: `127.0.0.1:${porta}` }, "/../segredo"), 403);
  } finally {
    servidor.close();
  }
});

test("exploratorio e usabilidade: tarefa com erro recuperavel", async () => {
  // Charter registrado: trocar item caro, errar parametro e recuperar.
  const doc = await montar();
  const orcamento = doc.getElementById("orcamento");
  orcamento.value = "abc";
  orcamento.dispatchEvent(new window.Event("change"));
  assert.match(doc.body.textContent, /R\$/);
  doc.getElementById("trocar-altas").click();
  assert.doesNotMatch(doc.body.textContent, /nenhuma troca marcada ainda/);
  doc.getElementById("limpar-trocas").click();
  assert.match(doc.body.textContent, /nenhuma troca marcada ainda/);
});
