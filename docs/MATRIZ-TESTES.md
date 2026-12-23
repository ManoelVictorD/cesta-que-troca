# Matriz de testes — Cesta que Troca (A65)

57 testes reais do runner (`npm test`), incluindo as regressões do serve local da auditoria de 16/12/2026.

Regra: camada só é declarada com evidência localizável (arquivo de teste, job de CI ou leitura ao vivo); o resto é **GAP** nomeado ou **N/A** por superfície inexistente — nunca por improbabilidade, custo ou conveniência. Enumeração completa das 40 camadas da matriz vigente.

| Camada | Estado | Evidência / justificativa |
|---|---|---|
| Unidade | ✅ | 57 testes do runner (`npm test`): analytics, pipeline, fuzz, segurança, serve |
| Componente | ✅ | painel real em jsdom isolado em tests/matriz-fechamento.test.js (monta, troca altas, muda pessoas) e tests/estados-ui.test.js |
| Integração | ✅ | pipeline CSV completo (`tests/pipeline.test.js`) |
| Contrato/API | N/A | sem API/back-end; contrato é o CSV de importação, testado no pipeline |
| Sistema | ✅ | fluxo importar→simular→exportar nos testes + console-check |
| E2E/UI | ✅ | Playwright headless com interação real (`scripts/console-check.mjs`) local + CI |
| Acessibilidade | ✅ | skip-link/labels/foco/contraste, axe-core no visual-check do CI (3 viewports) e forced-colors em styles.css com gate tests/forced-colors-esp16.test.js |
| Visual/regressão | ✅ | baselines pixel versionadas desktop/tablet/mobile e diff no visual-check do CI |
| Performance | ✅ | orçamento medido em scripts/performance-budget.json reprovando no CI (scripts/performance-budget.mjs) |
| Carga | N/A | estático no Pages; cálculo local limitado por tetos do parser |
| Estresse | ✅ | cesta máxima de 500 itens nos tetos de preço/qtd/pessoas em tests/matriz-fechamento.test.js, mais tetos do parser |
| Soak | N/A | página estática sem processo de longa duração |
| Spike | N/A | sem serviço próprio para pico |
| Segurança SAST | ✅ | Semgrep ERROR + CodeQL security-extended + `tests/security.test.js` |
| Segurança DAST | ✅ | ZAP baseline contra o Pages (falha em HIGH) |
| Segurança IAST | N/A | sem aplicação servida instrumentável |
| SCA | ✅ | npm audit, Trivy fs, Dependabot com cooldown, Socket Firewall, SBOM CycloneDX |
| Secret scan | ✅ | Gitleaks histórico + trava A51, TruffleHog, pre-commit |
| Fuzz | ✅ | `tests/fuzz.test.js` (simulador/parâmetros/cesta/parser, seed fixa) |
| Pentest | ✅ | pentest de superfície executável em tests/matriz-fechamento.test.js (CSP, sinks, segredos), trava Host/Origin do serve e DAST ZAP |
| Mutação | ✅ | Stryker em src/analytics.mjs com break ratchet, workflow elevacao.yml agendado |
| Property-based | ✅ | fuzz com invariantes e seed fixa (`tests/fuzz.test.js`) |
| Snapshot | ✅ | saídas CSV/JSON determinísticas em tests/matriz-fechamento.test.js e baselines visuais versionadas |
| Compatibilidade | ✅ | Node declarado conferido contra o CI em teste, 3 viewports Chromium no visual-check e CSS responsivo |
| Dispositivo | ✅ | tamanhos reais desktop 1440, tablet 768 e mobile 390 no visual-check do CI, viewport e breakpoints conferidos em teste |
| Responsivo | ✅ | breakpoints e overflow conferidos nos 3 viewports do visual-check, mais asserção de media query em teste |
| Offline/PWA | ✅ | manifest.webmanifest instalável e sw.js versionado do casco estático, registrado em src/app.mjs e conferido em teste |
| Migração/dados | N/A | sem banco; dados versionados em `data/` |
| Backup/restore | N/A | sem persistência do usuário além do navegador; exportação CSV/JSON testada |
| Caos/resiliência | ✅ | injeção de falha no serve local (Host externo e path traversal recusados, servidor segue) em tests/matriz-fechamento.test.js; uptime A28 |
| Observabilidade | ✅ | uptime do Pages; zero coleta/telemetria |
| Aceitação/UAT | ✅ | critérios da dor em teste: trocar o item que mais subiu economiza com a conta aberta (tests/matriz-fechamento.test.js) |
| Regressão | ✅ | suíte completa a cada mudança (`npm test` no CI) + `tests/serve.test.js` |
| Smoke/sanidade | ✅ | uptime + console-check no CI |
| Exploratório | ✅ | charter registrado e executado em tests/matriz-fechamento.test.js (trocar, errar parâmetro, recuperar, limpar) |
| i18n | N/A | produto pt-BR por desenho (IPCA/cesta brasileira) |
| Usabilidade | ✅ | tarefa completa executável com erro recuperável em jsdom (tests/matriz-fechamento.test.js) |
| Conformidade LGPD | ✅ | cálculo 100% local, sem coleta; CSV importado não sai do navegador |
| Firmware/HIL | N/A | superfície inexistente |
| Console silencioso (A39) | ✅ | console-check Playwright + CSP `connect-src 'none'` |

## Elevação onda 5 — piso A81–A90 (baseline v2.28, regra 46, 16/12/2026)

Ferramenta real com comando que reprova, não menção. Ratchet medido:
threshold no valor atual medido (piso inteiro) ou acima; meta de subida
registrada (coverage linhas/funções ≥90, branches ≥85; mutação high=90),
próxima subida na passada seguinte sem descer o já alcançado.

| Camada | Ferramenta real + comando |
|---|---|
| Coverage threshold (A82) | node --experimental-test-coverage lines99/branches81/functions100 sobre src/analytics.mjs, src/pipeline.mjs, src/data.mjs (medido lines 99.06 branches 81.87 functions 100.00); roda no CI de push (`npm run test:coverage`) |
| Mutação (A83) | Stryker src/analytics.mjs (command runner), score medido 51.86, break=51 em stryker.conf.json; workflow agendado `elevacao.yml` |
| Axe/a11y (A84) | axe-core no visual-check do CI, 3 viewports, zero critical/serious |
| Regressão visual (A85) | baselines versionadas em tests/visual/baselines, diff pixel no visual-check do CI |
| Performance (A86) | orçamento medido scripts/performance-budget.json reprovando no CI |
| Frescor (A87) | tests/frescor.test.js sobre data/contexto-oficial.json (fonte/período/verificadoEm + teto 365d) |
| innerHTML (A88) | zero atribuições innerHTML em src (DOM/textContent ou framework) |
| Monolito UI (A89) | nenhum arquivo de UI >800 linhas (conferido na onda 5) |
| Snapshot local (A90) | trabalho a partir do HEAD remoto confirmado via API; push com parent = HEAD da hora; snapshot local sincronizado após o push |

Fechamento 2026-12-23 (frente D): todas as camadas com evidencia
executavel ou N/A por superficie inexistente; PWA real publicado.
