---
title: App de vendas de campo
summary: MVP para vendedores de várias lojas que funciona sem internet e sincroniza sem perder dados quando a conexão volta.
order: 2
figure: sync
figureCaption: O app fica offline e depois sincroniza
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

- o app dos vendedores em React Native com Expo;
- o painel web em React para quem gerencia as lojas;
- a API em Node.js com Express e PostgreSQL, rodando em Docker.

Desenvolvi com a ajuda do Claude Code.

## Como funciona

O app funciona primeiro offline: tudo é salvo no aparelho e sincronizado com a API quando há conexão, sem perda de dados. As mesmas regras de validação valem no app, no painel e na API, e são testadas contra o contrato OpenAPI.
