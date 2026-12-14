---
layout: post
published: true
title: "3 Protocol Quirks That Caught Me Off Guard Bridging a PLC to IoT"
date: 2020-05-22
category: hardware
topic: "Hardware / Protocols"
read_time: "4 MIN"
description: Practical lessons on memory overlaps, buffer offsets, and polling saturation when integrating a Siemens LOGO! with Node-RED.
excerpt: "The fastest way to save hours of hardware debugging is to treat memory maps and buffers as guilty until proven otherwise."
---

Most integration bugs don't happen in the big architectural leaps. They hide in small details like byte offsets, overlapping memory addresses, and connections that quietly saturate after a few minutes.

**The fastest way to save hours of hardware debugging is to treat memory maps and buffers as guilty until proven otherwise.** Here are three specific traps I ran into during my thesis tests:

## 1. Watch for overlapping VW and V registers

In LOGO! Soft Comfort, mixing 2-byte `VW` registers with 1-bit `V` registers causes silent data collisions if addresses overlap. Leaving a clean offset past the `VW` space used prevents accidental overwrites as your tag list grows.

## 2. Account for buffer offsets and data types

When reading data into Node-RED via the Modbus node, values arrived inside a raw buffer and needed explicit type conversion—plus an 8-position offset shift to line up properly. Always inspect raw payloads early instead of assuming index zero matches your mental map.

## 3. Don't trust a short test run

During Modbus testing on the Raspberry Pi gateway, the connection saturated after roughly four minutes—and even faster as register counts increased. A 30-second smoke test won't catch a four-minute leak or buffer buildup.

Small offsets and silent timeouts waste more engineering time than complex logic ever does.

## Reference

- Patricio Martínez, C. Á. (2020). *Implementación de un PLC Siemens LOGO en plataforma de aplicaciones IoT* [Undergraduate thesis, Instituto Tecnológico de Ciudad Guzmán / TecNM]. [https://rinacional.tecnm.mx/jspui/bitstream/TecNM/6006/1/15290370%20Electr%c3%b3nica.pdf](https://rinacional.tecnm.mx/jspui/bitstream/TecNM/6006/1/15290370%20Electr%c3%b3nica.pdf)
