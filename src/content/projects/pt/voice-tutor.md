---
title: Robô tutor por voz
summary: Um robô que conversa com alunos por voz. A IA de voz, em um backend Python, transforma fala em resposta falada, com firmware no ESP32-S3.
order: 2
figure: voice
figureCaption: Uma fala capturada pelo microfone do robô
cover: { src: "../../../assets/projects/voice-tutor/robo-frente.jpg", alt: "O robô tutor, branco com visor escuro, com os olhos de LED azuis acesos", position: "50% 50%", caption: "O Teco, o robô tutor por voz" }
specs:
  - { label: IA, value: "OpenAI na nuvem ou modelos locais (Qwen 3.5 4B, Cohere Transcribe, Kokoro)" }
  - { label: Backend, value: "Python, FastAPI, WebSocket" }
  - { label: Firmware, value: "C++" }
  - { label: Hardware, value: "ESP32-S3, áudio I2S" }
  - { label: Custo por chamada, value: "R$ 0,032 a 0,036 (gpt-realtime-mini); zero de API no modo local" }
  - { label: Onde, value: "Laboratório TRIL, UFPB" }
photos:
  - { src: "../../../assets/projects/voice-tutor/robo-frente.jpg", alt: "O robô tutor, branco com visor escuro, com os olhos de LED azuis acesos", caption: "O Teco, o robô tutor" }
  - { src: "../../../assets/projects/voice-tutor/robo-placa.jpg", alt: "O robô tutor ao lado da placa ESP32-S3 com o anel de LEDs verde aceso", caption: "O robô e a placa ESP32-S3 com o anel de LEDs" }
  - { src: "../../../assets/projects/voice-tutor/robo-mao.jpg", alt: "Uma mão segurando o braço do robô tutor, com os olhos de LED azuis acesos", caption: "Tamanho do robô ao lado da mão" }
videos:
  - { src: "/videos/teco/modelo-local.mp4", poster: "/videos/teco/modelo-local.jpg", caption: "Conversa com modelos locais, sem API na nuvem (11/12/2026)" }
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

## Modo local

O backend tem três motores, escolhidos por robô: o pipeline com modelos da OpenAI, a OpenAI Realtime e uma versão 100% local, sem nenhuma API na nuvem. O modo local usa Cohere Transcribe para STT, Qwen 3.5 4B (via Ollama) como LLM, Kokoro para TTS e Llama Guard 3 para moderação, rodando numa RTX 2070 de 8 GB. O primeiro vídeo abaixo mostra o robô conversando com esse modo, gravado em 11/12/2026.

Para escolher os modelos, medi a latência de cada turno de conversa e o custo de cada interação. Ao fim de cada chamada, o backend registra os tokens de entrada e saída (áudio e texto) e o custo estimado: com o gpt-realtime-mini, cada chamada ficou entre US$ 0,006 e 0,007, cerca de R$ 0,03. Os testes rodam com pytest e também no hardware real.
