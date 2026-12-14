---
layout: post
published: true
title: "Local vs. Cloud Dashboards in IoT: What Broke Under Heavy Traffic"
date: 2020-06-05
category: iot
topic: "IoT / Telemetry"
read_time: "4 MIN"
description: Comparing a local Node-RED dashboard against Ubidots over MQTT during continuous PLC data exchange.
excerpt: "A responsive local tool beats a fragile remote one every time you're trying to verify real behavior."
---

Cloud IoT platforms make it easy to spin up remote charts and switches in minutes. The real test is what happens when data flows continuously.

**During my thesis experiments, a local Node-RED dashboard stayed fast and responsive while a remote Ubidots dashboard over MQTT struggled during heavy S7 data exchange.** Cloud convenience is great until network round-trips or broker load interrupt real-time feedback.

## 1. Local feedback loops stay snappy

Running the dashboard locally in Node-RED kept latency low when watching inputs, toggling outputs, or triggering batch actions. When you are testing control logic, tight local feedback speeds up every iteration.

## 2. Cloud connections can drop when traffic spikes

With Ubidots over MQTT, things worked fine during light activity. Once active S7 exchanges started pushing many registers across multiple MQTT topics, the broker connection repeatedly dropped for several seconds at a time—blocking reliable remote batch orders.

## 3. UI polish isn't everything

Ubidots offered cleaner out-of-the-box visual widgets, while Node-RED's built-in dashboard layout felt rigid without custom HTML and Angular templates. Still, a plain local dashboard that stays connected beats a slick remote one that drops packets.

A responsive local tool beats a fragile remote one every time you are trying to verify real behavior.

## Reference

- Patricio Martínez, C. Á. (2020). *Implementación de un PLC Siemens LOGO en plataforma de aplicaciones IoT* [Undergraduate thesis, Instituto Tecnológico de Ciudad Guzmán / TecNM]. [https://rinacional.tecnm.mx/jspui/bitstream/TecNM/6006/1/15290370%20Electr%c3%b3nica.pdf](https://rinacional.tecnm.mx/jspui/bitstream/TecNM/6006/1/15290370%20Electr%c3%b3nica.pdf)
