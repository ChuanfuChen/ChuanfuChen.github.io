---
layout: default
permalink: /zh/blog/
lang: zh
lang_ref: blog
title: 博客
nav: true
nav_order: 1
blog_base: /zh/blog/
blog_name: 科研笔记
blog_description: 关于电离层、GNSS 信号处理、TEC/GEC 建模、科研成长与本地优先研究工具的系列短文
display_tags: ["BDGIM", "GNSS", "TEC", "GEC", "AltBOC", "ionosphere"]
display_categories: ["research-notes", "education", "career-notes", "tooling"]
pagination:
  enabled: true
  collection: posts
  locale: zh
  per_page: 5
  permalink: /page/:num/
  sort_field: date
  sort_reverse: true
  trail:
    before: 5
    after: 5
---

{% include blog_post_list.liquid %}
