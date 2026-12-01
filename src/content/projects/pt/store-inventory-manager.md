---
title: Store Inventory Manager
summary: "Controle de estoque com QR Code: uma ESP32-CAM fotografa o produto, a API lê o código e o painel atualiza o estoque na hora."
order: 3
figure: stock
figureCaption: O estoque cai a cada retirada e sobe na reposição
cover: { src: "../../../assets/projects/store-inventory-manager/montagem.jpeg", alt: "Montagem em protoboard com a ESP32-CAM, LEDs de estado e um Arduino Uno", position: "50% 58%", caption: "A montagem com a ESP32-CAM" }
repo: https://github.com/LeloJNM/store-inventory-manager
photos:
  - { src: "../../../assets/projects/store-inventory-manager/scanner-retirada.png", alt: "Dashboard mostrando o produto lido pela câmera, Multímetro Digital Minipa, com o estoque atual e o formulário de retirada", caption: "Leitura de um produto e registro da retirada" }
  - { src: "../../../assets/projects/store-inventory-manager/inventario.png", alt: "Tabela de inventário com produto, QR Code, quantidade e status OK ou REPOR", caption: "Inventário com aviso de reposição" }
  - { src: "../../../assets/projects/store-inventory-manager/historico.png", alt: "Histórico de movimentações com retiradas de um multímetro e de uma estação de solda", caption: "Histórico de movimentações" }
  - { src: "../../../assets/projects/store-inventory-manager/nao-cadastrado.png", alt: "Aviso de produto não cadastrado para um QR Code desconhecido, com as leituras recentes ao lado", caption: "QR Code desconhecido: o painel avisa que o produto não está cadastrado" }
  - { src: "../../../assets/projects/store-inventory-manager/montagem.jpeg", alt: "Montagem em protoboard com a ESP32-CAM, LEDs verde e vermelho e um Arduino Uno usado como adaptador USB-serial", caption: "Montagem: ESP32-CAM com LEDs de estado e Arduino Uno para gravar o firmware" }
specs:
  - { label: Hardware, value: "ESP32-CAM, câmera OV2640" }
  - { label: Firmware, value: "C++ (Arduino)" }
  - { label: Backend, value: "Python, FastAPI, PostgreSQL" }
  - { label: Painel, value: "Next.js, React, Tailwind" }
  - { label: Onde, value: "Disciplina de Sistemas Embarcados" }
---

## O problema

Registrar entradas e saídas de estoque à mão é lento e dá margem a erro. A ideia é que basta apontar a câmera para o QR Code do produto para o sistema saber o que saiu e quanto sobrou.

## O que construí

O sistema inteiro, com três partes:

- o firmware da ESP32-CAM em C++: captura a foto em JPEG ao apertar um botão, acende o flash e mostra o estado em LEDs verde e vermelho;
- a API em Python com FastAPI e PostgreSQL (SQLAlchemy e Alembic), que decodifica o QR Code com pyzbar e cuida dos produtos e do estoque;
- o dashboard em Next.js, que mostra as leituras em tempo real, o inventário e o histórico, e permite cadastrar produtos.

## Como funciona

A ESP32-CAM envia a foto para a API. A API lê o QR Code, procura o produto no banco e transmite o resultado por WebSocket para o dashboard, que mostra o produto na hora. Daí o usuário registra a retirada, e o inventário marca para repor os itens com estoque baixo.

Todos os endpoints exigem uma chave de API. No dashboard, quem envia a chave é uma rota do servidor do Next.js, então ela nunca chega ao navegador.
