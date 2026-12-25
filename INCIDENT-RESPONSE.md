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

Referência: Google SRE Workbook, capítulo de gestão de incidentes.
Vale para o incidente típico deste produto: preço, variação ou substituto errado no painel, CSV importado que gera total enganoso, ou site adulterado.

| Papel | Quem assume | Responsabilidade neste produto |
|---|---|---|
| Comandante do incidente | Manoel Victor Duarte, mantenedor | Abre o incidente, classifica a gravidade, decide conter, corrigir ou tirar do ar e declara o encerramento |
| Operações | Manoel Victor Duarte, em turno separado do comando | Executa a contenção e a correção, roda os testes e confere o resultado ao vivo |
| Comunicação | Manoel Victor Duarte, em turno separado da operação | Avisa quem usa pelo canal do SECURITY.md e pelo registro público do repositório, dizendo o que houve, o que já foi feito e o que a pessoa deve fazer |

Como é uma pessoa só, os três papéis nunca são exercidos ao mesmo
tempo: primeiro o comando decide e registra, depois a operação
executa, depois a comunicação avisa. Se outra pessoa entrar no
projeto, cada papel passa a ter nome próprio nesta tabela antes de
qualquer incidente.

Documento vivo do estado: enquanto o incidente estiver aberto, o
comandante mantém uma única nota datada no repositório, com hora de
abertura, fato confirmado na fonte, gravidade, decisão tomada,
próxima ação e hora da próxima atualização. Alerta de ferramenta não
abre incidente sozinho: o fato é confirmado na fonte antes de
qualquer comunicação. O encerramento exige correção publicada,
conferência ao vivo e registro de causa e prevenção nova, se houver.
