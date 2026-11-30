---
layout: page
title: Posts
permalink: /posts/
description: Projects, opinions, and engineering notes by Carlos Patricio.
eyebrow: Writing
intro: Projects, opinions, and notes on engineering.
---

<div class="post-list">
{% for post in site.posts %}
  <article class="post-card">
    <p class="post-meta">{{ post.date | date: "%B %d, %Y" }}</p>
    <h2><a href="{{ post.url }}">{{ post.title }}</a></h2>
    {{ post.excerpt | markdownify }}
    <a class="text-link" href="{{ post.url }}">Read post</a>
  </article>
{% else %}
  <p>No posts published yet. <a href="{{ '/' | relative_url }}">Return home</a>.</p>
{% endfor %}
</div>
