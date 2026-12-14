---
layout: default
title: Home
description: Carlos Patricio builds reliable AI infrastructure and Linux automation for cloud and hardware environments.
---

<div class="home-grid">
  <section class="hero-band">
    <div class="hero-primary">
      <div class="eyebrow-row">
        <span class="signal-mark" aria-hidden="true"></span>
        <span class="eyebrow-label">ELECTRONICS ENGINEER · SITE RELIABILITY ENGINEER AT ORACLE</span>
      </div>
      <h1 class="hero-title">{{ site.title }}</h1>
      <p class="hero-subtitle">Building reliable AI infrastructure.</p>
    </div>
    <div class="hero-focus-desktop">
      <span class="hero-focus-list">
        CLOUD INFRASTRUCTURE<br>
        LINUX SYSTEMS<br>
        HARDWARE AUTOMATION
      </span>
    </div>
  </section>
  <section class="home-split">
    <div class="home-summary-cell">
      <p class="home-summary-text">
        I am an Electronics Engineer currently working as Site Reliability Engineer at Oracle. I work on reliability problems where cloud infrastructure, Linux operations, and physical hardware meet.
      </p>
      <div class="home-actions">
        <a href="{{ '/about/' | relative_url }}" class="btn-signal">
          <span>About me</span>
          <span aria-hidden="true">→</span>
        </a>
        <a href="mailto:{{ site.email }}" class="btn-outline">
          Get in touch
        </a>
      </div>
    </div>
    <div class="home-spec-cell">
      <div class="band-header home-spec-mobile-band">
        <span class="band-label">SPEC // OVERVIEW</span>
        <span class="band-meta">{{ site.location | default: 'ZAPOPAN, MX' | upcase }}</span>
      </div>
      <dl class="spec-dl home-spec-dl">
        <div class="spec-row">
          <dt class="spec-key">ROLE</dt>
          <dd class="spec-val">SRE at Oracle</dd>
        </div>
        <div class="spec-row">
          <dt class="spec-key">PREVIOUSLY</dt>
          <dd class="spec-val">Intel Labs · Validation</dd>
        </div>
        <div class="spec-row spec-row-mobile-only">
          <dt class="spec-key">FOCUS</dt>
          <dd class="spec-val spec-val-mono">CLOUD · LINUX · HARDWARE</dd>
        </div>
        <div class="spec-row">
          <dt class="spec-key">WRITING</dt>
          <dd class="spec-val spec-val-mono">
            <a href="{{ '/posts/' | relative_url }}" class="spec-signal-link">03 / POSTS →</a>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</div>
