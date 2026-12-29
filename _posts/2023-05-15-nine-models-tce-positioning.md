---
layout: post
lang: en
locale: en
lang_ref: 2023-05-15-nine-models-tce-positioning
title: "TEC Agreement Does Not Guarantee Positioning Accuracy"
date: 2023-05-15 09:00:00 +0800
description: "The 2023 Sensors comparison of nine ionospheric models in TEC and positioning domains."
tags: [TEC, positioning, models, Sensors]
categories: [research-notes]
thumbnail: assets/img/publication_preview/2023-paper-TEC.png
toc:
  beginning: false
---

This is a focused note from the research and learning archive.

> **One idea:** A model can reproduce TEC well and still produce a different positioning error because the navigation solution depends on geometry and error propagation.

The 2023 Sensors paper compared Klobuchar, NeQuickG, BDGIM, GLONASS, IRI-2016, IRI-2012, IRI-Plas, NeQuick2 and GEMTEC in both total electron content and positioning domains. I was a co-author in this international collaboration. The central lesson is that model evaluation cannot stop at TEC statistics: the same ionospheric error enters pseudorange and carrier-phase processing differently depending on satellite geometry, receiver processing and the positioning method.

## Why it matters

Always evaluate a model in the domain where its output is used. TEC bias, vertical mapping error and position error are related, but they are not interchangeable metrics.

Related: [Read more on this site](https://doi.org/10.3390/s23104773) · [Publications](/publications/) · [Projects](/projects/)
