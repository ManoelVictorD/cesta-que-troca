# Arquitetura — Cesta que Troca

Site estático sem build e sem dependência de runtime. Três camadas puras + interface:

- `src/data.mjs` — fonte única do dado: contexto oficial do IBGE (IPCA nov/2026, 11/12/2026, com fonte+data+URL por número) e cesta de 20 itens com origem declarada (`oficial` só tomate/cebola/carnes; resto `estimativa` editável) e substituto com fator de equivalência.
- `src/analytics.mjs` — núcleo puro e testável: validação de parâmetros/contexto/cesta, montagem de linhas (preço × qtd × pessoas × fator regional), resumo (totais, economia, alta ponderada, orçamento), agregados por grupo, calor logarítmico, simulador de troca com preço de equilíbrio, ranking e exportações CSV/texto/JSON.
- `src/pipeline.mjs` — ingestão defensiva do CSV de preços do usuário (tetos, rejeição contada, ids normalizados).
- `src/app.mjs` — DOM via `createElement`/`textContent` (zero `innerHTML` de dado do usuário), estado local, downloads via Blob, frame-buster, CSP `connect-src 'none'`: nada sai do navegador.

`scripts/export-data.mjs` regenera `data/` a partir de `src/` (fonte única); `scripts/ingest.mjs` valida CSV fora do navegador; `scripts/serve.mjs` + `scripts/console-check.mjs` provam o console silencioso (A39). Deploy: GitHub Pages via workflow com actions pinadas por SHA e `actions.lock` verificado.
