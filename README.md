# Cesta que Troca

**O IPCA de novembro de 2026 item a item — e o que trocar na compra do mês mantendo a refeição.**

Painel BI imersivo, público e gratuito: a cesta de compras com a variação do mês e de 12 meses, mapa de calor por item, simulador de troca (item caro → substituto) com a conta aberta e lista de compras exportável. Para a família que faz a compra do mês e para o pequeno varejo/restaurante que monta cardápio e preço.

**Site:** https://manoelvictord.github.io/cesta-que-troca/

## A dor

O IPCA de novembro de 2026 (IBGE, divulgado em **11/12/2026**) mostrou alimentação **+1,70%** no mês e alimentação no domicílio **+2,01%**, com **tomate +43,36% no mês e +172,04% em 12 meses**, **cebola +18,40%** e **carnes +3,54%**. O índice vira notícia, mas ninguém mostra, item a item, o que trocar sem perder a refeição. A troca certa economiza toda semana — e, para o restaurante, é margem sem subir o preço do prato.

## O que o painel faz

1. **Dado oficial sem maquiagem** — só os números do IBGE (11/12/2026), cada um com fonte, data e link de conferência.
2. **Sua cesta do mês** — 20 itens com preço, quantidade por pessoa, variação do mês/12 meses, origem do dado e substituto sugerido. Pessoas na casa, fator de preço da cidade e orçamento editáveis; preço e quantidade editáveis direto na tabela; importação de CSV com os preços que você pagou (leitura local).
3. **Mapa de calor** — tamanho = peso no gasto, cor = alta no mês (escala logarítmica), clique detalha e manda o item ao simulador; ranking de altas ao lado.
4. **Simulador de troca** — item caro → substituto com fator de equivalência declarado, economia por mês/ano, preço de equilíbrio do substituto e a conta escrita passo a passo. Ranking das trocas que mais economizam.
5. **Lista de compras exportável** — CSV, texto, JSON e copiar, já com as trocas marcadas aplicadas.
6. **Checklist da compra inteligente** e método/limites declarados.

## Oficial × estimativa (regra do projeto)

- **Oficial:** alimentação +1,70%, domicílio +2,01%, tomate +43,36%/+172,04%, carnes +3,54%, cebola +18,40% — IBGE, IPCA nov/2026, 11/12/2026. Fonte: https://www.ibge.gov.br/estatisticas/economicas/precos-e-custos/9256-indice-nacional-de-precos-ao-consumidor-amplo.html
- **Estimativa editável:** preços de prateleira, quantidades, variações dos demais itens e preços/fatores dos substitutos. São valores de partida rotulados em toda a interface — **nunca apresentados como oficiais**. Troque pelos preços do seu mercado ou importe o CSV da sua nota.

Economia é estimativa com a conta aberta, não promessa: custo do item − custo do substituto equivalente.

## Como rodar

Site estático, zero dependência de runtime, zero coleta de dados (CSP `connect-src 'none'`).

```bash
npm test                 # testes (node:test)
npm run export-data      # regenera data/ a partir de src/
node scripts/ingest.mjs data/modelo-importacao.csv
node scripts/serve.mjs 4173   # http://127.0.0.1:4173/
npm run console-check    # A39: console silencioso (com o serve no ar)
```

Importação de preços: CSV `item;preco;qtd` (id do item, preço em R$ aceitando `14,90`, quantidade mensal por pessoa) — modelo em `data/modelo-importacao.csv`, leitura local no navegador.

## Estrutura

- `src/data.mjs` — contexto oficial (fonte+data) e cesta com origem declarada
- `src/analytics.mjs` — núcleo puro: custos, trocas, calor, agregados, exportações
- `src/pipeline.mjs` — ingestão defensiva do CSV de preços
- `src/app.mjs` — interface (DOM sem innerHTML de dado do usuário)
- `data/` — cesta de exemplo (CSV/JSON), contexto oficial, modelo de importação
- `docs/` — arquitetura, pipeline, teste adversarial e a [matriz de testes A65](docs/MATRIZ-TESTES.md)

## Segurança

Baseline de segurança aplicada desde o nascimento: CI com testes, Gitleaks (histórico completo, config com `[extend]` — trava A51), TruffleHog com verificação de validade, Semgrep + CodeQL (security-extended), Trivy, zizmor, SBOM CycloneDX, actions fixadas por SHA com `actions.lock` verificado, console silencioso (A39), ZAP DAST contra o site, Socket Firewall, pre-commit, Dependabot com cooldown, `security.txt`, CODEOWNERS (incl. pastas de agente, A70) e trava do canário A49. Ver [SECURITY.md](SECURITY.md), [THREAT-MODEL.md](THREAT-MODEL.md) e [INCIDENT-RESPONSE.md](INCIDENT-RESPONSE.md).

- **Canary token (A49) plantado em 16/12/2026:** https://h9pm9p8dy853r615c8g0nzi9s.canarytokens.com/ — tripwire de detecção (web bug, memo conforme o repositório); se alguém acessar, o alerta chega ao e-mail do mantenedor. Nunca acessada por nós; a trava `canary-trava` confere a presença aqui e no THREAT-MODEL sem acessar a URL.

## Licença

MIT — ver [LICENSE](LICENSE). Projeto de portfólio de Manoel Victor Duarte: segurança da informação, LGPD, IA Aplicada, Dados, Cloud e Cybersecurity sem complicar.

## Canário A49

Canary token (web bug) A49 plantado em 16/12/2026 — tripwire de detecção: https://canarytokens.com/feedback/traffic/krq98ewtiqzko9vu4e0x6q665/submit.aspx (URL nunca acessada pela manutenção; o workflow `canary-trava.yml` confere a presença nos dois arquivos e falha se ela sumir em silêncio).
