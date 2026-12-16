# Threat Model — Cesta que Troca

Site estático de BI (cesta de compras × IPCA) no GitHub Pages. Sem back-end, sem login, sem coleta: o ativo é a **integridade do dado exibido** (oficial × estimativa nunca confundidos) e a **confiança do visitante** (nenhum script de terceiro, nenhum dado saindo do navegador).

## Superfícies

| Superfície | Existe? | Observação |
|---|---|---|
| Página estática (Pages) | sim | HTML/CSS/JS próprios, CSP `connect-src 'none'` |
| Entrada do usuário | sim, local | parâmetros, preços editáveis, CSV importado — tudo no navegador |
| API/back-end/banco | não | N/A por superfície inexistente |
| Autenticação/sessão | não | N/A |
| IA/LLM/agente/MCP | não | N/A (A59) |
| IoT/mobile/desktop nativo | não | N/A (A62) |
| CI/CD (GitHub Actions) | sim | superfície real de supply chain |
| Dependências | mínima | `playwright-core` só dev (console-check); runtime zero |

## Ameaças e controles

- **XSS via CSV/preço importado** → DOM só com `createElement`/`textContent`; teste proíbe `innerHTML`/`eval`/`document.write`; CSP `script-src 'self'`; parser rejeita `<`/`>` e conta rejeições.
- **Dado falso apresentado como oficial** (integridade) → origem declarada por item, validação exige fonte+data+URL https no contexto, testes travam os 6 números do IBGE e os 3 itens oficiais; estimativa rotulada na UI, no CSV e no JSON.
- **CSV hostil (tamanho, linhas, valores absurdos)** → tetos de 200 mil caracteres/1.000 linhas, faixas numéricas, duplicado/desconhecido rejeitados com motivo; fuzz determinístico no parser e no simulador.
- **Supply chain (action/pacote malicioso)** → SHA pin + `actions.lock` verificado, zizmor, Socket Firewall, Dependabot com cooldown, SBOM, Trivy/Semgrep/CodeQL, `persist-credentials: false`, permissões mínimas, timeout em todo job.
- **Segredo commitado** → Gitleaks histórico completo + trava A51, TruffleHog validade, pre-commit, secret scanning + push protection; placeholder de teste só em pedaços (regra 40).
- **Clickjacking / framing** → frame-buster JS (Pages sem header; `frame-ancestors` fora da meta por A39).
- **Defacement via conta do mantenedor** → CODEOWNERS (workflows + pastas de agente A70), branch protection, PVR, `security.txt`, uptime horário com alerta.
- **Console poluído mascarando erro** → A39: zero mensagens, verificado headless com interação real em CI e local.

## A57–A64 (catálogo, baseline v2.17+)

- **A57 Cobertura por catálogo:** ameaças acima mapeadas às classes do catálogo do portfólio; cobertura absoluta **não** é declarada — gap nomeado: DAST só baseline (ZAP), sem teste autenticado porque não há autenticação.
- **A58 ASVS por risco:** superfície pública sem dado pessoal → nível 1 como referência (validação de entrada, CSP, sem segredo no cliente); itens de sessão/criptografia de servidor são N/A.
- **A59 LLM/agente/MCP:** N/A — nenhum modelo, agente ou MCP neste projeto; nenhuma entrada vira prompt.
- **A60 KEV ∩ inventário:** inventário = `package-lock.json` (1 devDependency) + actions pinadas; Dependabot alerts + Trivy + `npm audit` no CI cruzam vulnerabilidade conhecida a cada push/semana.
- **A61 SLSA/proveniência:** sem release binária; proveniência = commit assinado pelo fluxo da API do mantenedor + SBOM CycloneDX como artefato do CI + lock de actions. Attestation formal de build é gap nomeado (site estático servido da branch).
- **A62 Superfícies cloud/K8s/IoT/mobile/desktop:** N/A — só Pages estático; nenhuma credencial cloud no repo ou no CI além do token efêmero do Actions com permissões mínimas.
- **A63 Humano (social/insider/físico):** mantenedor único; risco é conta GitHub — mitigado por CODEOWNERS, branch protection, push protection e PVR; engenharia social contra o mantenedor fica fora do controle do repo (registrado, não fingido).
- **A64 Detecção/resposta exercitada:** uptime horário abre issue, ZAP semanal, secret-scan semanal, canary-trava a cada push; procedimento em [INCIDENT-RESPONSE.md](INCIDENT-RESPONSE.md).

## Canário A49

- **Canary token (A49) plantado em 16/12/2026:** https://h9pm9p8dy853r615c8g0nzi9s.canarytokens.com/ — tripwire de detecção (web bug, memo conforme o repositório); se alguém acessar, o alerta chega ao e-mail do mantenedor. Nunca acessada por nós; a trava `canary-trava` confere a presença aqui e no README sem acessar a URL.

## Limites honestos

Preço de prateleira e variação de item sem divulgação do IBGE são estimativas editáveis — o modelo de ameaça inclui o próprio painel induzir decisão errada se o usuário não trocar pelos preços dele; por isso o rótulo, a conta aberta e o fator declarado. ZAP baseline não substitui pentest; Pages não permite headers de segurança (compensado com CSP meta + frame-buster).

## Canário A49

Canary token (web bug) A49 plantado em 16/12/2026 — tripwire de detecção: https://canarytokens.com/feedback/traffic/krq98ewtiqzko9vu4e0x6q665/submit.aspx (URL nunca acessada pela manutenção; o workflow `canary-trava.yml` confere a presença nos dois arquivos e falha se ela sumir em silêncio).
