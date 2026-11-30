---
layout: default
title: Home
description: Carlos Patricio builds reliable AI infrastructure and Linux automation for cloud and hardware-heavy environments.
---

<header class="hero">
  <p class="eyebrow">Site Reliability Engineer</p>
  <h1>Carlos Patricio</h1>
  <p class="lead">Ensuring the reliability of AI infrastructure.</p>
  <p>I am an Electronics Engineer and Site Reliability Engineer at Oracle. I specialize in cloud infrastructure, Linux systems, and hardware automation.</p>
  <div class="hero-actions">
    <a class="button button-primary" href="{{ '/about/' | relative_url }}">About me</a>
    <a class="button button-secondary" href="mailto:{{ site.email }}">Get in touch</a>
  </div>
</header>

<section class="home-writing" aria-labelledby="recent-posts">
  <div class="section-heading">
    <h2 id="recent-posts">Posts</h2>
    <p>Projects, opinions, and notes on engineering.</p>
  </div>
  <div class="post-list">
    {% for post in site.posts limit:3 %}
    <article class="post-card">
      <p class="post-meta"><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%B %d, %Y" }}</time></p>
      <h3><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
      {{ post.excerpt | markdownify }}
    </article>
    {% else %}
    <p>No posts published yet.</p>
    {% endfor %}
  </div>
  <p class="archive-link"><a href="{{ '/posts/' | relative_url }}">All posts &rarr;</a></p>
</section>
