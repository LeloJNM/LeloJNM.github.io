---
title: Field sales app
summary: An MVP for salespeople across several stores that works without internet and syncs without losing data when the connection returns.
order: 2
figure: sync
figureCaption: The app goes offline, then syncs
specs:
  - { label: App, value: "React Native, Expo" }
  - { label: Dashboard, value: "React" }
  - { label: API, value: "Node.js, Express, PostgreSQL" }
  - { label: Contract, value: "OpenAPI" }
  - { label: Where, value: "ExternaGran, volunteer" }
---

## The problem

Field salespeople do not always have signal. An order recorded offline must not disappear or duplicate when the phone reconnects.

## What I built

A multi-store MVP, now being tested in real use:

- the salespeople's app in React Native with Expo;
- the React web dashboard for store managers;
- the Node.js/Express API with PostgreSQL, running in Docker.

I built it with the help of Claude Code.

## How it works

The app is offline-first: everything is saved on the device and synced with the API when there is a connection, without data loss. The same validation rules apply in the app, the dashboard and the API, and they are tested against the OpenAPI contract.
