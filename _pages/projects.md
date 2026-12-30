---
layout: page
lang: en
lang_ref: projects
title: projects
permalink: /projects/
description: "Trilingual gallery of Chuanfu Chen's research grants and projects (RSF/RFBR/MSU), CSC scholarship, Huawei RRI collaboration, MSU ionosphere facilities, open-source software and Obsidian plugins."
nav: true
nav_order: 3
display_categories: [grants, fellowships, industry, facilities, software, obsidian]
horizontal: false
---

<!-- pages/projects.md -->
{% assign page_lang = page.lang | default: site.lang | default: 'en' %}
<p class="lead">A case-study showroom of the research programs, grants, fellowships, industry collaboration and shared infrastructure I have worked with — alongside the open-source research software and Obsidian plugins I build. Every card opens the case study in the language of this page; use the language switcher in the top-right navigation to move between English, 中文 and Русский. Each write-up includes figures, my role and official record links. The code itself lives on the compact <a href="{{ '/repositories/' | lang_url | relative_url }}">Repositories index</a> with versions, releases and install commands: this gallery is the story and the results behind the code, while the index is the shelf and the installation manual.</p>

<div class="proj-cat-chips mb-4">
  {% for category in page.display_categories %}
    {% assign cat_label = site.data.translations.project_categories[category][page_lang] | default: site.data.translations.project_categories[category].en | default: category %}
    <a class="btn btn-outline-secondary btn-sm m-1" href="#{{ category }}">{{ cat_label }}</a>
  {% endfor %}
</div>

<div class="projects">
{% if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {% for category in page.display_categories %}
  <a id="{{ category }}" href=".#{{ category }}" style="scroll-margin-top: 84px;">
    <h2 class="category">{{ site.data.translations.project_categories[category][page_lang] | default: site.data.translations.project_categories[category].en | default: category }}</h2>
  </a>
  {% assign categorized_projects = site.projects | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  <!-- Generate cards for each project -->
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}

{% else %}

<!-- Display projects without categories -->

{% assign sorted_projects = site.projects | sort: "importance" %}

  <!-- Generate cards for each project -->

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>

  {% else %}

  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endif %}
</div>
