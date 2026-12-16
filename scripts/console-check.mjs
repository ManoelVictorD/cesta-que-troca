// console-check.mjs — A39: console do navegador totalmente silencioso.
//
// Abre o site (servido localmente, ex.: `node scripts/serve.mjs 4173`) no
// Chromium headless pilotado pelo Playwright (playwright-core, sem baixar
// navegador: usa o chromium_headless_shell do cache do Playwright ou o
// Chrome do ambiente). Captura TODAS as mensagens do console (console API,
// exceções não tratadas e falhas de requisição) durante o carregamento +
// interação real (parâmetros, trocas, mapa de calor, simulador, checklist) e FALHA (exit 1) se houver qualquer mensagem. Exit 0 só
// com 0 mensagens.
//
// Uso:
//   node scripts/console-check.mjs [--url http://127.0.0.1:4173/]
//                                  [--chrome /caminho/do/chrome]
//                                  [--settle-ms 5000]
// O binário pode vir de CHROME_PATH. Sem navegador encontrado, aborta com
// exit 2 e mensagem clara — nada é instalado.
import { execSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright-core";

const DEFAULT_URL = "http://127.0.0.1:4173/";
const DEFAULT_SETTLE_MS = 4000;

function parseArgs(argv) {
  const out = { url: DEFAULT_URL, chrome: null, settleMs: DEFAULT_SETTLE_MS };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--url") out.url = argv[++i];
    else if (argv[i] === "--chrome") out.chrome = argv[++i];
    else if (argv[i] === "--settle-ms") out.settleMs = Number(argv[++i]);
    else if (argv[i] === "--help" || argv[i] === "-h") {
      console.log(
        "Uso: node scripts/console-check.mjs [--url URL] [--chrome PATH] [--settle-ms MS]",
      );
      process.exit(0);
    } else {
      throw new Error(`argumento desconhecido: ${argv[i]}`);
    }
  }
  if (!out.url || Number.isNaN(out.settleMs) || out.settleMs < 0) {
    throw new Error("argumentos inválidos");
  }
  return out;
}

function findChrome(explicit) {
  if (explicit && existsSync(explicit)) return explicit;
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  // Cache do Playwright: chromium_headless_shell-<revisão> ou chromium-<revisão>.
  const cache = join(homedir(), ".cache", "ms-playwright");
  try {
    for (const entry of readdirSync(cache)) {
      if (entry.startsWith("chromium_headless_shell-")) {
        const p = join(cache, entry, "chrome-headless-shell-linux64", "chrome-headless-shell");
        if (existsSync(p)) return p;
      }
      if (entry.startsWith("chromium-")) {
        const p = join(cache, entry, "chrome-linux", "chrome");
        if (existsSync(p)) return p;
      }
    }
  } catch {
    // cache ausente — cai para o Chrome do sistema
  }
  for (const name of ["google-chrome-stable", "google-chrome", "chromium", "chromium-browser"]) {
    try {
      const found = execSync(`command -v ${name}`, {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      }).trim();
      if (found) return found;
    } catch {
      // próximo nome
    }
  }
  return null;
}

// Ruído do AMBIENTE (não do site): avisos de renderização por software do
// próprio Chromium (SwiftShader/GL). Exclusão estreita e explícita; tudo o
// resto falha. As ignoradas são listadas no log, nunca escondidas.
const AMBIENT_NOISE = [/SwiftShader/i, /GL Driver/i, /GPU process/i];

const { url, chrome, settleMs } = parseArgs(process.argv.slice(2));
const executablePath = findChrome(chrome);
if (!executablePath) {
  console.error("ERRO: nenhum Chromium/Chrome encontrado (CHROME_PATH, cache do Playwright ou sistema).");
  process.exit(2);
}

const messages = [];
const ignored = [];
const browser = await chromium.launch({
  executablePath,
  args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--no-sandbox"],
});
try {
  const page = await browser.newPage();
  page.on("console", (msg) => {
    const text = `${msg.type()}: ${msg.text()}`;
    if (AMBIENT_NOISE.some((re) => re.test(text))) ignored.push(text);
    else messages.push(text);
  });
  page.on("pageerror", (err) => messages.push(`pageerror: ${err.message}`));
  page.on("requestfailed", (req) => messages.push(`requestfailed: ${req.url()} ${req.failure()?.errorText ?? ""}`));

  await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
  await page.waitForTimeout(settleMs);

  // O painel tem que renderizar de verdade (não só HTTP 200).
  const contexto = (await page.textContent("#contexto-kpis")) ?? "";
  if (!contexto.includes("+43,36%")) throw new Error(`dado oficial não renderizou (${JSON.stringify(contexto.slice(0,120))})`);
  const aviso = (await page.textContent("#aviso-origem")) ?? "";
  if (!aviso.includes("ESTIMATIVA")) throw new Error("rótulo de estimativa ausente");
  const rows = await page.locator("#tabela-cesta tbody tr").count();
  if (rows !== 20) throw new Error(`tabela da cesta incompleta (${rows} linhas)`);
  const blocos = await page.locator("#mapa-calor .bloco").count();
  if (blocos !== 20) throw new Error(`mapa de calor incompleto (${blocos} blocos)`);
  const veredito = (await page.textContent("#veredito")) ?? "";
  if (!veredito.includes("orçamento")) throw new Error("veredito não renderizou");
  const lista = (await page.textContent("#lista-preview")) ?? "";
  if (!lista.includes("LISTA DE COMPRAS")) throw new Error("lista não renderizou");

  // Interação real (A39 também na interação): parâmetros, trocas,
  // filtro, mapa de calor, simulador e checklist.
  await page.locator("#pessoas").fill("6");
  await page.locator("#pessoas").dispatchEvent("change");
  await page.waitForTimeout(300);
  await page.locator("#trocar-altas").click();
  await page.waitForTimeout(300);
  await page.locator("#mapa-calor .bloco").first().click();
  await page.locator("#sim-item").selectOption("carnes");
  await page.locator("#sim-preco").fill("45");
  await page.locator("#sim-preco").dispatchEvent("change");
  await page.locator("#sim-aplicar").click();
  await page.locator("#filtro-grupo").selectOption("Hortifruti");
  await page.waitForTimeout(300);
  await page.locator("#filtro-grupo").selectOption("");
  await page.locator("#checklist-lista input").first().check();
  await page.locator("#limpar-trocas").click();
  await page.waitForTimeout(300);
  await page.waitForTimeout(settleMs);
} finally {
  await browser.close();
}

for (const text of ignored) console.log(`ignorado (ruído do ambiente): ${text}`);
if (messages.length > 0) {
  console.error(`FALHA A39: ${messages.length} mensagem(ns) no console:`);
  for (const text of messages) console.error(`  - ${text}`);
  process.exit(1);
}
console.log("OK A39: console totalmente silencioso (0 mensagens) no carregamento e na interação.");
