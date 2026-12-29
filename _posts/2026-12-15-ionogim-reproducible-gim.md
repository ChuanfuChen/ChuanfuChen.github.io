---
layout: post
lang: en
locale: en
lang_ref: 2026-12-15-ionogim-reproducible-gim
title: "ionogim: Turning a GIM Workflow into Reproducible Code"
date: 2026-12-15 09:00:00 +0800
description: "The ionogim project and why research code should make every processing choice inspectable."
tags: [ionogim, GIM, reproducibility, python]
categories: [tooling]
toc:
  beginning: false
---

This is a focused note from the research and learning archive.

> **One idea:** A GIM product is only as reproducible as the geometry, cleaning, regularization and output choices behind it.

In December 2026, I published ionogim, an independent Python implementation of a single-shell global ionospheric TEC mapping workflow. The project connects directly to the earlier BDGIM, NeQuickG and GEC work. Its purpose is not to replace every operational service, but to make the mapping pipeline explicit, testable and easier to adapt to new data or teaching examples.

## Why it matters

Reproducibility is a scientific feature. When the processing chain is documented and testable, other researchers can understand which choices affect the final map and can extend the method safely.

Related: [Read more on this site](/projects/ionogim/) · [Publications](/publications/) · [Projects](/projects/)
