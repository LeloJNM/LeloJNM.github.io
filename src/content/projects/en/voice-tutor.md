---
title: Voice tutor robot
summary: A robot that talks with students. ESP32-S3 firmware and a Python backend that turns speech into a spoken answer.
order: 1
figure: voice
figureCaption: A sentence captured by the robot's microphone
cover: { src: "../../../assets/projects/voice-tutor/robo-wifi.jpg", alt: "The tutor robot with its blue light ring on, next to a hand", position: "50% 62%", caption: "The robot at work: the light ring shows its state" }
specs:
  - { label: Hardware, value: "ESP32-S3, I2S audio" }
  - { label: Firmware, value: "C++" }
  - { label: Backend, value: "Python, FastAPI, WebSocket" }
  - { label: AI, value: "OpenAI in the cloud or local models (Qwen 3.5 4B, Cohere Transcribe, Kokoro)" }
  - { label: Cost per call, value: "US$ 0.006 to 0.007 (gpt-realtime-mini); zero API cost in local mode" }
  - { label: Where, value: "TRIL lab, UFPB" }
photos:
  - { src: "../../../assets/projects/voice-tutor/robo-frente.jpg", alt: "The tutor robot, white with a dark visor, its blue LED eyes lit", caption: "Teco, the tutor robot" }
  - { src: "../../../assets/projects/voice-tutor/robo-placa.jpg", alt: "The tutor robot next to the ESP32-S3 board with its green LED ring lit", caption: "The robot and the ESP32-S3 board with its LED ring" }
  - { src: "../../../assets/projects/voice-tutor/robo-mao.jpg", alt: "A hand holding the tutor robot's arm, its blue LED eyes lit", caption: "The robot's size next to a hand" }
videos:
  - { src: "/videos/teco/modelo-local.mp4", poster: "/videos/teco/modelo-local.jpg", caption: "Conversation on local models, no cloud API (2026-12-11, in Portuguese)" }
  - { src: "/videos/teco/funcionamento.mp4", poster: "/videos/teco/funcionamento.jpg", caption: "The robot in a conversation: the light ring changes colour with the state of the conversation" }
  - { src: "/videos/teco/wifi-provisioning.mp4", poster: "/videos/teco/wifi-provisioning.jpg", caption: "Wi-Fi setup: the robot opens its own network and the phone sends the network credentials" }
  - { src: "/videos/teco/custo-por-chamada.mp4", poster: "/videos/teco/custo-por-chamada.jpg", caption: "Backend log with the token and cost summary of each gpt-realtime-mini call (in Portuguese)", wide: true }
---

## The problem

Make a low-cost robot hold a real-time conversation with students, without the wait between question and answer breaking the conversation. The project came from a partnership between the TRIL lab (UFPB) and a company.

## What I built

The whole system, end to end:

- the ESP32-S3 firmware in C++, with I2S audio capture and playback, captive-portal Wi-Fi setup (the robot opens its own network to receive the local Wi-Fi credentials) and configuration rollback;
- the Python AI backend with FastAPI, JWT authentication and SQLite;
- an admin PWA to configure the robots.

## How it works

The robot records the student's speech and streams it over WebSocket to the backend. There, speech becomes text (STT), an LLM writes the answer and the answer comes back as audio (TTS), streamed so the robot starts talking before generation ends. There is also an OpenAI Realtime mode.

## Local mode

The backend has three engines, chosen per robot: the pipeline on OpenAI models, OpenAI Realtime, and a 100% local version with no cloud API at all. Local mode uses Cohere Transcribe for STT, Qwen 3.5 4B (through Ollama) as the LLM, Kokoro for TTS and Llama Guard 3 for moderation, running on an RTX 2070 with 8 GB. The first video below shows the robot talking in this mode, recorded on 2026-12-11.

To choose the models, I measured the latency of each conversation turn and the cost of each interaction. At the end of each call the backend logs the input and output tokens (audio and text) and the estimated cost: with gpt-realtime-mini, each call came to US$ 0.006 to 0.007. Tests run with pytest and on the real hardware.
