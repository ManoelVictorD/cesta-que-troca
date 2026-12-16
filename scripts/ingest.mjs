// ingest.mjs — valida CSV de preços do usuário (item;preco;qtd).
// Uso: node scripts/ingest.mjs caminho/precos.csv [saida.json]
import { closeSync, fstatSync, openSync, readFileSync, writeFileSync } from "node:fs";
import { CESTA } from "../src/data.mjs";
import { parseCsvPrecos } from "../src/pipeline.mjs";

const [entrada, saida = "data/precos-importados.json"] = process.argv.slice(2);
if (!entrada) {
  console.error("Uso: node scripts/ingest.mjs caminho/precos.csv [saida.json]");
  process.exit(2);
}
// descritor único: fstat+leitura no mesmo fd (sem corrida stat→read, CodeQL js/file-system-race)
const fd = openSync(entrada, "r");
let conteudo;
try {
  if (fstatSync(fd).size > 1_000_000) {
    console.error("Ingestão recusada: arquivo acima do teto de 1 MB.");
    process.exit(1);
  }
  conteudo = readFileSync(fd, "utf8");
} finally {
  closeSync(fd);
}
const { edicoes, rejeitadas, erro } = parseCsvPrecos(conteudo, CESTA.map((i) => i.id));
if (erro) {
  console.error(`Ingestão recusada: ${erro}`);
  process.exit(1);
}
writeFileSync(saida, JSON.stringify(edicoes, null, 2) + "\n", "utf8");
console.log(`${Object.keys(edicoes).length} itens válidos gravados em ${saida}; ${rejeitadas.length} linhas rejeitadas.`);
for (const r of rejeitadas.slice(0, 20)) console.log(`  linha ${r.numero}: ${r.motivo}`);

