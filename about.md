---
layout: default
title: About
permalink: /about/
description: Background, experience, and technical focus areas for Carlos Patricio.
eyebrow: Background
intro: Site Reliability Engineer with experience across AI infrastructure, Linux systems, hardware validation, and automation for complex engineering environments.
---

<div class="swiss-split">
  <section class="swiss-sidebar about-sidebar">
    <div class="about-sidebar-top">
      <div class="sidebar-head">
        <div class="eyebrow-row">
          <span class="signal-mark" aria-hidden="true"></span>
          <span class="eyebrow-label">BACKGROUND</span>
        </div>
        <h1 class="page-title">About</h1>
      </div>
      <p class="sidebar-lead">
        Site Reliability Engineer with experience across AI infrastructure, Linux systems, hardware validation, and automation for complex engineering environments.
      </p>
      <p class="sidebar-copy">
        I work on reliability problems that sit between infrastructure, operations, and physical systems—improving failure handling, tightening feedback loops, and building tooling that makes both debugging and daily execution less fragile.
      </p>
    </div>
    <dl class="spec-dl about-spec-dl">
      <div class="spec-row">
        <dt class="spec-key">EDUCATION</dt>
        <dd class="spec-val">Electronics Engineer · ITCG</dd>
      </div>
      <div class="spec-row">
        <dt class="spec-key">DEGREE YEARS</dt>
        <dd class="spec-val spec-val-mono tabular-nums">2015 – 2020</dd>
      </div>
      <div class="spec-row">
        <dt class="spec-key">LOCATION</dt>
        <dd class="spec-val spec-val-mono">{{ site.location | default: 'ZAPOPAN, MX' | upcase }}</dd>
      </div>
    </dl>
  </section>
  <section class="swiss-content">
    <div class="band-header">
      <span class="band-label">EXPERIENCE // TIMELINE</span>
      <span class="band-meta tabular-nums">2020 – PRESENT</span>
    </div>
    <div class="experience-list">
      <article class="experience-item" aria-labelledby="oracle-role">
        <header class="experience-header">
          <div class="experience-title-row">
            <h2 id="oracle-role" class="experience-company">Oracle</h2>
            <span class="experience-badge">CURRENT ROLE</span>
          </div>
          <div class="experience-meta-row">
            <span class="experience-role">Site Reliability Engineer · Zapopan, Jalisco, MX</span>
            <span class="experience-dates tabular-nums">Jul 2025 – Present</span>
          </div>
        </header>
        <ul class="experience-bullets">
          <li>Support site reliability efforts for infrastructure tied to demanding AI and platform workloads.</li>
          <li>Focus on system stability, operational readiness, and efficient troubleshooting across Linux-based environments.</li>
          <li>Contribute to validation and optimization work where infrastructure and hardware concerns overlap.</li>
        </ul>
      </article>
      <article class="experience-item">
        <header class="experience-header">
          <div class="experience-title-row">
            <h2 class="experience-company">Intel Labs</h2>
          </div>
          <div class="experience-meta-row">
            <span class="experience-role">System Validation Engineer · Zapopan, Jalisco, MX</span>
            <span class="experience-dates tabular-nums">Feb 2023 – Jul 2025</span>
          </div>
        </header>
        <ul class="experience-bullets">
          <li>Contributed to the development and validation of large-scale neuromorphic systems, including work related to Hala Point.</li>
          <li>Built automation tooling for Loihi 2 validation flows to improve repeatability and reduce manual effort.</li>
          <li>Supported hardware bring-up, debugging, and system integration across electrical, mechanical, and software boundaries.</li>
          <li>Produced technical documentation and validation plans to keep execution aligned across teams.</li>
        </ul>
      </article>
      <article class="experience-item">
        <header class="experience-header">
          <div class="experience-title-row">
            <h2 class="experience-company">Intel Corporation</h2>
          </div>
          <div class="experience-meta-row">
            <span class="experience-role">Electrical Validation Engineer · Zapopan, Jalisco, MX</span>
            <span class="experience-dates tabular-nums">Aug 2021 – Jan 2023</span>
          </div>
        </header>
        <ul class="experience-bullets">
          <li>Led the development of a Python-based tracking interface that moved lab data handling from local spreadsheets to a cloud-backed workflow.</li>
          <li>Validated critical platform interfaces including USB3, SATA, PCIe, OPIO, and DMI.</li>
          <li>Performed equipment calibration, system enabling, and debug work to maintain accurate test execution.</li>
        </ul>
      </article>
      <article class="experience-item">
        <header class="experience-header">
          <div class="experience-title-row">
            <h2 class="experience-company">Arizlu</h2>
          </div>
          <div class="experience-meta-row">
            <span class="experience-role">Electrical Maintenance Engineer · Guadalajara, Jalisco, MX</span>
            <span class="experience-dates tabular-nums">Oct 2020 – Jul 2021</span>
          </div>
        </header>
        <ul class="experience-bullets">
          <li>Reduced electrical incidents in key machinery by introducing a preventive maintenance plan.</li>
          <li>Lowered maintenance costs by helping establish an internal repair workflow.</li>
          <li>Led machine installation work and resolved production issues with a strong hands-on troubleshooting focus.</li>
        </ul>
      </article>
      <article class="experience-item">
        <header class="experience-header">
          <div class="experience-title-row">
            <h2 class="experience-company">TunaShields</h2>
          </div>
          <div class="experience-meta-row">
            <span class="experience-role">Electronics Engineer Intern · Colima, Colima, MX</span>
            <span class="experience-dates tabular-nums">Feb 2020 – Jun 2020</span>
          </div>
        </header>
        <ul class="experience-bullets">
          <li>Designed PCB layouts in Altium Designer for protocol-conversion hardware.</li>
          <li>Built a Raspberry Pi-based gateway for industrial controller communication using Modbus TCP/IP and S7.</li>
          <li>Implemented local and cloud monitoring paths with Node-RED, MQTT, and Ubidots.</li>
        </ul>
      </article>
    </div>
    <div class="band-header band-header-bordered">
      <span class="band-label">SELECTED PROJECTS // CASE STUDIES</span>
      <span class="band-meta tabular-nums">02 ENTRIES</span>
    </div>
    <div class="projects-grid">
      <article class="project-cell" aria-labelledby="lab-data-project">
        <span class="project-org">INTEL CORPORATION</span>
        <h3 id="lab-data-project" class="project-title">Lab data tracking</h3>
        <dl class="project-dl">
          <dt>PROBLEM</dt>
          <dd>Lab data was managed in local spreadsheets.</dd>
          <dt>ACTION</dt>
          <dd>Led development of a Python-based tracking interface.</dd>
          <dt>RESULT</dt>
          <dd>Moved lab data handling from local spreadsheets to a cloud-backed workflow.</dd>
        </dl>
      </article>
      <article class="project-cell" aria-labelledby="gateway-project">
        <span class="project-org">TUNASHIELDS</span>
        <h3 id="gateway-project" class="project-title">Industrial monitoring gateway</h3>
        <dl class="project-dl">
          <dt>PROBLEM</dt>
          <dd>Connect industrial controllers to local and cloud monitoring.</dd>
          <dt>ACTION</dt>
          <dd>Built a Raspberry Pi gateway using Modbus TCP/IP and S7, with Node-RED, MQTT, and Ubidots for monitoring.</dd>
          <dt>RESULT</dt>
          <dd>Implemented controller communication and both local and cloud monitoring paths.</dd>
        </dl>
      </article>
    </div>
    <div class="band-header band-header-bordered">
      <span class="band-label">SKILLS // TECHNICAL MATRIX</span>
      <span class="band-meta tabular-nums">04 AREAS</span>
    </div>
    <div class="skills-matrix">
      <section class="skill-cell" aria-labelledby="skills-systems">
        <h3 id="skills-systems" class="skill-heading">Systems</h3>
        <ul class="skill-list">
          <li>Linux systems and troubleshooting</li>
          <li>Hardware bring-up and system validation</li>
          <li>Loihi 2 validation workflows</li>
        </ul>
      </section>
      <section class="skill-cell" aria-labelledby="skills-automation">
        <h3 id="skills-automation" class="skill-heading">Automation</h3>
        <ul class="skill-list">
          <li>Python and Bash</li>
          <li>Git and CI/CD workflows</li>
          <li>Node-RED</li>
        </ul>
      </section>
      <section class="skill-cell" aria-labelledby="skills-infrastructure">
        <h3 id="skills-infrastructure" class="skill-heading">Infrastructure</h3>
        <ul class="skill-list">
          <li>AI infrastructure reliability</li>
          <li>Raspberry Pi gateways</li>
          <li>Modbus TCP/IP, S7, and MQTT</li>
          <li>Ubidots monitoring</li>
        </ul>
      </section>
      <section class="skill-cell" aria-labelledby="skills-hardware">
        <h3 id="skills-hardware" class="skill-heading">Hardware</h3>
        <ul class="skill-list">
          <li>PCB design in Altium Designer</li>
          <li>USB3, SATA, PCIe, OPIO, and DMI validation</li>
          <li>Oscilloscopes and logic analyzers</li>
        </ul>
      </section>
    </div>
  </section>
</div>
