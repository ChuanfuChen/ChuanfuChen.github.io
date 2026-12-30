---
layout: post
lang: zh
locale: zh
lang_ref: 2026-12-15-ionogim-reproducible-gim
title: ionogim：将 GIM 工作流程转变为可重现的代码
date: 2026-12-15 09:00:00 +0800
description: ionogim 项目以及为什么研究代码应该使每个处理选择都可检查。
tags:
- ionogim
- GIM
- reproducibility
- python
categories:
- tooling
toc:
  beginning: false
permalink: /zh/blog/:year/ionogim-reproducible-gim/
---

这是研究和学习档案中的重点注释。

> **一个想法：** GIM 产品的可重复性取决于其背后的几何形状、清理、正则化和输出选择。

2026 年 12 月，我发布了 ionogim，这是单壳全球电离层 TEC 测绘工作流程的独立 Python 实现。该项目直接连接到早期的 BDGIM、NeQuickG 和 GEC 工作。其目的不是取代所有运营服务，而是使映射管道变得明确、可测试并且更容易适应新数据或教学示例。

## 为什么这很重要

可重复性是一个科学特征。当处理链被记录下来并可测试时，其他研究人员就可以了解哪些选择会影响最终的图谱，并可以安全地扩展该方法。

**要点：** ionogim 把全球电离层 TEC 建模流程代码化，重点是让几何、清洗、正则化和输出选择可检查、可复现。

相关：[在此网站上阅读更多内容](/zh/projects/ionogim/) · [出版物](/publications/) · [项目](/zh/projects/)
