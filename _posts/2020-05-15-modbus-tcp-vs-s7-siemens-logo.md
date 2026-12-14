---
layout: post
published: true
title: "Why S7 Beat Modbus TCP/IP in My PLC-to-IoT Gateway Tests"
date: 2020-05-15
category: iot
topic: "IoT / Industrial"
read_time: "4 MIN"
description: Comparing Modbus TCP/IP and native S7 communication between a Siemens LOGO! PLC and a Raspberry Pi Node-RED gateway.
excerpt: "When bridging legacy industrial controllers with lightweight edge gateways, ecosystem maturity matters more than raw popularity."
---

Connecting a classic industrial controller to a modern dashboard sounds simple on paper. In practice, protocol quirks, register limits, and flaky libraries can derail a test setup before you even see real data.

**In my thesis tests connecting a Siemens LOGO! PLC to a Raspberry Pi gateway, Siemens' native S7 protocol proved far more dependable than Modbus TCP/IP.** When bridging legacy hardware with lightweight edge tools, ecosystem maturity often matters more than raw popularity.

## 1. Universal protocols still hit real hardware limits

Modbus TCP/IP is widely supported across devices, making it a common default choice. On the LOGO!, however, data transfer limits become restrictive quickly on larger setups, whereas S7 handled data exchange more smoothly without hitting that same ceiling as early.

## 2. Software libraries make or break your setup

Hardware specs only tell half the story—the gateway software has to sustain real traffic:

- In Node-RED, the S7 nodes felt better developed and offered cleaner configuration options.
- The Modbus node suffered from sparse documentation and disconnected after roughly four minutes of active polling.
- Increasing the register count made those Modbus dropouts happen even faster, forcing PLC reboots to recover.

## 3. Match the protocol to your scale

If you are building a small proof of concept with a handful of tags, either protocol can work. If you are moving multiple signals and want fewer moving parts to debug, start with the protocol best supported by both your PLC and your gateway.

Good engineering isn't about picking the most universal protocol—it's about picking the one that stays stable when the system actually runs.

## Reference

- Patricio Martínez, C. Á. (2020). *Implementación de un PLC Siemens LOGO en plataforma de aplicaciones IoT* [Undergraduate thesis, Instituto Tecnológico de Ciudad Guzmán / TecNM]. [https://rinacional.tecnm.mx/jspui/bitstream/TecNM/6006/1/15290370%20Electr%c3%b3nica.pdf](https://rinacional.tecnm.mx/jspui/bitstream/TecNM/6006/1/15290370%20Electr%c3%b3nica.pdf)
