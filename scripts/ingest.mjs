// ingest.mjs — valida CSV de preços do usuário (item;preco;qtd).
// Uso: node scripts/ingest.mjs caminho/precos.csv [saida.json]
import { readFileSync, statSync, writeFileSync } from "node:fs";
import { CESTA } from "../src/data.mjs";
import { parseCsvPrecos } from "../src/pipeline.mjs";

const [entrada, saida = "data/precos-importados.json"] = process.argv.slice(2);
if (!entrada) {
  console.error("Uso: node scripts/ingest.mjs caminho/precos.csv [saida.json]");
  process.exit(2);
}
if (statSync(entrada).size > 1_000_000) {
  console.error("Ingestão recusada: arquivo acima do teto de 1 MB.");
  process.exit(1);
}
const { edicoes, rejeitadas, erro } = parseCsvPrecos(readFileSync(entrada, "utf8"), CESTA.map((i) => i.id));
if (erro) {
  console.error(`Ingestão recusada: ${erro}`);
  process.exit(1);
}
writeFileSync(saida, JSON.stringify(edicoes, null, 2) + "\n", "utf8");
console.log(`${Object.keys(edicoes).length} itens válidos gravados em ${saida}; ${rejeitadas.length} linhas rejeitadas.`);
for (const r of rejeitadas.slice(0, 20)) console.log(`  linha ${r.numero}: ${r.motivo}`);
