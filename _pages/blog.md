---
layout: default
lang: en
lang_ref: blog
permalink: /blog/
title: blog
nav: true
nav_order: 1
blog_base: /blog/
enable_archive_links: true
blog_name: Research Notes
blog_description: Focused notes on ionosphere, GNSS signal processing, TEC/GEC modeling, research training and local-first research tools
display_tags: ["BDGIM", "GNSS", "TEC", "GEC", "AltBOC", "ionosphere"]
display_categories: ["research-notes", "education", "career-notes", "tooling"]
pagination:
  enabled: true
  collection: posts
  locale: en
  per_page: 5
  permalink: /page/:num/
  sort_field: date
  sort_reverse: true
  trail:
    before: 5
    after: 5
---

{% include blog_post_list.liquid %}
