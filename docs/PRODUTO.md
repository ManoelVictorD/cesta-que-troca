# Produto — Cesta que Troca

Painel BI da cesta de compras com o IPCA de novembro/2026 (IBGE, 11/12/2026): alimentação +1,70%, domicílio +2,01%, tomate +43,36% no mês e +172,04% em 12 meses, carnes +3,54%, cebola +18,40%. Mapa de calor por item, simulador de troca com a conta aberta e lista de compras exportável. Oficial com fonte e data; preço de prateleira é estimativa editável rotulada. Site estático, zero dependência de runtime.

## Persona
Quem sente a dor que este projeto resolve, no contexto de uso real
descrito no README. Sem persona inventada além do uso documentado.

## Métrica de sucesso
A tarefa principal conclui sem erro e sem vazamento: suíte verde,
console limpo, demonstração abrindo e fluxo principal executável de
ponta a ponta por um usuário novo seguindo o "Como usar".

## Critérios de aceite
- Fluxo principal funciona como documentado, com estados de erro claros.
- Nenhum dado sai do dispositivo/serviço sem necessidade declarada
  (ver PRIVACY.md quando aplicável).
- Acessível por teclado, com foco visível e movimento reduzido.
- Regressão coberta por teste automatizado no CI.
