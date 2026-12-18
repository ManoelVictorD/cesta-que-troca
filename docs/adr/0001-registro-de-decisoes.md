# ADR 0001 — Registro de decisões de arquitetura

Status: aceito (2026-12-18, elevação ESP-02).

## Contexto
Painel BI da cesta de compras com o IPCA de novembro/2026 (IBGE, 11/12/2026): alimentação +1,70%, domicílio +2,01%, tomate +43,36% no mês e +172,04% em 12 meses, carnes +3,54%, cebola +18,40%. Mapa de calor por item, simulador de troca com a conta aberta e lista de compras exportável. Oficial com fonte e data; preço de prateleira é estimativa editável rotulada. Site estático, zero dependência de runtime. evolui com auditorias recorrentes de especialistas
(ESP-01–21). Decisão relevante sem registro vira retrabalho e regressão.

## Decisão
Toda decisão estrutural (fronteira de módulo, dependência, formato de
dado, controle de segurança, superfície pública) ganha um ADR numerado
nesta pasta, com contexto, decisão, alternativas e consequência.
Núcleo de regra de negócio fica puro e testável; borda (UI, rede, disco)
depende do núcleo, nunca o contrário (fitness conferida nos testes).

## Consequência
Histórico auditável; revisão de arquitetura compara código × ADR.
