# Changelog — Cesta que Troca

## [Não lançado]

### Adicionado
- Elevações ESP-01–21 aplicadas (2026-12-18): molde universal de especialistas, catálogo de boas práticas por disciplina, release fechada com SBOM/atestação, acessibilidade de teclado e transversal de repositório.

## Não lançado

- Fechamento total 17/12/2026 (grupo 8): estados de UI carregando/vazio/erro reais e testados, gate visual no CI (axe critical/serious = 0, console zero, overflow zero, regressão 1440/768/390 com baselines olhadas), correções de contraste/overflow na raiz preservando a identidade, testes antecipatórios (A109), matriz de cobertura (A108) e vereditos de especialistas ESP-01–21 (A110) em docs/ESPECIALISTAS.md.

- Correções da auditoria quíntupla de 16/12/2026: serve local com trava de Host/Origin anti-rebinding e confinamento de caminho com separador (com testes), trava de canário estrita (ressalva não passa), teto de tamanho antes de ler CSV importado, exportação neutralizando fórmula, matriz de 40 camadas e 57 testes.

## 1.0.0 — 2026-12-16

- Nascimento do projeto (lote GitHub 16/12, BI & Dashboards): painel imersivo da cesta de compras com IPCA nov/2026 (IBGE, 11/12/2026) — alimentação +1,70%, domicílio +2,01%, tomate +43,36%/+172,04%, carnes +3,54%, cebola +18,40% — cada número oficial com fonte e data; demais itens como estimativa editável rotulada.
- Cesta de 20 itens editável (preço/qtd/pessoas/fator regional/orçamento), mapa de calor por peso×alta, simulador de troca com conta aberta e preço de equilíbrio, ranking de trocas, lista de compras exportável (CSV/texto/JSON/copiar), importação local de CSV de preços, checklist da compra.
- Segurança de nascimento (regras 39/40/43, baseline v2.24): CI bloqueante completo (Gitleaks+trava A51, TruffleHog validade, Semgrep+CodeQL SARIF, Trivy, zizmor, SBOM, actions.lock workflows+dependencies, console A39, canary-trava), ZAP DAST, Socket, pre-commit, Dependabot com cooldown, CODEOWNERS A70, INCIDENT-RESPONSE, THREAT-MODEL A57–A64, matriz de testes A65, security.txt, placeholder em pedaços desde o primeiro commit.
- Ressalva A49: canary não plantada (tentativa de criação em 16/12/2026 sem retorno utilizável) — exceção declarada no README/SECURITY/THREAT-MODEL, plantio pendente em commit próprio.
