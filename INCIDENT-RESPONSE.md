# Resposta a Incidentes — Cesta que Troca

Site estático sem dado de usuário: incidente aqui é **integridade** (site alterado/dado errado no ar), **disponibilidade** (Pages fora) ou **cadeia de suprimentos** (action/pacote/segredo comprometido).

## Detecção

- Uptime horário (workflow `uptime`) — Pages fora de 200 abre issue de alerta (uma por vez).
- Secret scanning + push protection, Gitleaks/TruffleHog no CI e semanal, Dependabot alerts, ZAP DAST semanal/push, canary-trava a cada push.
- Reporte externo via Private Vulnerability Reporting ou `security.txt`.

## Triagem (primeira hora)

1. Confirmar o fato na fonte: site ao vivo, HEAD do repo, run do CI — nunca só pelo alerta.
2. Classificar: conteúdo alterado? dado oficial errado? segredo exposto? dependência comprometida? só indisponibilidade?
3. Se houver segredo exposto: **revogar/rotacionar primeiro**, limpar depois — histórico reescrito não desfaz vazamento.

## Contenção e correção

- **Conteúdo/dado errado:** corrigir em commit novo (nunca apagar histórico sem decisão registrada), republicar via Pages, conferir ao vivo (conteúdo + console silencioso) e registrar a correção no CHANGELOG.
- **Dependência/action comprometida:** pinar versão limpa conhecida ou remover, rodar CI completo, revisar `actions.lock` e SBOM; se o comprometimento tocou o site publicado, tratar como conteúdo alterado.
- **Conta/CI:** revisar permissões, CODEOWNERS, branch protection e runs recentes; rotacionar credenciais do mantenedor fora do repo.
- **Indisponibilidade do Pages:** confirmar status do GitHub, aguardar/redeploy via `workflow_dispatch` do deploy; fechar a issue de uptime só com 200 confirmado.

## Pós-incidente

Registrar linha do tempo, causa raiz e controle novo (baseline/checklist/CI) na mesma passada — gap encontrado vira item rastreado até zerar, sem exceção silenciosa. Evidência amarrada ao SHA corrigido: CI verde no HEAD novo + site conferido ao vivo.

## Comando de incidente (ESP-10, 2026-12-25)

O risco central aqui é a troca sugerida sair errada: variação do
IPCA trocada entre itens, substituto que não mantém a refeição ou
lista de compras exportada com total que não fecha. Quem usa o
painel para a compra do mês decide com esse número, então erro de
dado é o incidente, não a lentidão da página.

Detecção prática: o workflow `uptime` abre issue se o Pages sair
do ar, o ZAP e o secret scan apontam adulteração, e relato externo
chega por Private Vulnerability Reporting ou pelo `security.txt`.
Declara-se incidente quando a conferência item a item contra a
tabela do IBGE mostrar qualquer variação divergente no ar, ou
quando o simulador recomendar troca que aumente o custo em vez de
reduzir. Um item divergente já basta, sem esperar acúmulo.

Responsabilidades nomeadas, em turnos separados de Manoel Victor
Duarte:

1. Comandante do incidente: classifica se é dado, disponibilidade
   ou cadeia de suprimentos e escolhe entre corrigir no ar ou
   retirar a página.
2. Operações: corrige `data/` e `src/pipeline.mjs`, roda os testes
   de `tests/serve.test.js` e do simulador e republica no Pages.
3. Comunicação: avisa no repositório qual item estava errado e
   orienta quem exportou lista naquele período a gerar de novo.

Como o CSV e os parâmetros ficam no navegador, não há base de
usuários para vazar nem para restaurar. A reversão é voltar o
commit do dado ao último estado conferido e republicar; o service
worker `sw.js` entrega a versão nova na visita seguinte.

A nota viva do incidente mora na issue aberta pelo alerta ou pelo
relato, atualizada a cada decisão com hora e fato confirmado.
Fecha com site ao vivo conferido item a item e CI verde no HEAD
que corrigiu.
