---
layout: page
title: 项目
permalink: /zh/projects/
lang: zh
lang_ref: projects
description: "陈川福的科研项目与开源作品：电离层与 GNSS 建模方向的 RSF/RFBR 基金、CSC 博士奖学金、华为俄罗斯研究院合作、电离层科研平台，以及开源软件与 Obsidian 插件。"
nav: true
nav_order: 3
display_categories: [grants, fellowships, industry, facilities, software, obsidian]
horizontal: false
---

<!-- pages/projects.md -->
{% assign page_lang = page.lang | default: site.lang | default: 'en' %}
<p class="lead">本页收录 13 个代表性案例：5 项科研项目与基金（RSF 2 项，RFBR、莫斯科国立大学国家任务、大连海事大学启动基金各 1 项）、1 项国家留学基金委（CSC）博士奖学金、1 项华为俄罗斯研究院产业合作、1 个电离层科研平台，以及 5 个开源工具：ionogim 科研软件，加上 Code Studio 等 4 个 Obsidian 插件。每个案例包含研究背景、本人角色、关键成果、配图与官方记录；源代码、版本发布与安装命令统一整理在<a href="{{ '/repositories/' | lang_url | relative_url }}">代码仓库索引</a>。</p>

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
