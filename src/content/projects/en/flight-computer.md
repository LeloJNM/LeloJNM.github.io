---
title: Flight computer
summary: A circuit board and altimetry firmware to validate payload ejection on model rockets.
order: 3
figure: altitude
figureCaption: The altitude curve of a flight
specs:
  - { label: Hardware, value: "Custom PCB, sensors" }
  - { label: Firmware, value: "C/C++, altimetry" }
  - { label: Goal, value: "Validate payload ejection" }
  - { label: Where, value: "Model rocketry research, UFPB" }
---

## The problem

On a model rocket, the payload has to be ejected at the right moment of the flight. To know whether the ejection worked, the altitude must be measured during the flight.

## What I built

The flight computer: the printed circuit board (PCB) design and the altimetry firmware that runs on it.

## How it works

During the flight, the firmware reads the sensors and tracks the altitude. That data is what validates the payload ejection.
