# SLO e recuperação: Cesta que Troca

- **Objetivo:** demonstração/serviço disponível e íntegro; orçamento
  de erro mensal de 1% das verificações de uptime (quando há uptime).
- **Detecção:** workflow de uptime/console do CI; falha abre alerta e
  só fecha com recuperação verificada, nunca por silêncio.
- **Recuperação:** rollback pela release anterior (docs/ROLLBACK.md);
  dado local do usuário não é tocado pela recuperação.
- **Revisão:** SLO e orçamento revistos a cada rotação de especialistas.

## Quando chamar uma pessoa (ESP-20, 2026-12-27)

O critério de acordar alguém aqui é estreito: painel do IPCA fora do
ar confirmado pela sonda em duas passadas, ou dado de preço servido
com cara de quebrado, por exemplo a cesta inteira zerada. Nos dois
casos há urgência real, porque quem compara a compra do mês decide
com número errado ou nem decide; há ação clara, restaurar a release
anterior e republicar o dado conferido; e o estrago aparece na tela
de quem usa. Oscilação única da sonda não chama pessoa nenhuma.
