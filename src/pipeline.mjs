// pipeline.mjs, ingestão defensiva do CSV de preços do usuário.
// Formato (separador ; ou ,): item;preco;qtd
// item = id da cesta (tomate, cebola, carnes, arroz, ...).
// preco em R$/unidade, qtd mensal por pessoa. Aceita "14,90" e
// "1.234,56". Linha inválida é rejeitada e contada com motivo ,
// nunca vira zero silencioso. Leitura local, nada sai da página.

export const MAX_CARACTERES = 200_000;
export const MAX_LINHAS = 1_000;
const CABECALHO = ["item", "preco", "qtd"];

export function parseValorBr(texto) {
  let t = String(texto ?? "").trim().replace(/^R\$\s*/i, "").replace(/\s/g, "");
  if (!t) return null;
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replaceAll(".", "").replace(",", ".");
  else if (/^-?\d+,\d+$/.test(t)) t = t.replace(",", ".");
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const v = Number(t);
  return Number.isFinite(v) ? v : null;
}

function normalizarId(texto) {
  return String(texto ?? "").trim().toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, "-");
}

export function parseCsvPrecos(texto, idsValidos) {
  if (typeof texto !== "string") return { edicoes: {}, rejeitadas: [], erro: "conteúdo não é texto" };
  if (texto.length > MAX_CARACTERES) {
    return { edicoes: {}, rejeitadas: [], erro: `arquivo acima do teto de ${MAX_CARACTERES} caracteres` };
  }
  const validos = new Set(idsValidos ?? []);
  const brutas = texto.replace(/^﻿/, "").split(/\r?\n/)
    .filter((l) => l.trim().length > 0 && !l.trim().startsWith("#"));
  if (brutas.length === 0) return { edicoes: {}, rejeitadas: [], erro: "arquivo vazio" };
  if (brutas.length - 1 > MAX_LINHAS) {
    return { edicoes: {}, rejeitadas: [], erro: `acima do teto de ${MAX_LINHAS} linhas` };
  }
  const separador = brutas[0].includes(";") ? ";" : ",";
  const cab = brutas[0].split(separador).map((c) => normalizarId(c));
  if (cab.join("|") !== CABECALHO.join("|")) {
    return { edicoes: {}, rejeitadas: [], erro: `cabeçalho esperado: ${CABECALHO.join(separador)}` };
  }
  const edicoes = {};
  const rejeitadas = [];
  brutas.slice(1).forEach((bruta, i) => {
    const numeroLinha = i + 2;
    const rejeita = (motivo) => rejeitadas.push({ numero: numeroLinha, motivo });
    if (/[<>]/.test(bruta)) return rejeita("caracteres inválidos na linha");
    const campos = bruta.split(separador).map((c) => c.trim().replace(/^"|"$/g, ""));
    if (campos.length !== CABECALHO.length) {
      return rejeita(`esperadas ${CABECALHO.length} colunas, vieram ${campos.length}`);
    }
    const [itemT, precoT, qtdT] = campos;
    const id = normalizarId(itemT);
    if (validos.size && !validos.has(id)) return rejeita(`item desconhecido: ${itemT}`);
    if (edicoes[id]) return rejeita(`item duplicado: ${id}`);
    const preco = parseValorBr(precoT);
    if (preco === null || preco < 0 || preco > 100000) return rejeita("preço fora da faixa 0 a 100000");
    const qtd = parseValorBr(qtdT);
    if (qtd === null || qtd < 0 || qtd > 10000) return rejeita("qtd fora da faixa 0 a 10000");
    edicoes[id] = { preco, qtdMes: qtd };
    return undefined;
  });
  if (Object.keys(edicoes).length === 0) {
    return { edicoes, rejeitadas, erro: "nenhuma linha válida no arquivo" };
  }
  return { edicoes, rejeitadas, erro: null };
}
