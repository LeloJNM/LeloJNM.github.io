---
title: Robô tutor por voz
summary: Um robô que conversa com alunos por voz. Firmware no ESP32-S3 e backend em Python que transforma fala em resposta falada.
order: 1
figure: voice
figureCaption: Uma fala capturada pelo microfone do robô
specs:
  - { label: Hardware, value: "ESP32-S3, áudio I2S" }
  - { label: Firmware, value: "C++" }
  - { label: Backend, value: "Python, FastAPI, WebSocket" }
  - { label: IA, value: "STT, LLM e TTS da OpenAI" }
  - { label: Onde, value: "Laboratório TRIL, UFPB" }
---

## O problema

Fazer um robô de baixo custo conversar com alunos em tempo real, sem que a espera entre a pergunta e a resposta quebre a conversa. O projeto nasceu de uma parceria do Laboratório TRIL (UFPB) com uma empresa.

## O que construí

O sistema inteiro, de ponta a ponta:

- o firmware do ESP32-S3 em C++, com captura e reprodução de áudio por I2S, configuração de Wi-Fi por portal cativo e rollback de configuração;
- o backend de IA em Python com FastAPI, autenticação JWT e SQLite;
- um PWA de administração para configurar os robôs.

## Como funciona

O robô grava a fala do aluno e a envia por WebSocket ao backend. Lá, a fala vira texto (STT), um LLM escreve a resposta e a resposta volta como áudio (TTS), em streaming, para o robô começar a falar antes do fim da geração. Também existe um modo com a OpenAI Realtime.

Para escolher os modelos, medi a latência de cada turno de conversa e o custo de cada interação. Os testes rodam com pytest e também no hardware real.
