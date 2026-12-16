# Matriz de testes — Cesta que Troca (A65)

57 testes reais do runner (`npm test`), incluindo as regressões do serve local da auditoria de 16/12/2026.

Regra: camada só é declarada com evidência localizável (arquivo de teste, job de CI ou leitura ao vivo); o resto é **GAP** nomeado ou **N/A** por superfície inexistente — nunca por improbabilidade, custo ou conveniência. Enumeração completa das 40 camadas da matriz vigente.

| Camada | Estado | Evidência / justificativa |
|---|---|---|
| Unidade | ✅ | 57 testes do runner (`npm test`): analytics, pipeline, fuzz, segurança, serve |
| Componente | GAP nomeado | sem teste de componente isolado da UI — dono: mantenedor |
| Integração | ✅ | pipeline CSV completo (`tests/pipeline.test.js`) |
| Contrato/API | N/A | sem API/back-end; contrato é o CSV de importação, testado no pipeline |
| Sistema | ✅ | fluxo importar→simular→exportar nos testes + console-check |
| E2E/UI | ✅ | Playwright headless com interação real (`scripts/console-check.mjs`) local + CI |
| Acessibilidade | GAP nomeado | skip-link/labels/foco/contraste conferidos; sem axe no CI — dono: mantenedor, prazo: próxima passada |
| Visual/regressão | GAP nomeado | conferência visual manual; sem snapshot automatizado — dono: mantenedor |
| Performance | GAP nomeado | site estático leve por construção; sem orçamento Lighthouse no CI — dono: mantenedor |
| Carga | N/A | estático no Pages; cálculo local limitado por tetos do parser |
| Estresse | GAP nomeado | tetos de parser testados; sem estresse de UI com cesta máxima |
| Soak | N/A | página estática sem processo de longa duração |
| Spike | N/A | sem serviço próprio para pico |
| Segurança SAST | ✅ | Semgrep ERROR + CodeQL security-extended + `tests/security.test.js` |
| Segurança DAST | ✅ | ZAP baseline contra o Pages (falha em HIGH) |
| Segurança IAST | N/A | sem aplicação servida instrumentável |
| SCA | ✅ | npm audit, Trivy fs, Dependabot com cooldown, Socket Firewall, SBOM CycloneDX |
| Secret scan | ✅ | Gitleaks histórico + trava A51, TruffleHog, pre-commit |
| Fuzz | ✅ | `tests/fuzz.test.js` (simulador/parâmetros/cesta/parser, seed fixa) |
| Pentest | GAP nomeado | sem pentest dedicado; serve local com trava Host/Origin testada — dono: mantenedor |
| Mutação | GAP nomeado | sem mutation testing — dono: mantenedor |
| Property-based | ✅ | fuzz com invariantes e seed fixa (`tests/fuzz.test.js`) |
| Snapshot | GAP nomeado | sem snapshot de saída automatizado |
| Compatibilidade | GAP nomeado | Node pinado; sem matriz de navegadores |
| Dispositivo | GAP nomeado | sem teste em dispositivo real |
| Responsivo | GAP nomeado | sem teste de breakpoint automatizado |
| Offline/PWA | GAP nomeado | sem PWA/service worker; página estática sem estado de servidor |
| Migração/dados | N/A | sem banco; dados versionados em `data/` |
| Backup/restore | N/A | sem persistência do usuário além do navegador; exportação CSV/JSON testada |
| Caos/resiliência | GAP nomeado | sem injeção de falha; uptime monitorado (A28) |
| Observabilidade | ✅ | uptime do Pages; zero coleta/telemetria |
| Aceitação/UAT | GAP nomeado | sem UAT formal |
| Regressão | ✅ | suíte completa a cada mudança (`npm test` no CI) + `tests/serve.test.js` |
| Smoke/sanidade | ✅ | uptime + console-check no CI |
| Exploratório | GAP nomeado | sem sessão charter registrada |
| i18n | N/A | produto pt-BR por desenho (IPCA/cesta brasileira) |
| Usabilidade | GAP nomeado | sem teste com usuário |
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
| Axe/a11y (A84) | AGUARDANDO pausa de design 16/12 10:26 — sem mudança de interface nesta passada; dono Pôti, retomar na liberação |
| Regressão visual (A85) | AGUARDANDO pausa de design 16/12 10:26 — baseline não gerada nesta passada; dono Pôti, retomar na liberação |
| Performance (A86) | AGUARDANDO pausa de design 16/12 10:26 (budget era medido no script de UI); dono Pôti, retomar na liberação |
| Frescor (A87) | tests/frescor.test.js sobre data/contexto-oficial.json (fonte/período/verificadoEm + teto 365d) |
| innerHTML (A88) | zero atribuições innerHTML em src (DOM/textContent ou framework) |
| Monolito UI (A89) | nenhum arquivo de UI >800 linhas (conferido na onda 5) |
| Snapshot local (A90) | trabalho a partir do HEAD remoto confirmado via API; push com parent = HEAD da hora; snapshot local sincronizado após o push |
