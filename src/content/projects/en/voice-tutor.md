---
title: Voice tutor robot
summary: A robot that talks with students. ESP32-S3 firmware and a Python backend that turns speech into a spoken answer.
order: 1
figure: voice
figureCaption: A sentence captured by the robot's microphone
specs:
  - { label: Hardware, value: "ESP32-S3, I2S audio" }
  - { label: Firmware, value: "C++" }
  - { label: Backend, value: "Python, FastAPI, WebSocket" }
  - { label: AI, value: "OpenAI STT, LLM and TTS" }
  - { label: Where, value: "TRIL lab, UFPB" }
---

## The problem

Make a low-cost robot hold a real-time conversation with students, without the wait between question and answer breaking the conversation. The project came from a partnership between the TRIL lab (UFPB) and a company.

## What I built

The whole system, end to end:

- the ESP32-S3 firmware in C++, with I2S audio capture and playback, captive-portal Wi-Fi setup and configuration rollback;
- the Python AI backend with FastAPI, JWT authentication and SQLite;
- an admin PWA to configure the robots.

## How it works

The robot records the student's speech and streams it over WebSocket to the backend. There, speech becomes text (STT), an LLM writes the answer and the answer comes back as audio (TTS), streamed so the robot starts talking before generation ends. There is also an OpenAI Realtime mode.

To choose the models, I measured the latency of each conversation turn and the cost of each interaction. Tests run with pytest and on the real hardware.
