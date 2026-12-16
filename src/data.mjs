// data.mjs — Cesta que Troca: contexto oficial (IPCA nov/2026, IBGE,
// divulgado em 11/12/2026) + cesta de itens com origem declarada.
//
// OFICIAL (IBGE, 11/12/2026): alimentação +1,70% no mês, alimentação
// no domicílio +2,01%, tomate +43,36% no mês e +172,04% em 12 meses,
// carnes +3,54%, cebola +18,40%. Só esses são marcados "oficial".
// ESTIMATIVA EDITÁVEL: preços de prateleira, quantidades, variações
// dos demais itens e preços dos substitutos — partida ilustrativa
// para a conta aparecer; o usuário troca pelos preços dele.

export const FONTE_IBGE = {
  nome: "IBGE — IPCA de novembro de 2026 (divulgação oficial)",
  publicadoEm: "11/12/2026",
  verificadoEm: "16/12/2026",
  url: "https://www.ibge.gov.br/estatisticas/economicas/precos-e-custos/9256-indice-nacional-de-precos-ao-consumidor-amplo.html",
};

export const CONTEXTO_REAL = [
  { id: "alimentacao-mes", rotulo: "Alimentação e bebidas no IPCA de novembro de 2026", exibicao: "+1,70%", periodo: "variação no mês (nov/2026)", fonte: FONTE_IBGE },
  { id: "domicilio-mes", rotulo: "Alimentação no domicílio — a comida feita em casa", exibicao: "+2,01%", periodo: "variação no mês (nov/2026)", fonte: FONTE_IBGE },
  { id: "tomate-mes", rotulo: "Tomate: a maior alta do mês na cesta", exibicao: "+43,36%", periodo: "variação no mês (nov/2026)", fonte: FONTE_IBGE },
  { id: "tomate-ano", rotulo: "Tomate acumulado em 12 meses — quase triplicou", exibicao: "+172,04%", periodo: "variação em 12 meses até nov/2026", fonte: FONTE_IBGE },
  { id: "carnes-mes", rotulo: "Carnes: alta no mês que pesa no total da cesta", exibicao: "+3,54%", periodo: "variação no mês (nov/2026)", fonte: FONTE_IBGE },
  { id: "cebola-mes", rotulo: "Cebola: a outra alta forte do tempero básico", exibicao: "+18,40%", periodo: "variação no mês (nov/2026)", fonte: FONTE_IBGE },
];

// Cesta mensal de referência para 1 pessoa. variacao em %.
// origem "oficial" só onde o IBGE divulgou o item em 11/12/2026.
// substituto.fator = unidades do substituto por 1 unidade do item.
export const CESTA = [
  { id: "tomate", nome: "Tomate", grupo: "Hortifruti", unidade: "kg", preco: 14.9, qtdMes: 3, variacaoMes: 43.36, variacao12m: 172.04, origem: "oficial", substituto: { nome: "Extrato de tomate (lata 340 g)", unidade: "lata", preco: 4.6, fator: 0.7, nota: "No molho e no refogado rende igual; na salada, troque por cenoura ralada." } },
  { id: "cebola", nome: "Cebola", grupo: "Hortifruti", unidade: "kg", preco: 9.8, qtdMes: 2, variacaoMes: 18.4, variacao12m: null, origem: "oficial", substituto: { nome: "Alho + cebolinha (maço)", unidade: "maço", preco: 3.9, fator: 0.8, nota: "Base de tempero equivalente para refogado; reduza a cebola à metade em vez de cortar tudo." } },
  { id: "carnes", nome: "Carnes bovinas (acém/patinho)", grupo: "Proteínas", unidade: "kg", preco: 42.9, qtdMes: 4, variacaoMes: 3.54, variacao12m: null, origem: "oficial", substituto: { nome: "Frango inteiro / coxa e sobrecoxa", unidade: "kg", preco: 13.9, fator: 1.15, nota: "Mesma refeição, outra proteína: trocar metade dos kg do mês já corta a conta sem sumir a carne." } },
  { id: "arroz", nome: "Arroz branco tipo 1", grupo: "Mercearia", unidade: "kg", preco: 6.4, qtdMes: 5, variacaoMes: 0.8, variacao12m: 6.2, origem: "estimativa", substituto: { nome: "Arroz parboilizado (marca do mercado)", unidade: "kg", preco: 5.6, fator: 1, nota: "Mesmo rendimento na panela; compare o preço por kg, não o da embalagem." } },
  { id: "feijao", nome: "Feijão carioca", grupo: "Mercearia", unidade: "kg", preco: 8.9, qtdMes: 3, variacaoMes: 1.2, variacao12m: 9.5, origem: "estimativa", substituto: { nome: "Feijão preto / fradinho", unidade: "kg", preco: 7.4, fator: 1, nota: "Alterne o tipo conforme a promoção da semana; o caldo muda, a proteína fica." } },
  { id: "cafe", nome: "Café torrado e moído", grupo: "Mercearia", unidade: "500 g", preco: 32.9, qtdMes: 2, variacaoMes: 2.4, variacao12m: 28, origem: "estimativa", substituto: { nome: "Café em grão / blend da casa", unidade: "500 g", preco: 24.9, fator: 0.9, nota: "Moer na hora rende mais por xícara; reduza 10% da dose sem perder o gosto." } },
  { id: "oleo", nome: "Óleo de soja", grupo: "Mercearia", unidade: "900 ml", preco: 7.9, qtdMes: 2, variacaoMes: 0.5, variacao12m: 4.1, origem: "estimativa", substituto: { nome: "Óleo composto (uso moderado)", unidade: "900 ml", preco: 6.8, fator: 0.85, nota: "Quem frita menos gasta menos: refogado com um fio de óleo e água corta o consumo." } },
  { id: "acucar", nome: "Açúcar refinado", grupo: "Mercearia", unidade: "kg", preco: 4.8, qtdMes: 2, variacaoMes: -0.3, variacao12m: 2, origem: "estimativa", substituto: { nome: "Açúcar cristal", unidade: "kg", preco: 4.1, fator: 1, nota: "No café e no bolo, a troca não aparece; só muda em calda fina." } },
  { id: "macarrao", nome: "Macarrão espaguete", grupo: "Mercearia", unidade: "500 g", preco: 5.9, qtdMes: 4, variacaoMes: 0.6, variacao12m: 5.4, origem: "estimativa", substituto: { nome: "Macarrão parafuso/penne em oferta", unidade: "500 g", preco: 4.7, fator: 1, nota: "Formato em promoção da semana; molho de extrato fecha a troca do tomate." } },
  { id: "farinha", nome: "Farinha de trigo", grupo: "Mercearia", unidade: "kg", preco: 5.4, qtdMes: 2, variacaoMes: 0.4, variacao12m: 3.8, origem: "estimativa", substituto: { nome: "Farinha de mandioca / fubá", unidade: "kg", preco: 4.6, fator: 0.9, nota: "Farofa e polenta entram no lugar de parte das massas do mês." } },
  { id: "leite", nome: "Leite integral UHT", grupo: "Laticínios e ovos", unidade: "litro", preco: 5.8, qtdMes: 12, variacaoMes: 1.1, variacao12m: 8.7, origem: "estimativa", substituto: { nome: "Leite em pó (equiv. 1 litro)", unidade: "litro equiv.", preco: 4.9, fator: 1, nota: "Para cozinhar e no café, o pó diluído cumpre; confira o custo por litro pronto." } },
  { id: "ovos", nome: "Ovos brancos", grupo: "Laticínios e ovos", unidade: "dúzia", preco: 11.9, qtdMes: 4, variacaoMes: 1.6, variacao12m: 12.3, origem: "estimativa", substituto: { nome: "Bandeja de 30 ovos (por dúzia equiv.)", unidade: "dúzia equiv.", preco: 9.8, fator: 1, nota: "Bandeja grande sai mais barata por dúzia; a validade manda no tamanho da compra." } },
  { id: "queijo", nome: "Queijo muçarela fatiado", grupo: "Laticínios e ovos", unidade: "kg", preco: 49.9, qtdMes: 1, variacaoMes: 1.9, variacao12m: 10.6, origem: "estimativa", substituto: { nome: "Queijo minas padrão / ricota temperada", unidade: "kg", preco: 34.9, fator: 0.9, nota: "No sanduíche e na tapioca, fatia mais fina do minas resolve." } },
  { id: "manteiga", nome: "Manteiga com sal", grupo: "Laticínios e ovos", unidade: "200 g", preco: 13.9, qtdMes: 2, variacaoMes: 2.1, variacao12m: 14.2, origem: "estimativa", substituto: { nome: "Margarina culinária / requeijão", unidade: "200 g", preco: 7.9, fator: 1, nota: "Reserve a manteiga para onde o gosto aparece; no dia a dia, troque." } },
  { id: "frango", nome: "Peito de frango", grupo: "Proteínas", unidade: "kg", preco: 21.9, qtdMes: 3, variacaoMes: 1.4, variacao12m: 7.9, origem: "estimativa", substituto: { nome: "Coxa e sobrecoxa com osso", unidade: "kg", preco: 12.9, fator: 1.25, nota: "Mais sabor por real; o fator maior compensa osso e pele na conta." } },
  { id: "sardinha", nome: "Sardinha em lata", grupo: "Proteínas", unidade: "lata", preco: 6.9, qtdMes: 4, variacaoMes: 0.9, variacao12m: 6.8, origem: "estimativa", substituto: { nome: "Atum ralado em oferta", unidade: "lata", preco: 5.9, fator: 1, nota: "Proteína de prateleira para a semana do aperto; compare por grama drenada." } },
  { id: "batata", nome: "Batata inglesa", grupo: "Hortifruti", unidade: "kg", preco: 7.6, qtdMes: 4, variacaoMes: 4.8, variacao12m: 21.5, origem: "estimativa", substituto: { nome: "Batata-doce / mandioca", unidade: "kg", preco: 5.2, fator: 1, nota: "Assada ou no purê, a troca mantém o prato e corta o item em alta." } },
  { id: "cenoura", nome: "Cenoura", grupo: "Hortifruti", unidade: "kg", preco: 6.8, qtdMes: 2, variacaoMes: 2.2, variacao12m: 11.4, origem: "estimativa", substituto: { nome: "Abóbora cabotiá", unidade: "kg", preco: 4.9, fator: 1.1, nota: "Cor e doçura parecidas no refogado e na sopa, preço menor por kg." } },
  { id: "banana", nome: "Banana prata", grupo: "Hortifruti", unidade: "kg", preco: 6.9, qtdMes: 4, variacaoMes: 1.8, variacao12m: 9.9, origem: "estimativa", substituto: { nome: "Banana nanica / fruta da estação", unidade: "kg", preco: 5.4, fator: 1, nota: "Fruta da estação é a troca clássica: mesma função, preço do momento." } },
  { id: "pao", nome: "Pão francês", grupo: "Padaria", unidade: "kg", preco: 16.9, qtdMes: 3, variacaoMes: 0.7, variacao12m: 5.9, origem: "estimativa", substituto: { nome: "Pão de forma / goma de tapioca", unidade: "kg equiv.", preco: 11.9, fator: 0.9, nota: "Congelar o pão do dia em oferta corta desperdício e idas à padaria." } },
];

export const ROTULO_ESTIMATIVA =
  "Preços, quantidades e variações marcados como ESTIMATIVA são valores editáveis de partida — troque pelos preços do seu mercado. Só tomate, cebola, carnes e os índices do topo são dado oficial do IBGE (IPCA nov/2026, divulgado em 11/12/2026). Economia é estimativa com a conta aberta, não promessa.";

export const CHECKLIST_COMPRA = [
  { id: "lista", frente: "antes", titulo: "Ir com a lista fechada (a exportada daqui)", acao: "Quem decide no corredor paga o preço do impulso. A lista sai da cesta com as trocas marcadas." },
  { id: "kg", frente: "antes", titulo: "Comparar preço por kg/litro, não da embalagem", acao: "Embalagem menor com preço menor costuma ser mais cara por kg. A etiqueta da prateleira mostra o unitário." },
  { id: "estacao", frente: "troca", titulo: "Trocar hortifruti pela estação", acao: "Tomate a +43,36% no mês (IBGE, 11/12/2026) é sinal de entressafra: extrato, cenoura e abóbora seguram o prato." },
  { id: "proteina", frente: "troca", titulo: "Rodar a proteína da semana", acao: "Carnes +3,54% no mês (IBGE, 11/12/2026): frango inteiro, ovos e sardinha entram 2–3 vezes por semana." },
  { id: "estoque", frente: "antes", titulo: "Conferir a despensa antes de sair", acao: "Item duplicado em casa é dinheiro parado e validade vencendo. A cesta assume consumo do mês, sem estoque." },
  { id: "promocao", frente: "mercado", titulo: "Promoção só do que já estava na lista", acao: "Leve-3-pague-2 de item fora da lista não é economia, é gasto novo com desconto." },
  { id: "validade", frente: "mercado", titulo: "Validade manda no tamanho da compra", acao: "Bandeja grande de ovos e pacote família só valem se consumir antes de vencer." },
  { id: "revisao", frente: "depois", titulo: "Revisar a nota e atualizar os preços aqui", acao: "Importe o CSV com os preços pagos: no mês seguinte a cesta já nasce com a sua realidade, não com a estimativa." },
];
