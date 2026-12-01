---
title: GranTrack
summary: "App de vendas de campo para várias lojas: funciona sem internet, sincroniza sem perder dados e confere pelo GPS onde cada visita aconteceu."
order: 2
figure: sync
figureCaption: O app fica offline e depois sincroniza
cover: { src: "../../../assets/projects/grantrack/painel-dashboard.png", alt: "Dashboard do painel web do GranTrack com métricas de visitas e gráfico dos últimos 30 dias", position: "0% 0%", caption: "O dashboard do painel web" }
photos:
  - { src: "../../../assets/projects/grantrack/painel-visita-gps.png", alt: "Painel web mostrando uma visita com o mapa: o ponto GPS da visita fica a 132 m do endereço do cliente", caption: "Detalhe da visita: o GPS confere se o vendedor estava no cliente" }
  - { src: "../../../assets/projects/grantrack/painel-dashboard.png", alt: "Dashboard do painel web com visitas do dia, da semana e do mês, gráfico dos últimos 30 dias e ranking de vendedores", caption: "Dashboard com as métricas das lojas" }
  - { src: "../../../assets/projects/grantrack/painel-rota.png", alt: "Mapa com a rota diária de uma vendedora, numerada pelas visitas em ordem cronológica", caption: "Rota do dia reconstruída a partir dos pontos GPS" }
  - { src: "../../../assets/projects/grantrack/painel-orcamentos.png", alt: "Lista de orçamentos no painel web com cliente, data, status e valor", caption: "Orçamentos gerados nas visitas" }
  - { src: "../../../assets/projects/grantrack/app-sync.png", alt: "Tela de sincronização do app mostrando que nada aguarda envio", caption: "App: sincronização com o servidor" }
  - { src: "../../../assets/projects/grantrack/app-rota.png", alt: "Tela Rota do Dia no app com o mapa das visitas e a lista de clientes visitados", caption: "App: rota do dia" }
  - { src: "../../../assets/projects/grantrack/app-orcamentos.png", alt: "Lista de orçamentos no app, com um orçamento em rascunho e outros já enviados", caption: "App: orçamentos, com rascunho salvo no aparelho" }
specs:
  - { label: App, value: "React Native, Expo" }
  - { label: Painel, value: "React" }
  - { label: API, value: "Node.js, Express, PostgreSQL" }
  - { label: Contrato, value: "OpenAPI" }
  - { label: Onde, value: "ExternaGran, voluntário" }
---

## O problema

Vendedores de campo nem sempre têm sinal. Um pedido registrado sem internet não pode sumir nem duplicar quando o celular volta a se conectar.

## O que construí

Um MVP multi-loja, hoje em teste com uso real:

- o app dos vendedores em React Native com Expo, para registrar visitas e criar orçamentos na hora;
- o painel web em React para quem gerencia as lojas, com métricas de visitas por loja e por vendedor;
- a API em Node.js com Express e PostgreSQL, rodando em Docker.

Desenvolvi com a ajuda do Claude Code.

## Como funciona

O app funciona primeiro offline: tudo é salvo no aparelho e sincronizado com a API quando há conexão, sem perda de dados. As mesmas regras de validação valem no app, no painel e na API, e são testadas contra o contrato OpenAPI.

No painel, cada visita aparece no mapa com o ponto GPS onde foi registrada, comparado ao endereço do cliente. Com esses pontos, o painel também reconstrói a rota do dia de cada vendedor.

## Nome anterior

O GranTrack se chamava ExternaGran. Nos currículos que enviei antes da mudança de nome, ele aparece com esse nome.
