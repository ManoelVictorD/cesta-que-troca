# Teste adversarial — Cesta que Troca

Superfície de entrada: parâmetros da interface, preços/quantidades editáveis e CSV importado. Sem servidor, o adversário realista é o arquivo/valores hostis tentando quebrar a conta, injetar script ou fazer estimativa parecer oficial.

Casos cobertos (testes + fuzz determinístico):
- CSV com HTML/script, item desconhecido, duplicado, preço negativo/absurdo, cabeçalho errado, arquivo gigante — rejeitado/contado, nunca executado (`tests/pipeline.test.js`, `tests/fuzz.test.js`).
- Valores extremos/NaN no simulador e nos parâmetros — clamp declarado, resultado sempre finito.
- XSS por nome de item/substituto — impossível por construção: DOM só com `textContent`; teste proíbe `innerHTML`/`eval`/`document.write`.
- Confusão oficial×estimativa — testes travam os 6 números do IBGE, os 3 itens oficiais e a exigência de fonte+data.
- Placeholder/segredo no histórico — URI de teste só em pedaços; Gitleaks+TruffleHog no CI.

Nenhum achado confirmado em aberto nesta versão; a canary A49 segue como ressalva explícita (ver README/SECURITY/THREAT-MODEL), não como achado de código.
