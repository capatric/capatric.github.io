---
layout: post
published: true
title: "Simulating a Material-Dosing Plant in Factory I/O Before Touching Hardware"
date: 2020-06-12
category: systems
topic: "Systems / Simulation"
read_time: "4 MIN"
description: Using Factory I/O, a Siemens LOGO!, and Node-RED to validate multi-tank batch dosing logic safely.
excerpt: "You don't need a 1:1 replica of every machine to validate control logic—you just need a faithful model of the states and signals."
---

Testing multi-step control logic on physical machinery is slow, noisy, and unforgiving. A 3D industrial simulator lets you test sequences, interlocks, and edge cases safely at your desk.

**You don't need an exact 1:1 replica of every machine to validate control logic—you just need a faithful model of the states and signals.** For my thesis, I used Factory I/O alongside a Siemens LOGO! and Node-RED to test a material-dispensing workflow.

## 1. Adapt available parts to model the process

When the simulator didn't have every exact dispensing asset I originally envisioned, I adapted tanks, valves, vibrators, and level sensors to represent hoppers, silos, and water. Focusing on the underlying process variables let me replicate roughly 80% of the intended behavior cleanly.

## 2. Build both manual and automatic modes early

Adding a physical manual/auto selector plus start, stop, and abort controls made testing far safer and easier:

- Manual mode lets you verify each valve, pump, and vibrator independently.
- Automatic mode lets you test full batch recipes from the local dashboard.
- Hard stop and abort paths let you verify safe state resets mid-cycle.

## 3. Verify batch math and feedback end to end

A good simulation doesn't just move virtual valves—it tracks setpoints, calculates remaining amounts, and reports what was actually dispensed. Checking actual delivered quantities against requested amounts proved the local dosing logic worked end to end.

Simulators won't replace real-world testing—but they catch logic mistakes long before iron and wire are on the line.

## Reference

- Patricio Martínez, C. Á. (2020). *Implementación de un PLC Siemens LOGO en plataforma de aplicaciones IoT* [Undergraduate thesis, Instituto Tecnológico de Ciudad Guzmán / TecNM]. [https://rinacional.tecnm.mx/jspui/bitstream/TecNM/6006/1/15290370%20Electr%c3%b3nica.pdf](https://rinacional.tecnm.mx/jspui/bitstream/TecNM/6006/1/15290370%20Electr%c3%b3nica.pdf)
