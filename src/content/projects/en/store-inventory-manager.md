---
title: Store Inventory Manager
summary: "QR code stock control: an ESP32-CAM photographs the product, the API reads the code and the dashboard updates stock instantly."
order: 3
figure: stock
figureCaption: Stock drops with each withdrawal and rises when restocked
cover: { src: "../../../assets/projects/store-inventory-manager/montagem.jpeg", alt: "Breadboard build with the ESP32-CAM, status LEDs and an Arduino Uno", position: "50% 58%", caption: "The build with the ESP32-CAM" }
repo: https://github.com/LeloJNM/store-inventory-manager
photos:
  - { src: "../../../assets/projects/store-inventory-manager/scanner-retirada.png", alt: "Dashboard showing the product read by the camera, a Minipa digital multimeter, with its current stock and the withdrawal form", caption: "A product scan and its stock withdrawal" }
  - { src: "../../../assets/projects/store-inventory-manager/inventario.png", alt: "Inventory table with product, QR code, quantity and an OK or RESTOCK status", caption: "Inventory with restock warnings" }
  - { src: "../../../assets/projects/store-inventory-manager/historico.png", alt: "Movement history with withdrawals of a multimeter and a soldering station", caption: "Movement history" }
  - { src: "../../../assets/projects/store-inventory-manager/nao-cadastrado.png", alt: "Unregistered product warning for an unknown QR code, with recent scans beside it", caption: "Unknown QR code: the dashboard says the product is not registered" }
  - { src: "../../../assets/projects/store-inventory-manager/montagem.jpeg", alt: "Breadboard build with the ESP32-CAM, green and red LEDs and an Arduino Uno used as a USB-serial adapter", caption: "Build: ESP32-CAM with status LEDs and an Arduino Uno to flash the firmware" }
specs:
  - { label: Hardware, value: "ESP32-CAM, OV2640 camera" }
  - { label: Firmware, value: "C++ (Arduino)" }
  - { label: Backend, value: "Python, FastAPI, PostgreSQL" }
  - { label: Dashboard, value: "Next.js, React, Tailwind" }
  - { label: Where, value: "Embedded Systems course" }
---

## The problem

Recording stock in and out by hand is slow and error-prone. The idea is that pointing a camera at a product's QR code is enough for the system to know what left and how much is left.

## What I built

The whole system, in three parts:

- the ESP32-CAM firmware in C++: it takes a JPEG photo at the press of a button, fires the flash and shows its state on green and red LEDs;
- the Python API with FastAPI and PostgreSQL (SQLAlchemy and Alembic), which decodes the QR code with pyzbar and manages products and stock;
- the Next.js dashboard, which shows scans in real time, the inventory and the history, and lets you register products.

## How it works

The ESP32-CAM sends the photo to the API. The API reads the QR code, looks the product up in the database and broadcasts the result over WebSocket to the dashboard, which shows the product right away. The user then records the withdrawal, and the inventory flags low-stock items for restocking.

Every endpoint requires an API key. In the dashboard, the key is sent by a Next.js server route, so it never reaches the browser.
