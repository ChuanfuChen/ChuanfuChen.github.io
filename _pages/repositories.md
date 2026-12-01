---
layout: page
permalink: /repositories/
title: repositories
description: Local-first tools I write for my own research vault — Obsidian plugins that open the file types Obsidian cannot.
nav: true
nav_order: 4
---

[简体中文](/zh/repositories/)

Every tool below started as a file I needed to read inside my own vault and could not: a photo shot on a phone, an application icon, a document exported from Pages. Each plugin does its parsing on the local machine — no network requests, no uploads, no telemetry, no external binary. The source is public, the issue trackers are open, and the licences are permissive.

## Plugins

<div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% for repo in site.data.repositories.github_repos %}
    {% include repository/repo.liquid repository=repo %}
  {% endfor %}
</div>

### What each one handles

| Plugin | File types | Minimum Obsidian | Platform |
| :-- | :-- | :-- | :-- |
| [HEIC Image Preview](https://github.com/ChuanfuChen/obsidian-heic-preview) | `.heic` `.heif` `.hif` | 1.4.0 | Desktop only |
| [ICNS Preview](https://github.com/ChuanfuChen/obsidian-icns-preview) | `.icns` | 1.5.0 | Desktop only |
| [iWork Preview](https://github.com/ChuanfuChen/obsidian-iwork-preview) | `.pages` `.numbers` `.key` `.keynote` | 1.4.0 | Desktop † |

† The iWork manifest does not set `isDesktopOnly`, but the plugin is designed and tested against the desktop app.

### Install

All three are ordinary community plugins; use whichever route fits your vault.

1. **Community directory** — once listed: *Settings → Community plugins → Browse*, then search the plugin name.
2. **BRAT** (the fastest way to receive updates): install [BRAT](https://github.com/TfTHacker/obsidian42-brat), run *BRAT: Add a beta plugin*, and paste one repository at a time:

```
ChuanfuChen/obsidian-heic-preview
ChuanfuChen/obsidian-icns-preview
ChuanfuChen/obsidian-iwork-preview
```

3. **Manual** — copy `main.js`, `manifest.json` and `styles.css` (`versions.json` as well for ICNS) from the latest release into `<vault>/.obsidian/plugins/<plugin-id>/`, then reload Obsidian.

The folder name must equal the plugin id: `heic-image-preview`, `icns-preview`, `iwork-preview`. If two plugins claim the same extension, whichever loads last wins — do not run two preview plugins for the same file type.

### What these tools deliberately do not do

- **HEIC** decodes 8-bit sRGB through libheif compiled to WebAssembly. HDR and 10-bit files are tone-mapped down; the first decode of a 12 MP photo costs roughly 80–150 ms (48 MP: 0.4–1 s), after which it comes from a 192 MB memory cache plus a 512 MB disk cache.
- **ICNS** reads PNG representations only. Icons that store just JPEG 2000 or raw ARGB return an explicit error instead of a wrong picture, and the plugin never writes, extracts or converts files.
- **iWork** shows the cover bitmap Apple stores inside the container — usually 724 × 1024, which is the format's ceiling rather than a rendering defect. The plugin resamples up to 3× and sharpens, and switches to vector rendering automatically when a same-named PDF sits next to the document. Body text, formulas and slide pages are private IWA data: not parsed, not editable.

## GitHub

<div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% for user in site.data.repositories.github_users %}
    {% include repository/repo_user.liquid username=user %}
  {% endfor %}
</div>

{% if site.repo_trophies.enabled %}
<div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% for user in site.data.repositories.github_users %}
    {% include repository/repo_trophies.liquid username=user %}
  {% endfor %}
</div>
{% endif %}

Bug reports, feature requests and pull requests are welcome in each repository's issue tracker.

This site itself is [al-folio](https://github.com/alshedivat/al-folio) on Jekyll, built and deployed by GitHub Actions from [ChuanfuChen/ChuanfuChen.github.io](https://github.com/ChuanfuChen/ChuanfuChen.github.io).
