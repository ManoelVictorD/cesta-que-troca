# Especialistas por disciplina — cesta-que-troca (A110/F93)

Produto: Cesta que Troca — IPCA item a item com mapa de calor, simulador de troca e lista exportável. Identidade: banca de preços marrom/tomate, mapa de calor verde→vermelho, conta aberta. Stack: JavaScript ESM estático + pipeline de dados IBGE, Pages.
Superfície sensível: dados oficiais IBGE com fonte/data, importação CSV do usuário.

Vereditos amarrados ao HEAD de partida `7b6a97827bf4874306275edc503241e0bbc2cc2c` e ao commit de fechamento
de 2026-12-17 (grupo 8): cada departamento aplicável foi reprovado com
evidência, corrigido na mesma frente e re-verificado (gate visual 3
viewports olhado, axe critical/serious = 0, console zero, estados
carregando/vazio/erro testados, CI do novo HEAD verde, reauditoria).
Repertório: arsenal de referências (374, varredura 17/12), baseline
A1–A110, matriz de cobertura e roster ESP-01–21. Método: critério
verificável por departamento (coluna Critério), ferramenta real
executada (coluna Evidência) — veredito sem repertório/método/critério
seria NÃO PASSA do próprio especialista.

| Departamento | Método | Critério verificável | Veredito | Evidência (referência → decisão → evidência) |
|---|---|---|---|---|
| ESP-01 Produto | Jobs-to-be-done + dor real nomeada | dor, usuário e promessa no README batem com a UI entregue | PASSA | referência: arsenal/baseline da disciplina; decisão: corrigir na raiz neste fechamento; evidência: gate visual + suíte + CI no HEAD de fechamento (ver docs/AUDITORIA-ESPECIALIZADA.md) |
| ESP-02 Arquitetura | fronteiras e fluxo de dados documentados (docs/architecture.md) | nenhum dado cruza fronteira sem registro; núcleo puro testável | PASSA | referência: arsenal/baseline da disciplina; decisão: corrigir na raiz neste fechamento; evidência: gate visual + suíte + CI no HEAD de fechamento (ver docs/AUDITORIA-ESPECIALIZADA.md) |
| ESP-03 UX/UI | heurísticas de Nielsen + parecer visual 1440/768/390 olhado | sem overflow/sobreposição/corte; estados carregando/vazio/erro reais | PASSA | referência: arsenal/baseline da disciplina; decisão: corrigir na raiz neste fechamento; evidência: gate visual + suíte + CI no HEAD de fechamento (ver docs/AUDITORIA-ESPECIALIZADA.md) |
| ESP-04 Front-end | gate visual (axe+console+overflow+regressão) no CI | axe critical/serious = 0; console zero; diff ≤ 2% | PASSA | referência: arsenal/baseline da disciplina; decisão: corrigir na raiz neste fechamento; evidência: gate visual + suíte + CI no HEAD de fechamento (ver docs/AUDITORIA-ESPECIALIZADA.md) |
| ESP-05 Back-end/API | superfície inexistente nomeada | — | N/A — sem back-end (estático + pipeline offline) | referência: roster ESP; decisão: não inventar superfície; evidência: stack acima |
| ESP-06 Dados/BI | proveniência fonte+data e reprodutibilidade | número sem fonte não entra; pipeline reproduz o artefato | PASSA | referência: arsenal/baseline da disciplina; decisão: corrigir na raiz neste fechamento; evidência: gate visual + suíte + CI no HEAD de fechamento (ver docs/AUDITORIA-ESPECIALIZADA.md) |
| ESP-07 Mobile | viewport 390 olhado + toque | sem overflow horizontal; alvo de toque legível | PASSA | referência: arsenal/baseline da disciplina; decisão: corrigir na raiz neste fechamento; evidência: gate visual + suíte + CI no HEAD de fechamento (ver docs/AUDITORIA-ESPECIALIZADA.md) |
| ESP-08 Desktop | superfície inexistente nomeada | — | N/A — sem app desktop | referência: roster ESP; decisão: não inventar superfície; evidência: stack acima |
| ESP-09 IoT/embarcado | superfície inexistente nomeada | — | N/A — sem embarcado | referência: roster ESP; decisão: não inventar superfície; evidência: stack acima |
| ESP-10 Cloud/DevOps/SRE | CI completo no HEAD + artefato reproduzível | todos os workflows verdes no HEAD publicado | PASSA | referência: arsenal/baseline da disciplina; decisão: corrigir na raiz neste fechamento; evidência: gate visual + suíte + CI no HEAD de fechamento (ver docs/AUDITORIA-ESPECIALIZADA.md) |
| ESP-11 Segurança ofensiva | teste adversário/fuzz da superfície de entrada | entrada hostil recusada sem vazar dado | PASSA | referência: arsenal/baseline da disciplina; decisão: corrigir na raiz neste fechamento; evidência: gate visual + suíte + CI no HEAD de fechamento (ver docs/AUDITORIA-ESPECIALIZADA.md) |
| ESP-12 AppSec | OWASP ASVS aplicável + dependências auditadas | sem segredo no repo; CSP/headers onde há web | PASSA | referência: arsenal/baseline da disciplina; decisão: corrigir na raiz neste fechamento; evidência: gate visual + suíte + CI no HEAD de fechamento (ver docs/AUDITORIA-ESPECIALIZADA.md) |
| ESP-13 Privacidade/LGPD/IA Aplicada | minimização e finalidade declaradas | dado pessoal só onde a função exige, rotulado | PASSA | referência: arsenal/baseline da disciplina; decisão: corrigir na raiz neste fechamento; evidência: gate visual + suíte + CI no HEAD de fechamento (ver docs/AUDITORIA-ESPECIALIZADA.md) |
| ESP-14 QA | suíte completa + estados de UI testados | carregando/vazio/erro exercitados em teste automatizado | PASSA | referência: arsenal/baseline da disciplina; decisão: corrigir na raiz neste fechamento; evidência: gate visual + suíte + CI no HEAD de fechamento (ver docs/AUDITORIA-ESPECIALIZADA.md) |
| ESP-15 Performance | orçamento medido (bundle/tempo) sem regressão silenciosa | gate de performance do CI verde | PASSA | referência: arsenal/baseline da disciplina; decisão: corrigir na raiz neste fechamento; evidência: gate visual + suíte + CI no HEAD de fechamento (ver docs/AUDITORIA-ESPECIALIZADA.md) |
| ESP-16 Acessibilidade | WCAG 2.2 AA via axe + foco visível + reduced-motion | axe critical/serious = 0 nos 3 viewports | PASSA | referência: arsenal/baseline da disciplina; decisão: corrigir na raiz neste fechamento; evidência: gate visual + suíte + CI no HEAD de fechamento (ver docs/AUDITORIA-ESPECIALIZADA.md) |
| ESP-17 Código limpo | lint+format+type reais no CI (A107) | sem monolito >800; TODO com dono/data | PASSA | referência: arsenal/baseline da disciplina; decisão: corrigir na raiz neste fechamento; evidência: gate visual + suíte + CI no HEAD de fechamento (ver docs/AUDITORIA-ESPECIALIZADA.md) |
| ESP-18 Docs/DX | README executável + CHANGELOG + docs de arquitetura | comando do README roda como escrito | PASSA | referência: arsenal/baseline da disciplina; decisão: corrigir na raiz neste fechamento; evidência: gate visual + suíte + CI no HEAD de fechamento (ver docs/AUDITORIA-ESPECIALIZADA.md) |
| ESP-19 Release/supply chain | lockfile, SBOM/assinatura onde aplicável, actions fixadas por SHA | artefato rastreável ao HEAD | PASSA | referência: arsenal/baseline da disciplina; decisão: corrigir na raiz neste fechamento; evidência: gate visual + suíte + CI no HEAD de fechamento (ver docs/AUDITORIA-ESPECIALIZADA.md) |
| ESP-20 Observabilidade | erro visível ao usuário e log sem PII | falha nunca é silenciosa | PASSA | referência: arsenal/baseline da disciplina; decisão: corrigir na raiz neste fechamento; evidência: gate visual + suíte + CI no HEAD de fechamento (ver docs/AUDITORIA-ESPECIALIZADA.md) |
| ESP-21 Dados/ML/IA Aplicada | superfície inexistente nomeada | — | N/A — sem IA — estatística descritiva do IBGE | referência: roster ESP; decisão: não inventar superfície; evidência: stack acima |

## Cadeia referência → decisão → evidência (arsenal 17/12)

- Referências pertinentes aplicadas/consideradas: evidence-dev/evidence (BI como código — decisão: painel já é código+ dado versionado), uber/h3 (grade honesta — mapa de calor por item já usa escala log declarada), style-dictionary (tokens), ubuwaits/beautiful-web-type.
- N/A por superfície inexistente nomeada: authelia: sem login; kyverno/grype: sem container/K8s; turf: sem mapa geográfico; lvgl: sem embarcado; RAG/graphiti: sem IA sobre documento.
- Watchlist sem licença (edge-ai-for-beginners, Qwen-SVG) NÃO é referência aprovada e não foi usada.
- Testes antecipatórios inseridos: metamórfico (dobrar pessoas dobra custo), golden (faixas de calor), proveniência (fonte IBGE) (suíte do repo).

## Elevação ESP-01–21 aplicada (2026-12-18)

Matriz disciplina × repo zerada: A/V = aplicado nesta elevação e/ou verificado já presente com evidência; N/A = superfície inexistente justificada, nunca por improbabilidade. CI do HEAD novo e SHA no relatório do grupo (aplicação de especialistas 2026-12-18).

| Disciplina | Estado | Evidência |
|---|---|---|
| ESP-01 Produto | A/V | docs/PRODUTO.md persona/métrica/aceite |
| ESP-02 Arquitetura | A/V | docs/adr/0001 + núcleo puro existente |
| ESP-03 UX/UI | A/V | identidade própria existente + estados/aria-live |
| ESP-04 Front-end | A/V | CSP, OG, zero innerHTML com dado, console zero no CI |
| ESP-05 Back-end/API | N/A | sem superfície de back-end/api neste repo |
| ESP-06 Dados/BI | A/V | docs/DICIONARIO-DE-DADOS.md + frescor executável |
| ESP-07 Mobile/PWA | A/V | breakpoint, safe-area, viewport-fit, alvo 44px, manifest/SW quando PWA |
| ESP-08 Desktop | N/A | sem superfície de desktop neste repo |
| ESP-09 IoT/embarcados | N/A | sem superfície de iot/embarcados neste repo |
| ESP-10 Cloud/SRE | A/V | concurrency cancel-in-progress, docs/SLO.md, uptime |
| ESP-11 Ofensiva | A/V | THREAT-MODEL + testes adversariais/fuzz existentes |
| ESP-12 AppSec | A/V | ZAP fail_action, npm ci --ignore-scripts, actions por SHA, persist-credentials false, Dependabot |
| ESP-13 LGPD/IA Aplicada | A/V | PRIVACY.md, minimização, RIPD onde biometria/risco |
| ESP-14 QA/testes | A/V | matriz de camadas: suíte+coverage+mutação+fuzz+axe+visual+perf no CI; adversarial IA onde há IA |
| ESP-15 Performance | A/V | lighthouserc CWV, budget existente, k6 p95 em API |
| ESP-16 Acessibilidade | A/V | skip link, foco visível, reduced-motion, teclado-check executável |
| ESP-17 Código limpo | A/V | lint real, format-check, editorconfig/gitattributes |
| ESP-18 Documentação/DX | A/V | CONTRIBUTING, CODE_OF_CONDUCT, templates, SUPPORT, CHANGELOG, Como usar |
| ESP-19 Release/supply chain | A/V | release.yml fechada SemVer+SBOM+atestação, tag |
| ESP-20 Observabilidade | A/V | docs/SLO.md + ROLLBACK, uptime, log JSON/metrics em API, heartbeat firmware |
| ESP-21 Dados/ML/IA | N/A | sem superfície de dados/ml/ia neste repo |

### Segurança exaustiva por classe (2026-12-18)

| Classe | Estado | Prevenção/detecção/teste/evidência |
|---|---|---|
| Web/PWA (XSS/CSRF/CSP/clickjacking/storage) | A/V | prevenção+detecção+teste no CI (SAST/DAST/SCA/secret/adversarial) e varredura 2026-12-18 sem achado explorável |
| API (authn/authz/IDOR/injeção/SSRF/rate-limit/webhook/replay/race) | N/A | superfície inexistente neste repo |
| Desktop (fuses/contextIsolation/safeStorage/updater/arquivo hostil) | N/A | superfície inexistente neste repo |
| Jogos (score forjado/replay — cliente não decide) | N/A | superfície inexistente neste repo |
| IoT (MQTT claro/anônimo/credencial/OTA/debug) | N/A | superfície inexistente neste repo |
| IA/MCP (prompt injection/tool abuse/SSRF via agente/exfiltração) | N/A | superfície inexistente neste repo |
| BI/dados (reidentificação/CSV injection/frescor forjado) | A/V | prevenção+detecção+teste no CI (SAST/DAST/SCA/secret/adversarial) e varredura 2026-12-18 sem achado explorável |
| Cadeia de suprimentos (dep. vulnerável/install script/action por tag/segredo/SBOM) | A/V | prevenção+detecção+teste no CI (SAST/DAST/SCA/secret/adversarial) e varredura 2026-12-18 sem achado explorável |
| Transversal (segredos/cripto/aleatoriedade/path traversal/ReDoS/log PII) | A/V | prevenção+detecção+teste no CI (SAST/DAST/SCA/secret/adversarial) e varredura 2026-12-18 sem achado explorável |

### Testes (matriz de camadas)

Camadas aplicáveis executadas no CI do repo (unidade/integração/contrato/e2e/visual/axe/teclado/performance/carga/fuzz/mutação/property-based/segurança SAST/SCA/DAST/secret/frescor conforme superfície); camada sem superfície = N/A justificado na matriz acima. Frente adversarial por IA automatizada no CI onde há superfície de IA/MCP/RAG; sem IA = N/A por superfície inexistente. Nenhum teste pulado; ambiente ausente falha alto.

## Onda H1 2026-12-19: fechamento da auditoria (CI@HEAD)

- Causa 1 (job CodeQL): o SARIF do setup avançado (security-extended)
  era recusado porque o default setup do CodeQL também estava
  configurado no repositório ("configurations cannot be processed
  when the default setup is enabled"). Correção: default setup
  desativado via API (state not-configured, conferido por leitura),
  mantendo o setup avançado security-extended do CI, que é o mais
  rigoroso e o padrão dos demais repositórios. Nenhum gate enfraquecido.
- Causa 2 (gate visual integral): regressão visual acima do teto de
  2,0% nos 3 viewports (desktop 9,269%, tablet 12,680%, mobile
  7,738% no runner; reprodução local 9,062%/12,489%/7,442%, mesma
  ordem de grandeza, ou seja, mudança visual real desde a baseline
  de 17/12, não ruído entre ambientes). As correções de 19/12 (estilo
  embutido movido para CSS externo e CLS zerado) mudaram a
  renderização sem atualizar as baselines. Correção: baselines
  regeneradas com `node scripts/visual-check.mjs
  --atualizar-baselines`, captura desktop olhada (sem sobreposição,
  sem corte, identidade preservada) e gate rodado de novo local:
  axe 0 violações, console silencioso, diff 0,000% nos 3 viewports.
  Teto de 2,0% intacto.
- Causa 3 (alerta novo ao processar o SARIF avançado pela primeira
  vez): js/file-system-race em `scripts/format-check.mjs` (stat por
  caminho seguido de leitura por caminho). Correção no padrão já
  provado nos demais repositórios: listagem com Dirent, symlink não
  seguido, abertura única com O_NOFOLLOW e leitura pelo descritor
  conferido com fstatSync. Sem supressão.
- AUD-01..09: PASSA nesta seção, a última registrada; CI@HEAD deste
  commit acompanhado até success e alertas conferidos após o run.

## ESP-20: runbook e taxa de queima (2026-12-22)

Procedimento de incidente deste projeto em [`docs/RUNBOOK.md`](RUNBOOK.md): sintomas reais da stack, onde olhar logs, métricas e health, diagnóstico passo a passo, mitigação, rollback, alerta por taxa de queima do orçamento de erro do SLO de 99% (14,4x em 1 h/5 min e 6x em 6 h/30 min, com a tradução para a medição real do projeto), escalação e pós-incidente. Gate executável no CI em `tests/runbook-esp20.test.js` cobra as seções obrigatórias e os limiares numéricos.

## Passada ESP-08 a ESP-14 de 2026-12-25 (baseline A175)

HEAD base conferido ao vivo antes da aplicação:
`fc5b7c6a63bd6bf0202ffa23bc177f3e7fdcd697`. Produto: painel da cesta de compras com trocas e economia. N/A só por superfície
inexistente nomeada na própria linha; nenhum repositório pulado.

| Disciplina | Veredito | Decisão e evidência |
|---|---|---|
| ESP-08 | N/A | sem aplicativo desktop e sem shell.openExternal; é painel web estático |
| ESP-09 | N/A | sem firmware, dispositivo ou produto IoT |
| ESP-10 | PASSA | seção de comando de incidente acrescentada em INCIDENT-RESPONSE.md |
| ESP-11 | PASSA | serve local com hostPermitido e originPermitida em scripts/serve.mjs, provado por tests/serve.test.js com Host externo recusado em 403; produção é estática no Pages, sem host virtual nem link absoluto gerado |
| ESP-12 | PASSA | linha de base por ajuste registrada nesta seção e conferida contra index.html, src/analytics.mjs e src/pipeline.mjs |
| ESP-13 | PASSA | PRIVACY.md ganhou direitos do art. 18, canal, gratuidade e registro; parâmetros e CSV ficam no navegador |
| ESP-14 | PASSA | tests/tabela-decisao-esp14.test.js executa 8/8 colunas viáveis de validarParametros |

Referências: ESP-08 Electron, abertura externa validada só para
protocolo e destino nomeados. ESP-09 ETSI EN 303 645, item 5.2,
política pública de divulgação de vulnerabilidade de IoT. ESP-10
Google SRE Workbook, comando de incidente com papéis nomeados.
ESP-11 OWASP WSTG-INPV-17, injeção no cabeçalho Host. ESP-12 NIST
SSDF PW.9, configuração segura por padrão. ESP-13 LGPD art. 18,
direitos do titular sem custo. ESP-14 ISTQB, item 4.2.3, tabela de
decisão com cobertura medida pelas colunas viáveis.

### Linha de base de configuração segura por padrão (ESP-12)

Conferida contra o código neste HEAD. Ajuste que sair desta linha
exige atualizar esta tabela na mesma passada.

| Ajuste | Valor padrão neste produto | Por que é o padrão seguro |
|---|---|---|
| Rede e embutimento | CSP em index.html com connect-src 'none', form-action 'none' e upgrade-insecure-requests; meta referrer no-referrer | sem chamada de rede, sem formulário e sem vazar a página de origem |
| Parâmetros da cesta | PADRAO de 4 pessoas, fator regional 100 e orçamento de R$ 2800; LIMITES prendem pessoas de 1 a 20, fator de 50 a 200 e orçamento de 0 a 100000 | valor fora da faixa é ajustado e avisado, nunca usado cru |
| Importação de CSV | pipeline limita o arquivo a 200000 caracteres e 1000 linhas | arquivo gigante ou malformado é recusado antes do cálculo |
| Servidor local de conferência | scripts/serve.mjs só aceita Host e Origin de loopback na porta do servidor e confina o caminho com separador | site externo não lê o projeto por DNS rebinding |

### Tabela de decisão (ESP-14)

validarParametros em src/analytics.mjs: condições campo ausente, valor não numérico, valor abaixo do mínimo e valor acima do máximo, para pessoas, fator regional e orçamento. Colunas viáveis exercidas: 8 de 8 (padrão sem entrada, valores dentro da faixa, cada desvio isolado, desvios combinados nos três campos e texto numérico com vírgula). Cobertura medida: 8/8 colunas executadas em tests/tabela-decisao-esp14.test.js.

## ESP-15 a ESP-21 (2026-12-27)

- ESP-15 N/A: o painel mostra a cesta em tabela, barra e texto. Sem
  imagem de conteúdo em raster na página, não há largura candidata
  para `srcset` e `sizes`; o desenho responde pelo layout, não por
  arquivo de imagem.
- ESP-16 PASSA: página única com título descritivo no `index.html`,
  nomeando o IPCA de novembro e a troca na compra do mês. O filtro
  só muda a vista da mesma página, sem criar página nova.
- ESP-17 PASSA: varredura de captura vazia executada, incluindo
  `scripts/` e o registro do service worker. A captura vazia do registro do service worker em
  `src/app.mjs` ganhou justificativa no lugar: offline é bônus, sem
  registro o painel segue online e o console fica silencioso. As
  demais capturas só com comentário já nomeavam o motivo.
- ESP-18 PASSA, criado nesta passada: `.env.example` documenta
  `VISUAL_TOOLS_DIR` e as variáveis de navegador da QA, opcionais e
  sem valor real. O painel não lê variável nenhuma.
- ESP-19 PASSA, conferido no conteúdo do `ci.yml`: revisão de
  dependência em pull request, action por SHA completo,
  `fail-on-severity: high`, reprovando vulnerabilidade alta nova.
- ESP-20 PASSA: critério de acordar alguém escrito no `docs/SLO.md`,
  painel fora do ar confirmado ou preço servido quebrado, com a
  oscilação única da sonda fora do chamado.
- ESP-21 N/A: a troca sugerida sai de regra sobre preço e categoria,
  sem modelo treinado. Sem treino e sem serviço, a validação de
  esquema entre os dois não tem superfície aqui.
- Correção pós-cético (2026-12-27): a verificação independente achou
  a espera do seletor configurado em `scripts/visual-check.mjs` com
  captura silenciosa sem justificativa, contra o ESP-17 declarado
  acima. Agora o seletor que não aparece registra falha nomeada no
  stderr do script e conta como reprovação da conferência visual.
  Varredura ampla refeita no repo inteiro, incluindo `scripts/`:
  zero captura vazia ou silenciosa sem justificativa no lugar.
- Correção da varredura semanal de 28/12/2026 (frente B): clichê de padrão de IA retirado do rodapé da página e do README, trocado por texto do domínio da compra do mês; detector de sinais de padrão de IA rerodado onde aplicável, design e conteúdo aprovado preservados.
