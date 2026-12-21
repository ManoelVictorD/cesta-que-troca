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

## Árvore de oportunidade e solução (OST)

Método de Teresa Torres (Product Talk), registrado em 2026-12-21 na
passada ESP-01. A North Star já declarada neste documento é a tarefa
principal concluir sem erro e sem vazamento; aqui ela se mede, como
definição registrada e sem telemetria, por listas de compras exportadas
com trocas aplicadas em sessões de teste e pela suíte verde no CI. O
painel não coleta dado de quem visita, e preço importado é lido só no
navegador.

Resultado mensurável buscado: a família, e o pequeno varejo ou
restaurante, enxerga item a item o que trocar na compra do mês
mantendo a refeição, com a conta da economia aberta e sem confundir
número oficial do IBGE com estimativa de prateleira.

Oportunidades do cliente, derivadas da dor documentada no README:

1. O IPCA vira notícia agregada, mas ninguém mostra, item a item, o que
   trocar sem perder a refeição.
2. Preço de prateleira varia por cidade e mercado, então economia
   calculada com preço alheio não convence nem se aplica.
3. Para o restaurante, a troca certa é margem sem subir o preço do
   prato, mas falta a conta de equivalência entre item e substituto.

Soluções comparadas para a oportunidade principal (a primeira):

| Solução | Como atacaria | Decisão e motivo |
|---|---|---|
| Painel com cesta editável, mapa de calor e simulador de troca com conta aberta (adotada) | 20 itens com variação oficial quando existe, preço editável ou importado por CSV local e substituto com fator de equivalência declarado | Adotada: junta dado oficial, preço da pessoa e conta verificável, em site estático sem coleta |
| Artigo com lista de substituições do mês | Texto editorial com trocas recomendadas | Descartada: envelhece com o próximo IPCA e não usa o preço que a pessoa realmente paga |
| Comparador de preços entre mercados | Coletar preço de prateleira de várias lojas | Descartada: exige coleta contínua e fonte que o projeto não tem; preço aqui é estimativa editável rotulada, nunca disfarçada de oficial |

Teste de suposição antes da próxima evolução: a suposição mais arriscada
é que a pessoa edita preço ou importa o CSV da própria nota, em vez de
aceitar a estimativa de partida como verdade. Antes de adicionar item
ou substituto novo, observar sessões com a cesta e registrar quantos
preços são ajustados antes da exportação. Limiar declarado como
hipótese, antes do teste: pelo menos 6 de 10 participantes ajustam ao
menos um preço ou importam o CSV e dizem, com as próprias palavras, que
a economia é estimativa. Abaixo disso, reforça-se o rótulo de estimativa
antes de ampliar a cesta.

## Classificação de Kano das funcionalidades

Método de Kano e outros (1984), baseline A158. Origem: hipótese
registrada com evidência do README e do painel real, sem amostra de
famílias ou restaurantes; coeficientes só com amostra futura. Regra de
decisão: obrigatória incompleta reprova o lançamento; indiferente e
reversa não entram sem justificativa registrada.

| Funcionalidade | Classe | Justificativa |
|---|---|---|
| Separar oficial de estimativa em toda a interface, com fonte e data do IBGE | Obrigatória | Estimativa apresentada como oficial destruiria a confiança do painel |
| Conta da troca aberta, com fator de equivalência e preço de equilíbrio do substituto | Obrigatória | Economia sem conta visível é promessa, e o produto promete conta, não promessa |
| Preço e quantidade editáveis e importação de CSV lida só no navegador | Desempenho | Quanto mais o preço é o da pessoa, mais a economia estimada se aproxima da real |
| Mapa de calor com tamanho pelo peso no gasto e cor pela alta do mês | Desempenho | Mostra onde a troca rende mais antes de abrir o simulador |
| Ranking das trocas que mais economizam | Atrativa | Quem chegou sem hipótese sai com ordem de ataque |
| Lista exportável em CSV, texto e JSON, com trocas marcadas aplicadas | Atrativa | A decisão sai do painel e entra na compra de verdade |
| Venda dos itens dentro do painel, com comissão por mercado | Reversa | Incentivo de comissão contaminaria a recomendação de troca; fora |
| Receitas completas com modo de preparo | Indiferente | Não muda a conta da troca; fora sem evidência de demanda |
