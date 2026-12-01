---
title: Robô tutor por voz
summary: Um robô que conversa com alunos por voz. Firmware no ESP32-S3 e backend em Python que transforma fala em resposta falada.
order: 1
figure: voice
figureCaption: Uma fala capturada pelo microfone do robô
cover: { src: "../../../assets/projects/voice-tutor/robo-wifi.jpg", alt: "O robô tutor com o anel de luz azul aceso, ao lado de uma mão", position: "50% 62%", caption: "O robô em funcionamento: o anel de luz indica o estado" }
specs:
  - { label: Hardware, value: "ESP32-S3, áudio I2S" }
  - { label: Firmware, value: "C++" }
  - { label: Backend, value: "Python, FastAPI, WebSocket" }
  - { label: IA, value: "STT, LLM e TTS da OpenAI" }
  - { label: Custo por chamada, value: "R$ 0,032 a 0,036 (gpt-realtime-mini)" }
  - { label: Onde, value: "Laboratório TRIL, UFPB" }
videos:
  - { src: "/videos/teco/funcionamento.mp4", poster: "/videos/teco/funcionamento.jpg", caption: "O robô conversando: o anel de luz muda de cor conforme o estado da conversa" }
  - { src: "/videos/teco/wifi-provisioning.mp4", poster: "/videos/teco/wifi-provisioning.jpg", caption: "Configuração do Wi-Fi: o robô abre a própria rede e o celular envia os dados da rede" }
  - { src: "/videos/teco/custo-por-chamada.mp4", poster: "/videos/teco/custo-por-chamada.jpg", caption: "Log do backend com o resumo de tokens e custo de cada chamada ao gpt-realtime-mini", wide: true }
---

## O problema

Fazer um robô de baixo custo conversar com alunos em tempo real, sem que a espera entre a pergunta e a resposta quebre a conversa. O projeto nasceu de uma parceria do Laboratório TRIL (UFPB) com uma empresa.

## O que construí

O sistema inteiro, de ponta a ponta:

- o firmware do ESP32-S3 em C++, com captura e reprodução de áudio por I2S, configuração de Wi-Fi por portal cativo (o robô cria a própria rede para receber os dados da rede Wi-Fi local) e rollback de configuração;
- o backend de IA em Python com FastAPI, autenticação JWT e SQLite;
- um PWA de administração para configurar os robôs.

## Como funciona

O robô grava a fala do aluno e a envia por WebSocket ao backend. Lá, a fala vira texto (STT), um LLM escreve a resposta e a resposta volta como áudio (TTS), em streaming, para o robô começar a falar antes do fim da geração. Também existe um modo com a OpenAI Realtime.

Para escolher os modelos, medi a latência de cada turno de conversa e o custo de cada interação. Ao fim de cada chamada, o backend registra os tokens de entrada e saída (áudio e texto) e o custo estimado: com o gpt-realtime-mini, cada chamada ficou entre US$ 0,006 e 0,007, cerca de R$ 0,03. Os testes rodam com pytest e também no hardware real.
