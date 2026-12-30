---
layout: page
title: 项目
permalink: /zh/projects/
lang: zh
lang_ref: projects
description: "陈川福的三语项目展厅：RSF/RFBR/莫斯科大学科研项目与基金、CSC 公派奖学金、华为俄罗斯研究院合作、电离层科研平台、开源软件与 Obsidian 插件。"
nav: true
nav_order: 3
display_categories: [grants, fellowships, industry, facilities, software, obsidian]
horizontal: false
---

<!-- pages/projects.md -->
{% assign page_lang = page.lang | default: site.lang | default: 'en' %}
<p class="lead">这里是我的「作品展厅」：集中展示我参与过的科研项目与基金、奖学金与公派资助、产业合作以及共享科研平台，也包括我开发的开源科研软件与 Obsidian 插件。每张卡片都打开当前语言的案例详情页；如需切换语言，请用右上角导航栏里的语言开关（English / 中文 / Русский）。详情页配有示意图、本人角色与官方记录链接。代码本身则整理在紧凑的<a href="{{ '/repositories/' | lang_url | relative_url }}">代码仓库索引</a>中，包含版本、发布与安装命令——如果说本页是“作品与故事”，仓库索引就是“代码货架与安装手册”。</p>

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
