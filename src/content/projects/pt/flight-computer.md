---
title: Computador de bordo
summary: Placa e firmware de altimetria para validar a ejeção da carga útil em minifoguetes.
order: 4
figure: altitude
figureCaption: A curva de altitude de um voo
cover: { src: "../../../assets/projects/flight-computer/esquematico.png", alt: "Esquemático do computador de bordo com Arduino Nano, sensor BMP180, módulo de cartão SD, buzzer e o circuito de acionamento da ejeção", position: "50% 50%", caption: "O esquemático do computador de bordo" }
photos:
  - { src: "../../../assets/projects/flight-computer/esquematico.png", alt: "Esquemático do computador de bordo com Arduino Nano, sensor BMP180, módulo de cartão SD, buzzer e o circuito de acionamento da ejeção", caption: "Esquemático: Arduino Nano, sensor BMP180 e cartão SD" }
  - { src: "../../../assets/projects/flight-computer/pcb.png", alt: "Layout da placa de circuito impresso, com as trilhas ligando o Arduino Nano, o sensor BMP180 e o módulo de cartão SD", caption: "Layout da PCB, versão 0.15" }
specs:
  - { label: Hardware, value: "PCB própria, sensores" }
  - { label: Firmware, value: "C/C++, altimetria" }
  - { label: Objetivo, value: "Validar a ejeção da carga" }
  - { label: Onde, value: "Pesquisa em foguetemodelismo, UFPB" }
---

## O problema

Num minifoguete, a carga útil precisa ser ejetada no momento certo do voo. Para saber se a ejeção funcionou, é preciso medir a altitude durante o voo.

## O que construí

O computador de bordo: o projeto da placa de circuito impresso (PCB) e o firmware de altimetria que roda nela.

## Como funciona

Durante o voo, o firmware lê os sensores e acompanha a altitude. Com esses dados é possível validar a ejeção da carga útil.
