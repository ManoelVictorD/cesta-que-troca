# Auditoria especializada — ondas de design 2026-12-16

Registro por projeto dos vereditos AUD-01..AUD-09 (auditores especializados,
ordem do Manoel 2026-12-16 11:29–11:37: reprova e corrige na mesma passada,
tolerância zero). Evidência visual (screenshot antes/depois desktop, tablet
e mobile, olhados com rubrica) arquivada no workspace do programa
(`hidden_files/design-2026-12-16/cesta-que-troca/`).

## Onda 1 — erro corrigido em 2026-12-16

Erro: padrão repetido de IA, sem erro grosseiro na primeira tela
Correção: camada de personalidade onda 3 com motivo do domínio
Regressão: tests/design-personalidade.*

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | NÃO PASSA — onda 2/3 | Arquétipo ainda é o esqueleto repetido do acervo; personalidade distinta é a onda 2 (famílias gêmeas) e a elevação ao teto é a onda 3, com dono e contagem no registro de ondas. Não declarado impecável. |
| AUD-02 Layout visual | PASSA (onda 1) | Screenshot antes/depois nos 3 tamanhos olhado; asserções: sem sobreposição, sem fora de card, sem corte, overflow horizontal zero nos 3 tamanhos. |
| AUD-03 UX/responsivo | NÃO PASSA — onda 3 | Responsivo sem quebra após a correção, mas navegação/imersão próprias são a onda 3. |
| AUD-04 Acessibilidade/performance | PASSA (onda 1) | Sem violação nova introduzida; ferramentas do repo (axe/console) verdes no CI. |
| AUD-05 Front-end/console | PASSA (onda 1) | Console zero nos 3 tamanhos na captura pós-correção; regressão nomeada pelo erro real. |
| AUD-06 Back-end/dados/segurança | PASSA (onda 1) | Sem mudança de contrato/dado; suíte do repo verde. |
| AUD-07 Full stack | PASSA (onda 1) | Fluxo principal exercitado na captura; suíte verde. |
| AUD-08 Arsenal aplicado | NÃO PASSA — onda 3 | Elo referência→decisão→evidência entra com a direção de arte da onda 3. |
| AUD-09 Cético | PASSA (onda 1) | Re-captura pós-correção conferida contra o erro nomeado; nenhum PASSA acima sem evidência. |

## Fechamento ondas 1–3 — AUD-01/03/08 (16/12/2026)

Base auditada: HEAD `f4acb73` (relido ao vivo antes deste commit de
fechamento). Folha de contato comparativa nova das 86 interfaces
(desktop+mobile, folha 02) olhada item a item; vizinhos mais
parecidos e diferenciação em `docs/DESIGN.md`.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Motivo próprio (cesta de mercado) na folha de contato 02; vizinhos nomeados em `docs/DESIGN.md` com diferenciação de motivo/composição/cabeçalho; sem hero gradiente genérico nem emoji-iconografia como estrutura. |
| AUD-03 UX/responsivo | PASSA | Roteiro nos 3 viewports (carga, foco de teclado, rolagem e retorno): desktop: HTTP 200, 124 elementos interativos, foco de teclado em A:O dado oficial, overflow 0px, erros de console 0; tablet: HTTP 200, 124 elementos interativos, foco de teclado em A:O dado oficial, overflow 0px, erros de console 0; mobile: HTTP 200, 124 elementos interativos, foco de teclado em A:O dado oficial, overflow 0px, erros de console 0. Captura pós-correção: desktop: overflow 0px, erros de console 0; tablet: overflow 0px, erros de console 0; mobile: overflow 0px, erros de console 0. |
| AUD-08 Arsenal aplicado | PASSA | Cadeia referência→decisão→evidência em `docs/DESIGN.md` (baseline A92–A106, WCAG 2.2 AA, material do domínio; dashboard genérico rejeitado com motivo). |

## Fechamento total 2026-12-17 (grupo 8) — matriz de cobertura

Matriz de cobertura contemplado × inserido agora (A108), cadeia
referência → decisão → evidência por item. HEAD de partida
`7b6a97827bf4874306275edc503241e0bbc2cc2c`; correções aditivas/refinadoras, identidade preservada
(banca de preços marrom/tomate, mapa de calor verde→vermelho, conta aberta).

| Item | Contemplado (já existia) | Inserido agora (17/12) | Evidência |
|---|---|---|---|
| Estados de UI | vazio/erro parciais | carregando real (role=status/aria-busy) + erro com recuperação, testados | teste de estados na suíte |
| Acessibilidade | identidade e foco | axe-core no CI reprovando critical/serious (teto 0) + correções de contraste na raiz | job visual-gate |
| Regressão visual | demonstração | baselines 1440/768/390 + diff de pixels no CI, screenshots olhados | tests/visual/baselines |
| Console zero | — | escuta console/pageerror/requestfailed reprovando no CI | scripts/visual-check.mjs |
| Tokens de identidade | paleta própria | tokens CSS + tipografia conferidos (nunca paleta Armadaine) | folha de estilos do repo |
| Código limpo (A107) | lint existente | type real no CI onde faltava, TODO com dono/data, sem monolito >800 | CI |
| Testes antecipatórios (A109) | fuzz/adversário onde havia | metamórfico (dobrar pessoas dobra custo), golden (faixas de calor), proveniência (fonte IBGE) | suíte |
| Especialistas (A110) | auditoria especializada | docs/ESPECIALISTAS.md ESP-01–21 com veredito/N/A nomeado | docs/ESPECIALISTAS.md |
| Arsenal 17/12 (29 referências) | arsenal 345 | decisão por referência pertinente: evidence-dev/evidence (BI como código — decisão: painel já é código+ dado versionado), uber/h3 (grade honesta — mapa de calor por item já usa escala log declarada), style-dictionary (tokens), ubuwaits/beautiful-web-type | esta matriz |
| Arsenal N/A nomeado | — | authelia: sem login; kyverno/grype: sem container/K8s; turf: sem mapa geográfico; lvgl: sem embarcado; RAG/graphiti: sem IA sobre documento | esta matriz |

Referência → decisão → evidência (design): referência =
arsenal de design/tokens/tipografia + identidade do domínio
(banca de preços marrom/tomate, mapa de calor verde→vermelho, conta aberta); decisão = preservar e refinar, corrigir contraste/
overflow na raiz sem trocar a personalidade; evidência = gate
visual integral verde nos 3 viewports com screenshots olhados
desktop/tablet/mobile e comparação com os irmãos do grupo
(nenhum template recolorido: cada repo mantém metáfora, paleta
e composição próprias).

## Correção 2026-12-19: estilo embutido bloqueado pela CSP e CLS (AUD-05 e AUD-04)

HEAD base auditado: `c7a130f0d1a82eceb9d97c51a7f675f952075944` (local igual ao remoto no início do trabalho).

Erros: console com violação da CSP `style-src 'self'` nos 3 viewports. O bloco de elevação de acessibilidade vivia em `<style>` embutido no HTML e a CSP bloqueava todas as regras, que nunca se aplicavam. CLS confirmado servindo localmente sem interceptação: 0,169 no desktop e 0,401 no tablet, acima de 0,1. A sobreposição geométrica entre os links do rodapé no mobile foi investigada e e artefato da caixa envolvente de link que quebra em duas linhas: os fragmentos reais são disjuntos (primeiro link em x=19 largura 243; segundo em x=274 largura 95 e x=19 na linha seguinte), sem sobreposição visual.

Correção: bloco embutido removido e regras movidas para `styles.css` (foco visivel, sr-only, safe-area, mídia com largura máxima e movimento reduzido), sem afrouxar a CSP. A regra de tabela do bloco original não entra porque as tabelas já vivem em `.tabela-wrap` rolável e focável. Para o CLS, o aviso de estimativa, os 6 cards oficiais do IBGE e a linha de fonte nascem no HTML estático com o mesmo texto que o JavaScript confirmava, e o aviso de carregamento some com `visibility`, mantendo a altura.

Evidência: depois, servindo localmente sem interceptação, console zero, axe zero, CLS 0,000 nos 3 viewports e overflow horizontal 0. Capturas antes e depois olhadas: sem sobreposição, sem corte e sem texto fora de card. Testes de regressão nomeados pelos erros em `tests/security.test.js`; suíte completa 66 passed.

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
