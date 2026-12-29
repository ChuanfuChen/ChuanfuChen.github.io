---
layout: post
lang: zh
locale: zh
lang_ref: 2023-05-15-nine-models-tce-positioning
title: TEC协议不保证定位精度
date: 2023-05-15 09:00:00 +0800
description: 2023 Sensors 期刊对 TEC 和定位领域的九个电离层模型进行了比较。
tags:
- TEC
- positioning
- models
- Sensors
categories:
- research-notes
thumbnail: assets/img/publication_preview/2023-paper-TEC.png
toc:
  beginning: false
permalink: /zh/blog/:year/nine-models-tce-positioning/
---

这是研究和学习档案中的重点注释。

> **一个想法：** 模型可以很好地再现 TEC，并且仍然会产生不同的定位误差，因为导航解决方案取决于几何结构和误差传播。

2023 年发表于 Sensors 期刊的论文在总电子含量和定位域方面比较了 Klobuchar、NeQuickG、BDGIM、GLONASS、IRI-2016、IRI-2012、IRI-Plas、NeQuick2 和 GEMTEC。我是这项国际合作的合著者。核心教训是模型评估不能停留在 TEC 统计数据上：相同的电离层误差进入伪距和载波相位处理的方式不同，具体取决于卫星几何结构、接收器处理和定位方法。

## 为什么这很重要

始终在使用其输出的领域中评估模型。 TEC 偏差、垂直映射误差和位置误差是相关的，但它们不是可互换的指标。

**要点：** 九种模型对比的核心启示是：TEC 吻合不等于定位精度必然提升，误差会经过几何和定位算法传播。

相关：[在此网站上阅读更多内容](https://doi.org/10.3390/s23104773) · [出版物](/publications/) · [项目](/projects/)
