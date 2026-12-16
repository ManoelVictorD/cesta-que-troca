# Matriz de Testes (A65) — Cesta que Troca

Honesta por construção: camada só é declarada com evidência localizável (arquivo/comando/run); o resto é **GAP** com dono e prazo, ou **N/A** por superfície inexistente — nunca por improbabilidade.

| Camada | Estado | Evidência / justificativa |
|---|---|---|
| Unidade (núcleo puro) | ✅ | `tests/analytics.test.js` — conta, trocas, calor, exportações, origem oficial×estimativa |
| Integração (pipeline CSV) | ✅ | `tests/pipeline.test.js` — parser defensivo, rejeições contadas |
| Fuzz/property | ✅ | `tests/fuzz.test.js` — 2000 simulador, 2000 parâmetros, 500 cesta, 1000 parser, seed fixa |
| Segurança estática (repo) | ✅ | `tests/security.test.js` — CSP, anti-XSS, A51, placeholder em pedaços, canário/ressalva, CODEOWNERS, workflows SHA/timeout, cooldown, lock |
| E2E navegador + console A39 | ✅ | `scripts/console-check.mjs` (Playwright headless, interação real) local + job `console` no CI |
| Lint/sintaxe | ✅ | `node --check` em todos os `.mjs` (job `test` do CI); sem dependência de lint externa — GAP nomeado: ESLint não adotado (superfície pequena, `node --check` + testes cobrem; dono: mantenedor, revisitar se `src/` crescer) |
| SAST | ✅ | Semgrep ERROR + CodeQL security-extended (SARIF) no CI |
| SCA/dependências | ✅ | `npm audit`, Trivy fs, Dependabot + cooldown, Socket Firewall, SBOM CycloneDX |
| Segredos | ✅ | Gitleaks histórico + trava A51, TruffleHog validade, pre-commit, push protection |
| DAST | ✅ | ZAP baseline contra o Pages (job `zap`, falha em HIGH) |
| Acessibilidade | ⚠️ parcial | skip-link, labels/aria-labels, foco visível por outline nos blocos, contraste da paleta conferido visualmente — GAP: sem auditoria automatizada (axe) no CI; dono: mantenedor, prazo: próxima passada de auditoria do lote |
| Performance | ⚠️ parcial | site estático sem runtime de terceiro, peso pequeno por construção — GAP: sem orçamento Lighthouse no CI; dono: mantenedor, prazo: próxima passada |
| Visual/regressão de screenshot | ⚠️ GAP | conferência visual manual na construção; sem snapshot automatizado — dono: mantenedor |
| Contrato/API | N/A | sem API/back-end |
| Banco/migração | N/A | sem banco |
| Autenticação/sessão | N/A | sem login |
| Carga/stress | N/A | estático no Pages; cálculo local limitado por tetos do parser |
| Mobile nativo/IoT/firmware/HIL | N/A | superfície inexistente |
| IA/LLM eval adversarial | N/A | nenhum modelo/agente (A59) |
| Caos/resiliência | N/A | sem serviço próprio; uptime monitorado (A28) |

Comando único local: `npm test` (unidade+integração+fuzz+segurança) e `npm run console-check` com `node scripts/serve.mjs <porta>` no ar.
