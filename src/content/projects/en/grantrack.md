---
title: GranTrack
summary: "A field sales app for several stores: it works offline, syncs without losing data and uses GPS to check where each visit happened."
order: 2
figure: sync
figureCaption: The app goes offline, then syncs
cover: { src: "../../../assets/projects/grantrack/painel-dashboard.png", alt: "GranTrack web dashboard with visit metrics and a chart of the last 30 days", position: "0% 0%", caption: "The web dashboard" }
photos:
  - { src: "../../../assets/projects/grantrack/painel-visita-gps.png", alt: "Web dashboard showing a visit on a map: the visit GPS point is 132 m from the customer address", caption: "Visit detail: GPS checks the salesperson was at the customer" }
  - { src: "../../../assets/projects/grantrack/painel-dashboard.png", alt: "Web dashboard with visits today, this week and this month, a 30-day chart and a salesperson ranking", caption: "Dashboard with each store's metrics" }
  - { src: "../../../assets/projects/grantrack/painel-rota.png", alt: "Map with a salesperson daily route, numbered by visit in chronological order", caption: "Daily route rebuilt from GPS points" }
  - { src: "../../../assets/projects/grantrack/painel-orcamentos.png", alt: "List of quotes in the web dashboard with customer, date, status and amount", caption: "Quotes created during visits" }
  - { src: "../../../assets/projects/grantrack/app-sync.png", alt: "App sync screen showing nothing is waiting to be sent", caption: "App: syncing with the server" }
  - { src: "../../../assets/projects/grantrack/app-rota.png", alt: "App daily route screen with a map of visits and the list of customers visited", caption: "App: daily route" }
  - { src: "../../../assets/projects/grantrack/app-orcamentos.png", alt: "List of quotes in the app, with one draft and others already sent", caption: "App: quotes, with a draft saved on the device" }
specs:
  - { label: App, value: "React Native, Expo" }
  - { label: Dashboard, value: "React" }
  - { label: API, value: "Node.js, Express, PostgreSQL" }
  - { label: Contract, value: "OpenAPI" }
  - { label: Where, value: "Volunteer, remote" }
  - { label: In production, value: "Since 11/2026" }
  - { label: Usage, value: "21 users in 6 stores" }
  - { label: PRs, value: "67 of 113 merged" }
---

## The problem

Field salespeople do not always have signal. An order recorded offline must not disappear or duplicate when the phone reconnects.

## What I built

A multi-store system, in production since November 2026:

- the salespeople's app in React Native with Expo, to log visits and create quotes on the spot;
- the React web dashboard for store managers, with visit metrics per store and per salesperson;
- the Node.js/Express API with PostgreSQL, running in Docker.

I am the team's top contributor: 67 of the 113 merged pull requests are mine. I build it with Claude Code; the architecture, review and validation are mine.

## In numbers

In its first month in production:

- **21 users in 6 stores**: 15 salespeople, 2 store managers and 4 admins;
- **172 visits** logged and **36 quotes** created;
- **over 25,000 customers** and **over 15,000 products** synced from the stores' ERP.

## How it works

The app is offline-first: everything is saved on the device and synced with the API when there is a connection, without data loss. The same validation rules apply in the app, the dashboard and the API, and they are tested against the OpenAPI contract.

In the dashboard, each visit shows on a map with the GPS point where it was recorded, compared with the customer address. From those points the dashboard also rebuilds each salesperson's daily route.

## Former name

GranTrack used to be called ExternaGran. CVs I sent before the rename list it under that name.
