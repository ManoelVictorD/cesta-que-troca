# Política de Segurança — Cesta que Troca

## Escopo

Site estático (HTML/CSS/JS vanilla, zero dependência de runtime) publicado no GitHub Pages. Sem back-end, sem banco, sem contas, sem coleta de dados: a CSP declara `connect-src 'none'` e todo o cálculo (cesta, trocas, importação de CSV) acontece no navegador do visitante. Não há dado pessoal para vazar porque nenhum é coletado.

## Como reportar

Use o **Private Vulnerability Reporting** do GitHub deste repositório (aba Security → Report a vulnerability) ou o contato em `.well-known/security.txt`. Não abra issue pública com detalhe explorável antes da correção. Resposta alvo: confirmação em até 7 dias.

## Controles aplicados (baseline do portfólio)

- **CI bloqueante:** testes `node:test`, `node --check`, `npm audit --audit-level=high`, Gitleaks no histórico completo com trava A51 (config sem `[extend] useDefault = true` reprova antes do scan), TruffleHog `--results=verified,unknown` (validade de segredo; sem `--fail` repetido — a action já injeta), Semgrep ERROR + SARIF, CodeQL `security-extended`, Trivy CRITICAL/HIGH, zizmor nos workflows, SBOM CycloneDX, `actions.lock` verificado (`gh actions-lock --verify`, entradas em `workflows:` e `dependencies:`), console silencioso A39 com interação real, trava do canário A49.
- **Cadeia de suprimentos:** actions de terceiros fixadas por SHA de 40 caracteres, permissões mínimas por job, `timeout-minutes` em todo job, `persist-credentials: false`, Dependabot semanal com **cooldown** (7/14/3 dias), Socket Firewall Free no `npm ci`, pre-commit com Gitleaks, CODEOWNERS cobrindo workflows e pastas de agente/IDE (A70).
- **Site:** CSP via `<meta>` (Pages não permite header; `frame-ancestors` nunca vai para a meta — A39), frame-buster em JS, `referrer: no-referrer`, nenhum `innerHTML`/`eval` com dado do usuário (DOM via `createElement`/`textContent`), ingestão de CSV com tetos de tamanho/linhas e rejeição contada.
- **Repositório:** secret scanning + push protection, Dependabot alerts/security updates, PVR, branch protection sem exigência de PR (fluxo de mantenedor único), homepage/topics, uptime horário do Pages com issue de alerta, ZAP DAST baseline contra o site (falha só em HIGH).
- **Histórico limpo desde o nascimento (regra 40):** nenhuma URI placeholder literal em commit algum — valores de teste são montados em pedaços em tempo de execução.

## Ressalva A49 (canary)

A canary token tipo URL **não está plantada** neste repo: uma tentativa de criação foi feita na construção (16/12/2026) e a rota não completou neste ambiente, sem retorno de URL utilizável. Nenhuma URL foi inventada nem acessada. É exceção declarada, não nascimento silencioso: o plantio (token tipo URL, nunca credencial) e o registro da URL https no README + THREAT-MODEL seguem pendentes em commit próprio, cobrados pela trava `canary-trava` a cada push.

## Fora de escopo / N/A justificado

Sem servidor, banco, autenticação, sessão, upload para servidor, IA/LLM, IoT ou app móvel: as classes correspondentes da baseline são N/A por superfície inexistente — detalhe no [THREAT-MODEL.md](THREAT-MODEL.md) (A57–A64) e na [matriz de testes](docs/MATRIZ-TESTES.md).
