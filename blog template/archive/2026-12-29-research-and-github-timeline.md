---
layout: post
title: "From BDGIM Tests to Local-First Tools: A Timeline of Papers and GitHub Projects"
date: 2026-12-29 12:00:00 +0800
description: "A chronological research note connecting the 2019–2026 ionosphere, GNSS and space-physics papers with the public GitHub releases — and the questions that moved from observations to reproducible tools."
tags: [research-notes, GNSS, ionosphere, open-source, timeline]
categories: [research-notes]
thumbnail: assets/img/publication_preview/2025-paper-GEC.png
toc:
  beginning: true
---

This post is a route map rather than a project manual. The [Projects](/projects/) pages explain what each tool does, how it is installed and where its limits are; this note instead follows the chronological thread behind the publications and the public GitHub work.

The two tracks are easier to read together:

1. **The research track** moved from testing operational ionospheric models, to comparing TEC/GEC representations, to examining wideband GNSS signals and, more recently, to collaborative space-physics studies.
2. **The tool track** in December 2026 moved from making local notes and file previews more usable, back to the research core with `ionogim`.

Dates below use publication metadata, conference proceedings or public GitHub repository metadata. When only the year is available in the bibliography, no month is inferred.

## Timeline at a glance

<div class="table-responsive" markdown="1">

| Date | Track | Milestone | Thread it continues |
| --- | --- | --- | --- |
| 2019 | Conference paper | [“My vision of modern Chinese education”](https://lomonosov-msu.ru/archive/Lomonosov_2019/data/16817/92850_uid338870_report.pdf), Lomonosov 2019 | An early conference record; it is an education paper rather than an ionosphere study. |
| 2020 | Conference paper | [BDGIM testing at mid-latitudes from a single GNSS receiver](/publications/), Lomonosov 2020 | The first ionospheric-model question in this timeline: how well does BDGIM perform with limited receiver data? |
| 2022 | Conference paper | [BDGIM ionospheric-delay testing in the China region](https://doi.org/10.21046/20DZZconf-2022a), 20th Remote Sensing Conference | The regional-validation stage: model behaviour is tested outside the conditions where it was developed. |
| 2023-05-15 | Journal paper | [Nine ionospheric models compared in TEC and positioning domains](https://doi.org/10.3390/s23104773), *Sensors* | The question expands from one model to a multi-model benchmark: TEC agreement does not automatically imply positioning accuracy. |
| 2024-05-27–31 | Conference | [PROGNOZ-2024](http://scidep.phys.msu.ru/konf.html), Moscow | GEC representation in BDGIM and NeQuickG becomes the focus. |
| 2024 | Seminar | Ionospheric Radio Sounding seminar, SB RAS | Continued comparison of GEC in NeQuickG, BDGIM and global ionospheric models. |
| 2024 | Industry summit | HUAWEI Device Algorithm Summit 2024, Moscow | GNSS, ionospheric tomography, disturbances and positioning are connected to device-algorithm questions. |
| 2024-10-08 | Journal paper | [Galileo and BeiDou AltBOC signals for ionospheric TEC studies](https://doi.org/10.3390/s24196472), *Sensors* | The work moves from model outputs to the measurement signal itself. |
| 2025-01 | Journal paper | [GEC representation in Klobuchar, BDGIM and NeQuickG](https://doi.org/10.30898/1684-1719.2025.1.4), *Journal of Radio Electronics* | A journal-length synthesis of the operational-model/GEC line. |
| 2025 | Seminar | [GNSS AltBOC signals and TEC studies](https://seminar.pgia.ru/archive/2025/Abstracts_2025.pdf), Physics of Auroral Phenomena, Apatity | The AltBOC result is presented in the broader auroral and ionospheric-physics community. |
| 2025-10-06 | GitHub repository | [`ChuanfuChen.github.io`](https://github.com/ChuanfuChen/ChuanfuChen.github.io) created | The personal site repository is opened; the current al-folio content, publications and project pages are assembled later, especially in December 2026. |
| 2026-06-11 | Journal paper | [Pickup-ion beam instabilities upstream of Mars](https://doi.org/10.3847/1538-4357/ae6a88), *The Astrophysical Journal* | A co-authored extension into solar-wind–planet interaction and kinetic instabilities. |
| 2026-08-13 | Journal paper | [Fine-scale undulations at the low-to-midlatitude magnetopause](https://doi.org/10.1029/2026JA035211), *JGR: Space Physics* | A co-authored magnetospheric observation and analysis collaboration. |
| 2026-11-17–19 | Conference paper | [Mesoscale waves in the ionosphere from Swarm and CSES](https://ifaran.ru/storage/app/media/science/conferences/Obukhov%202026/Abstract_Obukhov_.pdf), Obukhov 2026 | Returns to ionospheric waves, now using multi-mission satellite observations. |
| 2026-12-01 | GitHub project | [ICNS Preview](/projects/obsidian-icns-preview/) and [iWork Preview](/projects/obsidian-iwork-preview/) | First public December releases in the Obsidian tooling sprint: make Apple icon and office-document formats visible inside the vault. |
| 2026-12-07 | GitHub project | [Code Studio](/projects/code-studio/) | A broader code/preview/execution workspace for files that Obsidian otherwise treats as attachments. |
| 2026-12-08 | GitHub project | [HEIC Image Preview](/projects/obsidian-heic-preview/) | Local offline decoding of HEIC/HEIF images through a bundled WebAssembly decoder. |
| 2026-12-15 | GitHub project | [ionogim](/projects/ionogim/) | The tool track returns to GNSS research: an independent single-shell global ionospheric TEC mapping implementation. |

</div>

## 1. 2019–2022: from a single receiver to regional model tests

The earliest dated conference item on the current site is the 2019 Lomonosov paper on modern Chinese education. It is not part of the ionospheric-model sequence, but it marks the beginning of the conference-record trail in Moscow.

The research thread becomes explicit in 2020 with the BDGIM study at middle latitudes using data from a single GNSS receiver. The practical question was already the one that would recur later: **how much can an operational ionospheric model tell us when the observation network is limited?**

The 2022 remote-sensing paper moved that question to the China region. Regional testing matters because an empirical or operational model can perform differently in different latitude bands, geomagnetic conditions and receiver environments. A model that looks acceptable in global averages may still show systematic regional bias in TEC or in positioning corrections.

This early stage therefore established a recurring method:

- choose an operational model;
- compare it with GNSS-derived ionospheric observations;
- examine the region and conditions where the mismatch appears;
- separate model error from measurement noise and geometry effects.

## 2. 2023–2024: TEC, GEC and positioning are different questions

The 2023 *Sensors* paper was a multi-model comparison involving Klobuchar, NeQuickG, BDGIM, GLONASS, IRI variants, NeQuick2 and GEMTEC. Its importance in this timeline is not simply the number of models compared. It made the distinction between **TEC-domain agreement** and **positioning-domain performance** explicit: a model can reproduce broad ionospheric structure while still producing different errors when used in a navigation solution.

The 2024 PROGNOZ and Ionospheric Radio Sounding contributions then focused on **global electron content (GEC)**. TEC is the electron content along a ray path; GEC is a global aggregate and is useful for describing the state of the ionosphere as a system. The shift from TEC to GEC reflects a move from point-by-point correction to global model representation:

- TEC asks how well a ray path or station view is represented.
- GEC asks how well the global electron reservoir and its temporal evolution are represented.
- Positioning asks how those differences propagate into range and position errors.

The Huawei Summit 2024 contribution connected the same subject to device-algorithm and practical GNSS scenarios: ionospheric tomography, natural and artificial disturbances, and their influence on GNSS and positioning.

## 3. 2024–2025: the signal becomes part of the problem

The October 2024 *Sensors* paper on Galileo E5 and BeiDou B2 AltBOC signals opened a complementary direction. Instead of only asking how well a model represents TEC, it asked whether a wider-band GNSS signal could provide a cleaner TEC observation in the first place.

AltBOC is relevant because the wider bandwidth and specific modulation structure affect code noise, multipath behaviour and the combination of signal components. The paper examined the perspectives of these signals for ionospheric TEC studies, and the 2025 Apatity seminar contribution continued that discussion with the auroral-physics community.

At the same time, the January 2025 *Journal of Radio Electronics* paper returned to the operational-model line with a journal article on GEC representation in Klobuchar, BDGIM and NeQuickG. Taken together, the 2024–2025 work forms a useful loop:

1. operational models provide ionospheric corrections;
2. GEC provides a global diagnostic of their behaviour;
3. advanced signals can improve the observations used to evaluate or constrain those models.

## 4. 2026: broader space-physics collaborations

The 2026 publications broaden the scope beyond the core GNSS-ionosphere programme.

- The June *Astrophysical Journal* paper analyses solar-wind parameter effects on pickup-ion beam instabilities upstream of Mars.
- The August *JGR: Space Physics* paper examines fine-scale undulations at the low-to-midlatitude magnetopause.
- The November Obukhov conference abstract returns to ionospheric waves, using Swarm and CSES data to study mesoscale waves.

These are collaborative papers rather than a single linear thesis. They nevertheless share a space-physics style of reasoning: identify the relevant physical process, use observations or linear analysis to constrain it, and distinguish large-scale forcing from fine-scale variability.

## 5. December 2026: the GitHub work follows the workflow

The public GitHub activity in December is clustered and should not be read as a sudden change of research direction. It is better understood as a tool-building phase that sat alongside the paper and website work.

### Local knowledge tools: December 1–8

The first public projects in the December sprint addressed the friction caused by file formats that Obsidian does not understand natively:

- **ICNS Preview** and **iWork Preview** made macOS icon containers and Pages/Numbers/Keynote documents inspectable inside the vault.
- **Code Studio** extended that idea to code, notebooks, bibliographies, mail, saved pages and in-place execution.
- **HEIC Image Preview** added fully local decoding for iPhone and camera images.

The common design choice was local-first operation: files stay in the vault, decoding or parsing happens on the machine, and the tool does not depend on an external conversion service. The detailed feature lists and installation notes are on the individual [Projects](/projects/) pages, so they are not repeated here.

### Research infrastructure: December 15

`ionogim` is the point where the tool track reconnects directly with the research track. It is an independent Python implementation of a single-shell global ionospheric TEC mapping pipeline, following the phase-difference GIM line of work associated with Artem Padokhin and co-authors at Moscow State University.

Its position in the timeline matters. The earlier papers evaluated models and signals; `ionogim` turns part of the mapping workflow into a documented, testable and reproducible codebase. It is not a replacement for the scientific questions in the papers. It is infrastructure for asking those questions again with new data, different settings and explicit diagnostics.

The reference forks of `mosgim2` and `tec-suite` were useful reading material, but they are not original releases from this site; the project page records the clean-room and licensing boundary.

## 6. The thread connecting papers and code

Three ideas run through the whole timeline.

**First, measurements and models are two sides of the same problem.** BDGIM and NeQuickG are models; GNSS TEC, GEC and AltBOC measurements are the evidence used to evaluate and improve them.

**Second, reproducibility becomes more valuable as the workflow grows.** A conference result may fit in a table or figure, but a global mapping pipeline involves geometry, orbits, coordinate frames, arc cleaning, regularisation, diagnostics and output files. Code makes those choices inspectable.

**Third, tools should state their boundaries.** The Obsidian plugins are deliberately local and format-specific; `ionogim` is deliberately narrow at its first stage. Honest limits are more useful than a broad but unreliable claim of completeness.

## Reading path

If you are new to the research thread, start with the [publications page](/publications/) and the 2024 AltBOC paper, then read the 2025 GEC paper. If you are more interested in the software, start with the [projects page](/projects/) and then the [`ionogim` repository](https://github.com/ChuanfuChen/ionogim). The two routes meet in the same place: better observations, clearer models and reproducible analysis.

---

## 中文导读

这篇文章按时间线把 **2019–2026 年的论文/会议报告** 与 **2025–2026 年的公开 GitHub 项目** 串起来。

主线可以概括为三步：

1. **模型评估**：从单站 BDGIM 测试、中国区域验证，扩展到 Klobuchar、NeQuickG、BDGIM、IRI 等模型在 TEC、GEC 和定位领域的比较。
2. **观测信号与全球量**：2024–2025 年的 AltBOC 研究关注宽带 GNSS 信号对 TEC 观测噪声的改善；GEC 论文则关注全球电子含量在业务模型中的表达。
3. **工具化与更宽的空间物理合作**：2026 年合作论文延伸到火星上游离子束不稳定性、磁层顶起伏和电离层中尺度波动；12 月的 GitHub 项目先解决 Obsidian 本地文件与代码工作流，再通过 `ionogim` 回到全球电离层 TEC 建模范式。

项目功能、安装方式和限制仍以 [Projects 页面](/projects/) 为准；本文只解释时间顺序、问题演进以及论文和代码之间的关联，避免重复项目说明。
