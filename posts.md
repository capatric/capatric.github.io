---
layout: default
title: Posts
permalink: /posts/
description: Projects, opinions, and engineering notes by Carlos Patricio.
eyebrow: Writing
intro: Projects, opinions, and notes on engineering.
---
{%- assign total_posts = site.posts | size -%}
<div class="swiss-split">
  <section class="swiss-sidebar posts-sidebar">
    <div class="sidebar-head">
      <div class="eyebrow-row">
        <span class="signal-mark" aria-hidden="true"></span>
        <span class="eyebrow-label">WRITING</span>
      </div>
      <h1 class="page-title">Posts</h1>
    </div>
    <p class="sidebar-lead sidebar-lead-muted">
      Projects, opinions, and notes on engineering.
    </p>
    <div class="filter-block">
      <span class="filter-label">FILTER BY TOPIC</span>
      <div class="filter-chips" role="group" aria-label="Filter posts by topic">
        <button data-filter="all" aria-pressed="true" type="button" class="filter-chip is-active">All</button>
        <button data-filter="hardware" aria-pressed="false" type="button" class="filter-chip">Hardware</button>
        <button data-filter="iot" aria-pressed="false" type="button" class="filter-chip">IoT</button>
        <button data-filter="systems" aria-pressed="false" type="button" class="filter-chip">Systems</button>
      </div>
    </div>
  </section>
  <section aria-label="Post list" class="swiss-content">
    <div class="band-header">
      <span class="band-label tabular-nums" id="archive-count">ARCHIVE // {% if total_posts < 10 %}0{% endif %}{{ total_posts }} ENTRIES</span>
      <span class="band-meta tabular-nums">2020</span>
    </div>
    <div class="post-index" id="post-list">
      {%- for post in site.posts -%}
      {%- assign post_cat = post.category | default: 'systems' | downcase -%}
      <article data-category="{{ post_cat }}" class="post-item">
        <a href="{{ post.url | relative_url }}" class="post-item-link">
          <div class="post-item-meta-mobile">
            <span class="post-index-num tabular-nums{% if forloop.first %} is-first{% endif %}">{% if forloop.index < 10 %}0{% endif %}{{ forloop.index }}</span>
            <span class="post-item-date tabular-nums">{{ post.date | date: '%Y-%m-%d' }} · {{ post_cat | upcase }}</span>
          </div>
          <span class="post-index-num post-index-num-desktop tabular-nums{% if forloop.first %} is-first{% endif %}">{% if forloop.index < 10 %}0{% endif %}{{ forloop.index }}</span>
          <div class="post-item-body">
            <span class="post-item-date post-item-date-desktop tabular-nums">{{ post.date | date: '%Y-%m-%d' }} · {{ post_cat | upcase }}</span>
            <h2 class="post-item-title">{{ post.title }}</h2>
            <p class="post-item-excerpt">{{ post.excerpt | strip_html }}</p>
          </div>
        </a>
      </article>
      {%- else -%}
      <div class="posts-empty">
        <p>No posts published yet. <a href="{{ '/' | relative_url }}" class="spec-signal-link">Return home →</a></p>
      </div>
      {%- endfor -%}
      <div class="posts-empty" id="posts-empty" hidden>
        <p>No entries match this topic filter.</p>
      </div>
    </div>
  </section>
</div>
<script>
(function () {
  var chips = document.querySelectorAll('.filter-chip');
  var items = document.querySelectorAll('.post-item');
  var countEl = document.getElementById('archive-count');
  var emptyEl = document.getElementById('posts-empty');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var activeFilter = chip.getAttribute('data-filter');
      var visibleCount = 0;
      chips.forEach(function (c) {
        var isActive = c === chip;
        c.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        c.classList.toggle('is-active', isActive);
      });
      items.forEach(function (item) {
        var cat = item.getAttribute('data-category');
        var show = activeFilter === 'all' || cat === activeFilter;
        item.hidden = !show;
        if (show) visibleCount++;
      });
      if (countEl) {
        var padded = visibleCount < 10 ? '0' + visibleCount : String(visibleCount);
        var label = visibleCount === 1 ? 'ENTRY' : 'ENTRIES';
        countEl.textContent = 'ARCHIVE // ' + padded + ' ' + label;
      }
      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
      }
    });
  });
})();
</script>
