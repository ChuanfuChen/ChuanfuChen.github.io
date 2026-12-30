---
layout: page
title: Проекты
permalink: /ru/projects/
lang: ru
lang_ref: projects
description: "Исследовательские проекты и открытые разработки в области моделирования ионосферы и GNSS: гранты РНФ/РФФИ, стипендия CSC, сотрудничество с Huawei RRI, ионосферная исследовательская инфраструктура, открытое ПО и плагины Obsidian."
nav: true
nav_order: 3
display_categories: [grants, fellowships, industry, facilities, software, obsidian]
horizontal: false
---

<!-- pages/projects.md -->
{% assign page_lang = page.lang | default: site.lang | default: 'en' %}
<p class="lead">На странице собраны 13 избранных кейсов: пять исследовательских проектов и грантов (два гранта РНФ, грант РФФИ, госзадание МГУ и стартовый грант ДМОРУ), одна докторантская стипендия CSC, одно индустриальное сотрудничество с Huawei RRI, одна ионосферная исследовательская инфраструктура и пять инструментов с открытым кодом — научный пакет ionogim и четыре плагина Obsidian, включая Code Studio. В каждом кейсе представлены контекст исследования, моя роль, ключевые результаты, иллюстрации и официальные ссылки; исходный код, релизы и инструкции по установке собраны в <a href="{{ '/repositories/' | lang_url | relative_url }}">индексе репозиториев</a>.</p>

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
