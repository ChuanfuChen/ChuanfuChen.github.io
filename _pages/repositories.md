---
layout: page
lang: en
lang_ref: repositories
permalink: /repositories/
title: repositories
description: Local-first tools I write for my own research vault — Obsidian plugins that open the file types Obsidian cannot.
nav: true
nav_order: 4
---

Every tool below started as a file I needed to read inside my own vault and could not: a photo shot on a phone, an application icon, a document exported from Pages, a Python script that opened as an empty tab. Each plugin does its parsing on the local machine — no network requests, no uploads, no telemetry, no external binary. The source is public, the issue trackers are open, and the licences are permissive.

## Plugins

<div class="row row-cols-1 row-cols-md-3">
  {% for repo in site.data.repositories.repositories %}
  <div class="col mb-4">
    <div style="height:100%;display:flex;flex-direction:column;padding:1rem 1.1rem;border:1px solid var(--global-divider-color);border-radius:8px;background:var(--global-card-bg-color);">
      <h3 style="font-size:1.02rem;font-weight:600;margin:0 0 .5rem;">{{ repo.name }}</h3>
      <p style="font-size:.88rem;line-height:1.5;margin:0 0 .75rem;">{{ repo.desc_en }}</p>
      <p style="font-size:.75rem;line-height:1.5;margin:0 0 .9rem;color:var(--global-text-color-light, #828282);">{{ repo.files }} · Obsidian ≥ {{ repo.min_app }} · {{ repo.platform_en }} · {{ repo.license }}</p>
      <p style="margin:auto 0 0;font-size:.82rem;">
        <a href="https://github.com/{{ repo.repo }}" style="color:var(--global-theme-color, #2b6cb0);text-decoration:none;">Source</a>
        <span style="color:var(--global-divider-color, #ddd);margin:0 .5rem;">|</span>
        <a href="https://github.com/{{ repo.repo }}/releases" style="color:var(--global-theme-color, #2b6cb0);text-decoration:none;">Releases</a>
        {% if repo.case_slug %}
        <span style="color:var(--global-divider-color, #ddd);margin:0 .5rem;">|</span>
        <a href="{{ '/projects/' | append: repo.case_slug | append: '/' | lang_url | relative_url }}" style="color:var(--global-theme-color, #2b6cb0);text-decoration:none;">Case study</a>
        {% endif %}
      </p>
    </div>
  </div>
  {% endfor %}
</div>

*Platform notes: the iWork and Code Studio manifests do not set `isDesktopOnly`, but both are designed and tested against the desktop app — and running a script is desktop-only by nature.*

### Install

All four are ordinary community plugins; use whichever route fits your vault.

1. **Community directory** — once listed: *Settings → Community plugins → Browse*, then search the plugin name.
2. **BRAT** (the fastest way to receive updates): install [BRAT](https://github.com/TfTHacker/obsidian42-brat), run *BRAT: Add a beta plugin*, and paste one repository at a time:

```
ChuanfuChen/obsidian-code-studio
ChuanfuChen/obsidian-heic-preview
ChuanfuChen/obsidian-icns-preview
ChuanfuChen/obsidian-iwork-preview
```

3. **Manual** — copy `main.js`, `manifest.json` and `styles.css` (`versions.json` as well for ICNS) from the latest release into `<vault>/.obsidian/plugins/<plugin-id>/`, then reload Obsidian.

The folder name must equal the plugin id: `code-studio`, `heic-image-preview`, `icns-preview`, `iwork-preview`. If two plugins claim the same extension, whichever loads last wins — do not run two preview plugins for the same file type.

### What these tools deliberately do not do

- **HEIC** decodes 8-bit sRGB through libheif compiled to WebAssembly. HDR and 10-bit files are tone-mapped down; the first decode of a 12 MP photo costs roughly 80–150 ms (48 MP: 0.4–1 s), after which it comes from a 192 MB memory cache plus a 512 MB disk cache.
- **ICNS** reads PNG representations only. Icons that store just JPEG 2000 or raw ARGB return an explicit error instead of a wrong picture, and the plugin never writes, extracts or converts files.
- **Code Studio** runs a script only on desktop, after showing you the exact command; it detects no virtualenv, so point the interpreter override at `.venv/bin/python` when one is needed. Its preview pane is read-only by design, and notebooks render the outputs they already contain — no cell is executed.
- **iWork** shows the cover bitmap Apple stores inside the container — usually 724 × 1024, which is the format's ceiling rather than a rendering defect. The plugin resamples up to 3× and sharpens, and switches to vector rendering automatically when a same-named PDF sits next to the document. Body text, formulas and slide pages are private IWA data: not parsed, not editable.

## GitHub

Everything else lives on [github.com/ChuanfuChen](https://github.com/ChuanfuChen). Bug reports, feature requests and pull requests are welcome in each repository's issue tracker; I read all of them.

This site itself is [al-folio](https://github.com/alshedivat/al-folio) on Jekyll, built and deployed by GitHub Actions from [ChuanfuChen/ChuanfuChen.github.io](https://github.com/ChuanfuChen/ChuanfuChen.github.io).
