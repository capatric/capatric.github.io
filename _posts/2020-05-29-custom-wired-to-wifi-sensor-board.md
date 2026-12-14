---
layout: post
published: true
title: "Building a Custom Wired-to-Wi-Fi Board for Field Sensors"
date: 2020-05-29
category: hardware
topic: "Hardware / PCB"
read_time: "4 MIN"
description: Designing a custom protocol-converter PCB with ESP8266 and MAX485 to bridge field sensors into an IoT gateway.
excerpt: "A custom bridge board gives you flexibility at the edge, but every extra hop adds latency you have to budget for."
---

Not every sensor or industrial device speaks Wi-Fi out of the box. Sometimes you have to build a small bridge board to bring wired signals into a modern network.

**A custom bridge board gives you flexibility at the edge, but every extra hop adds latency you have to budget for.** For my thesis, I designed a protocol-converter PCB to send load-cell data over Wi-Fi to a Raspberry Pi gateway.

## 1. Design for real-world power and I/O first

A bench prototype is forgiving; real hardware setups aren't. Building a few practical features directly onto the board made bring-up and troubleshooting far less painful:

- a wide 0–24 V input stage alongside clean 5 V and VIN rails
- onboard MAX485 and ESP8266 support for wired-to-wireless conversion
- exposed `A0–A3`, `I2C` (`SCL`/`SDA`), `UART` (`TX`/`RX`), and `ICSP` headers for testing

## 2. Every extra hop adds latency

In my setup, sensor data traveled from the custom Wi-Fi board to the Raspberry Pi gateway, and then from the gateway to the PLC. That worked fine for threshold testing, but stacking network hops adds delay that matters in fast control loops.

## 3. Keep custom hardware modular

Even when a board works on the first revision, requirements shift as soon as you test real workflows. Designing clear interfaces and test points lets you adapt the hardware—such as moving toward direct Modbus RTU-to-TCP conversion—instead of starting from scratch.

Custom hardware solves integration gaps fast—as long as you measure the latency cost of the extra hop.

## Reference

- Patricio Martínez, C. Á. (2020). *Implementación de un PLC Siemens LOGO en plataforma de aplicaciones IoT* [Undergraduate thesis, Instituto Tecnológico de Ciudad Guzmán / TecNM]. [https://rinacional.tecnm.mx/jspui/bitstream/TecNM/6006/1/15290370%20Electr%c3%b3nica.pdf](https://rinacional.tecnm.mx/jspui/bitstream/TecNM/6006/1/15290370%20Electr%c3%b3nica.pdf)
