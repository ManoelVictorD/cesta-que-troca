# Pipeline de dados — Cesta que Troca

1. **Fonte oficial (manual, versionada):** números do IPCA nov/2026 (IBGE, 11/12/2026) entram em `src/data.mjs` com fonte, data de publicação, data de conferência e URL. `validarContexto` reprova número sem fonte/data/URL https — em teste e no `export-data`.
2. **Estimativas (declaradas):** preços/quantidades/variações dos demais itens vivem no mesmo arquivo, rotulados `estimativa`, editáveis na interface e substituíveis pelo CSV do usuário.
3. **Exportação:** `npm run export-data` gera `data/cesta-exemplo.csv|json`, `data/contexto-oficial.json` e `data/modelo-importacao.csv` a partir de `src/` — dado derivado nunca é editado à mão.
4. **Ingestão do usuário:** CSV `item;preco;qtd` lido localmente (navegador ou `scripts/ingest.mjs`), com tetos de 200 mil caracteres/1.000 linhas, faixa numérica, item desconhecido/duplicado rejeitado e contado. Linha inválida nunca vira zero silencioso.
5. **Atualização mensal:** novo IPCA → atualizar `CONTEXTO_REAL` e as variações oficiais com nova fonte/data, rodar testes (que travam os valores), regenerar `data/` e registrar no CHANGELOG. Estimativa nunca é promovida a oficial sem divulgação do IBGE.
