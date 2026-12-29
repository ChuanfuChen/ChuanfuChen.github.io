---
layout: default
permalink: /ru/blog/
lang: ru
lang_ref: blog
title: Блог
nav: true
nav_order: 1
blog_base: /ru/blog/
blog_name: Заметки
blog_description: Краткие заметки об ионосфере, обработке сигналов ГНСС, моделировании TEC/GEC, научном становлении и локальных исследовательских инструментах
display_tags: ["BDGIM", "GNSS", "TEC", "GEC", "AltBOC", "ionosphere"]
display_categories: ["research-notes", "education", "career-notes", "tooling"]
pagination:
  enabled: true
  collection: posts
  locale: ru
  per_page: 5
  permalink: /page/:num/
  sort_field: date
  sort_reverse: true
  trail:
    before: 5
    after: 5
---

{% include blog_post_list.liquid %}
