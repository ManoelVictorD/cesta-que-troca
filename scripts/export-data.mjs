// export-data.mjs — gera data/ a partir de src/ (fonte única):
// cesta de exemplo (CSV/JSON), contexto oficial e modelo de importação.
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  PADRAO, gerarJson, gerarListaCsv, montarLinhas, validarCesta, validarContexto,
} from "../src/analytics.mjs";
import { CESTA, CONTEXTO_REAL } from "../src/data.mjs";

const problemas = [...validarContexto(CONTEXTO_REAL), ...validarCesta(CESTA)];
if (problemas.length) {
  console.error("Dados inválidos:\n" + problemas.join("\n"));
  process.exit(1);
}
const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
mkdirSync(join(raiz, "data"), { recursive: true });
// Exemplo exportado já com as trocas das altas >= 3% marcadas.
const edicoes = {};
for (const item of CESTA) if (item.variacaoMes >= 3) edicoes[item.id] = { trocar: true };
const ls = montarLinhas(CESTA, PADRAO, edicoes);
writeFileSync(join(raiz, "data", "cesta-exemplo.csv"), gerarListaCsv(ls, PADRAO), "utf8");
writeFileSync(join(raiz, "data", "cesta-exemplo.json"), gerarJson(ls, PADRAO, CONTEXTO_REAL) + "\n", "utf8");
writeFileSync(join(raiz, "data", "contexto-oficial.json"), JSON.stringify(CONTEXTO_REAL, null, 2) + "\n", "utf8");
const modelo = ["item;preco;qtd",
  ...CESTA.map((i) => `${i.id};${String(i.preco).replace(".", ",")};${String(i.qtdMes).replace(".", ",")}`)].join("\n") + "\n";
writeFileSync(join(raiz, "data", "modelo-importacao.csv"), modelo, "utf8");
console.log("data/cesta-exemplo.csv, data/cesta-exemplo.json, data/contexto-oficial.json e data/modelo-importacao.csv gerados.");
