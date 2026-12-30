---
layout: page
title: HEIC Image Preview
description: Decode .heic and .heif photos inside Obsidian — libheif compiled to WebAssembly, bundled in a single main.js, fully offline.
img: assets/img/heic-preview-cover.png
importance: 2
category: obsidian
github: https://github.com/ChuanfuChen/obsidian-heic-preview
hide_description: true
---

<p style="text-align:right" class="proj-lang-nav"><a href="#top">English</a> · <a href="#chinese">中文</a> · <a href="#russian">Русский</a></p>

**HEIC Image Preview** is an Obsidian plugin that makes `.heic` and `.heif` photos behave like ordinary images in a vault: open them in a tab, zoom and pan, embed them in notes, and convert them to PNG when a portable format is needed. Decoding happens locally, by libheif compiled to WebAssembly and shipped inside the plugin's single `main.js`.

<div class="row justify-content-sm-center">
    <div class="col-sm-11 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/heic-preview-cover.png" title="HEIC Image Preview" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Decode pipeline: HEVC bytes go through a bundled WebAssembly libheif and come out as an ordinary image element Chromium already knows how to draw.
</div>

## Why it exists

iPhone and most modern cameras write HEIC/HEIF. Obsidian draws images with Chromium, and Chromium ships **no HEVC/HEIF decoder** — the codec is patent-encumbered, so it is not bundled. The practical consequences are easy to recognise:

- clicking a `.heic` in the file explorer opens an empty tab;
- `![[photo.heic]]` renders as a dead file card, not an image;
- `![](photo.heic)` renders as a broken image;
- the usual workaround is to leave Obsidian and convert with macOS `sips`, Preview, or ImageMagick first.

The plugin removes that detour without adding a dependency on any external binary, on QuickLook, or on the network.

## What you get

| Feature | Detail |
| --- | --- |
| **Opens like a native image** | Click a `.heic` / `.heif` / `.hif` file and it opens in a real image view instead of a blank tab. |
| **Zoom and pan** | Wheel or trackpad pinch, anchored at the cursor (0.02×–40×); drag to pan; double-click toggles fit-to-window and 100%; keyboard `+` `-` `0` `1`. |
| **Embeds** | <code>![[photo.heic]]</code>, <code>![[photo.heic&#124;300]]</code>, <code>![[photo.heic&#124;300x200]]</code> and <code>![](photo.heic)</code> all render as real images; click one to open the file. |
| **Convert to PNG** | Command palette and file context menu convert the current HEIC into a lossless PNG next to the original. |
| **Fast re-open** | A 192 MB in-memory LRU plus an on-disk cache (512 MB by default), so the second open is instant, even after a restart. |
| **Popout windows** | Works in Obsidian popout windows, not only in the main window. |
| **Graceful failure** | A corrupt file shows an inline error and does not poison the decoder for the rest of the session. |

## How the pipeline works

```
.heic bytes
  → libheif (WebAssembly, bundled)  → RGBA pixels
  → canvas                          → PNG / JPEG
  → Blob                            → object URL
  → <img>                           → indistinguishable from a real PNG to Chromium
```

Four decisions are worth spelling out, because they are where this plugin differs from the obvious shortcuts:

1. **`libheif-js/wasm-bundle`, not `heic2any`.** `heic2any` decodes in a Web Worker, which is fragile under Obsidian's CSP and bundling rules; `heic-decode` requires Node's `fs`. The wasm bundle inlines the `.wasm` as base64, so the build output stays a single `main.js` — exactly what an Obsidian plugin is allowed to ship.
2. **Decoding is serialised.** WebAssembly decoding blocks the renderer thread. A queue keeps a note with ten embedded HEICs from freezing the UI, and concurrent requests for the same file share one promise.
3. **The view draws itself.** Obsidian's built-in image view ties zoom and pan to its own `<img>` loading path, which a HEIC file cannot satisfy. The plugin uses a `FileView` plus a CSS `transform`, and reproduces the native interactions.
4. **Two embedding paths.** `![[a.heic]]` is rendered by Obsidian as a file card (the extension is not in its image list), while `![](a.heic)` produces a broken `<img>`. A markdown post-processor plus a `MutationObserver` cover both, including Live Preview.

## Performance and limits

| Scenario | Cost |
| --- | --- |
| First decode, 12 MP photo | 80–150 ms |
| First decode, 48 MP photo | 0.4–1 s |
| Re-open, including after a restart | instant (disk cache) |
| Cache budget | 192 MB in memory, 512 MB on disk by default |

- **Desktop only.** The bundle keeps libheif's Node branch (`require('fs')`), so the manifest sets `isDesktopOnly: true`.
- **8-bit sRGB output.** HDR, 10-bit and wide-gamut HEICs are tone-mapped down — fine for reading, not for colour-critical work.
- **Sequences.** Only the primary image of a HEIC sequence is decoded, not the animation.
- **Extension conflicts.** If another plugin also registers `heic`, whichever loads last wins.

## Install

1. **Community directory** — once the submission is approved: *Settings → Community plugins → Browse*, search for **HEIC Image Preview**.
2. **Manual** — download `main.js`, `manifest.json` and `styles.css` from the latest release into `<vault>/.obsidian/plugins/heic-image-preview/`, then reload Obsidian and enable the plugin.
3. **BRAT** — add `ChuanfuChen/obsidian-heic-preview` as a beta plugin.

## Built with

TypeScript and esbuild; `libheif-js` (LGPL-3.0) as the only runtime dependency; the official `eslint-plugin-obsidianmd` rule set kept at zero errors; and an end-to-end suite that runs the built plugin inside a real Chromium against a minimal Obsidian API shim — decode, pixel comparison, view rendering, zoom, embed replacement, PNG export, disk cache and corrupt-file recovery.

Plugin code is MIT licensed; the bundled WebAssembly decoder is LGPL-3.0, with redistribution terms and the corresponding source listed in `THIRD-PARTY-NOTICES.md`.

- [Source code](https://github.com/ChuanfuChen/obsidian-heic-preview)
- [Latest release](https://github.com/ChuanfuChen/obsidian-heic-preview/releases/latest)
- [中文说明（README）](https://github.com/ChuanfuChen/obsidian-heic-preview/blob/main/README.zh-CN.md)

---

## 中文 {#chinese}

**HEIC Image Preview（HEIC 图片预览）** 是一个 Obsidian 插件，让 `.heic` / `.heif` 照片在库里表现得和普通图片一样：在标签页打开、缩放平移、嵌入笔记，需要通用格式时一键转成 PNG。解码在本地完成——libheif 编译成 WebAssembly，内联进插件唯一的 `main.js`。

### 为什么需要它

iPhone 和绝大多数现代相机默认写 HEIC/HEIF。Obsidian 用 Chromium 渲染图片，而 Chromium **不带 HEVC/HEIF 解码器**（编码器有专利，谷歌不随包分发）。于是就出现了这些症状：

- 在文件列表里点 `.heic`，打开的是一片空白标签页；
- `![[photo.heic]]` 显示的是一张"文件卡片"，而不是图片；
- `![](photo.heic)` 显示为图片加载失败的裂图；
- 想看图只能离开 Obsidian，先用 macOS 的 `sips`、预览或 ImageMagick 转格式。

本插件把这层绕路去掉，同时不依赖任何外部二进制、不依赖 QuickLook、不联网。

### 它能做什么

| 功能 | 说明 |
| --- | --- |
| **像原生图片一样打开** | 点击 `.heic` / `.heif` / `.hif` 文件，在真正的图片视图中打开，而不是空白页。 |
| **缩放与平移** | 滚轮或触控板双指缩放，以光标为锚点（0.02×–40×）；拖动平移；双击在"适应窗口"和 100% 之间切换；键盘 `+` `-` `0` `1`。 |
| **笔记内嵌** | <code>![[photo.heic]]</code>、<code>![[photo.heic&#124;300]]</code>、<code>![[photo.heic&#124;300x200]]</code> 与 <code>![](photo.heic)</code> 均按真实图片渲染，点击可打开原文件。 |
| **转成 PNG** | 命令面板与文件右键菜单都能把当前 HEIC 无损转成 PNG，输出在原文件旁边。 |
| **二次打开极快** | 192 MB 内存 LRU + 默认 512 MB 磁盘缓存，重启 Obsidian 后再打开依然秒开。 |
| **弹窗窗口可用** | 不止主窗口，Obsidian 的弹出窗口中同样正常工作。 |
| **失败可控** | 文件损坏时在页面内提示错误，不会连带把整个会话的解码器搞坏。 |

### 解码链路

```
.heic 字节
  → libheif（WebAssembly，已内置）→ RGBA 像素
  → canvas                        → PNG / JPEG
  → Blob                          → object URL
  → <img>                         → 在 Chromium 眼里就是一张普通图片
```

有四个设计选择值得说明，也是它与"明显捷径"的差别所在：

1. **用 `libheif-js/wasm-bundle`，而不是 `heic2any`。** `heic2any` 在 Web Worker 里解码，在 Obsidian 的 CSP 与打包规则下很不稳；`heic-decode` 又依赖 Node 的 `fs`。wasm bundle 把 `.wasm` 以 base64 内联，构建产物仍是单个 `main.js`——这正是 Obsidian 插件允许的分发形式。
2. **解码串行化。** WebAssembly 解码会阻塞渲染线程。用队列排队，一篇嵌了十张 HEIC 的笔记不会把界面卡住；同一文件的并发请求共享同一个 Promise。
3. **视图自己画。** Obsidian 内置图片视图把缩放/平移绑在自己的 `<img>` 加载路径上，HEIC 无法满足。插件改用 `FileView` 加 CSS `transform`，把原生交互重做了一遍。
4. **两条嵌入路径都要管。** `![[a.heic]]` 会被 Obsidian 当成文件卡片（扩展名不在它的图片列表里），`![](a.heic)` 则是一个加载失败的 `<img>`。markdown 后处理器加 `MutationObserver`，两条路径（含实时预览）一并覆盖。

### 性能与限制

| 场景 | 开销 |
| --- | --- |
| 首次解码，1200 万像素 | 80–150 ms |
| 首次解码，4800 万像素 | 0.4–1 s |
| 再次打开（含重启后） | 基本瞬时（命中磁盘缓存） |
| 缓存预算 | 内存 192 MB，磁盘默认 512 MB |

- **仅桌面端。** 打包保留了 libheif 的 Node 分支（`require('fs')`），因此 manifest 中 `isDesktopOnly: true`。
- **8 位 sRGB 输出。** HDR、10 位与广色域 HEIC 会被色调映射压下来——看图够用，做色彩关键的工作不够。
- **序列图。** HEIC 序列只解主图，不解动画。
- **扩展名冲突。** 若另有插件也注册 `heic`，后加载者生效。

### 安装方式

1. **社区插件市场** —— 审核通过后：设置 → 第三方插件 → 浏览 → 搜索 **HEIC Image Preview**。
2. **手动安装** —— 从最新 Release 下载 `main.js`、`manifest.json`、`styles.css`，放进 `<库>/.obsidian/plugins/heic-image-preview/`，重启 Obsidian 后启用。
3. **BRAT** —— 添加 `ChuanfuChen/obsidian-heic-preview` 作为 beta 插件。

### 技术实现

TypeScript + esbuild；运行时唯一依赖是 `libheif-js`（LGPL-3.0）；官方 `eslint-plugin-obsidianmd` 规则集保持 0 错误；端到端测试在真实 Chromium 中运行构建产物，配一层轻量的 Obsidian API 垫片，覆盖解码 → 像素比对 → 视图渲染 → 缩放 → 嵌入替换 → PNG 导出 → 磁盘缓存 → 损坏文件恢复。

插件代码采用 MIT 许可；内置的 WebAssembly 解码器为 LGPL-3.0，再分发条款与对应源码位置见 `THIRD-PARTY-NOTICES.md`。

- [源码](https://github.com/ChuanfuChen/obsidian-heic-preview)
- [最新版本](https://github.com/ChuanfuChen/obsidian-heic-preview/releases/latest)
- [英文 README](https://github.com/ChuanfuChen/obsidian-heic-preview)

---

## Русский {#russian}

**HEIC Image Preview** — плагин для Obsidian, благодаря которому фотографии `.heic` и `.heif` в хранилище ведут себя как обычные изображения: открываются во вкладке, масштабируются и панорамируются, встраиваются в заметки, а при необходимости конвертируются в PNG. Декодирование выполняется локально — libheif, скомпилированный в WebAssembly и встроенный в единственный файл плагина `main.js`.

<div class="row justify-content-sm-center">
    <div class="col-sm-11 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/heic-preview-cover.png" title="HEIC Image Preview" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Конвейер декодирования: байты HEVC проходят через встроенный WebAssembly libheif и превращаются в обычный элемент изображения, который Chromium уже умеет рисовать.
</div>

### Зачем это нужно

iPhone и большинство современных камер по умолчанию пишут HEIC/HEIF. Obsidian рисует изображения через Chromium, а в Chromium **нет декодера HEVC/HEIF** — кодек патентован, поэтому он не поставляется в комплекте. Знакомые симптомы легко узнать:

- щелчок по файлу `.heic` в файловом обозревателе открывает пустую вкладку;
- `![[photo.heic]]` выглядит как мёртвая карточка файла, а не как изображение;
- `![](photo.heic)` показывает битую картинку;
- обычный обходной путь — выйти из Obsidian и сначала конвертировать файл через macOS `sips`, программу «Просмотр» или ImageMagick.

Плагин убирает этот крюк, не требуя внешних бинарников, QuickLook или сети.

### Что умеет

| Возможность | Подробности |
| --- | --- |
| **Открытие как обычное изображение** | Щелчок по `.heic` / `.heif` / `.hif` открывает его в полноценном просмотрщике, а не в пустой вкладке. |
| **Масштаб и панорамирование** | Колесо или щипок трекпада с привязкой к курсору (0.02×–40×); перетаскивание для панорамирования; двойной щелчок переключает «вписать в окно» и 100%; клавиши `+` `-` `0` `1`. |
| **Встраивание** | <code>![[photo.heic]]</code>, <code>![[photo.heic&#124;300]]</code>, <code>![[photo.heic&#124;300x200]]</code> и <code>![](photo.heic)</code> отображаются как настоящие изображения; щелчок открывает файл. |
| **Конвертация в PNG** | Команда палитры и контекстное меню файла конвертируют текущий HEIC в без потерь PNG рядом с оригиналом. |
| **Быстрое повторное открытие** | Кэш LRU на 192 МБ в памяти и кэш на диске (по умолчанию 512 МБ), поэтому второе открытие мгновенно даже после перезапуска. |
| **Всплывающие окна** | Работает в popout-окнах Obsidian, а не только в главном окне. |
| **Аккуратная обработка сбоев** | Повреждённый файл показывает ошибку прямо внутри и не «отравляет» декодер для остальной части сессии. |

### Как устроен конвейер

```
байты .heic
  → libheif (WebAssembly, встроен)  → пиксели RGBA
  → canvas                          → PNG / JPEG
  → Blob                            → object URL
  → <img>                           → для Chromium неотличимо от настоящего PNG
```

Четыре решения стоит проговорить отдельно — именно ими плагин отличается от очевидных костылей:

1. **`libheif-js/wasm-bundle`, а не `heic2any`.** `heic2any` декодирует в Web Worker, что хрупко под правилами CSP и сборки Obsidian; `heic-decode` требует Node-модуль `fs`. wasm-бандл встраивает `.wasm` в base64, поэтому результат сборки остаётся одним `main.js` — ровно то, что Obsidian разрешает поставлять плагину.
2. **Декодирование сериализовано.** WebAssembly-декодер блокирует поток рендеринга. Очередь не даёт заметке с десятью встроенными HEIC заморозить интерфейс, а параллельные запросы одного файла делят один Promise.
3. **Представление рисует себя само.** Встроенный просмотрщик изображений Obsidian привязывает масштаб и панорамирование к собственному пути загрузки `<img>`, который HEIC не может удовлетворить. Плагин использует `FileView` плюс CSS `transform` и воспроизводит нативные взаимодействия.
4. **Два пути встраивания.** `![[a.heic]]` Obsidian отображает как карточку файла (расширения нет в списке изображений), а `![](a.heic)` даёт битый `<img>`. Пост-процессор Markdown плюс `MutationObserver` закрывают оба пути, включая Live Preview.

### Производительность и ограничения

| Сценарий | Стоимость |
| --- | --- |
| Первое декодирование, фото 12 МП | 80–150 мс |
| Первое декодирование, фото 48 МП | 0.4–1 с |
| Повторное открытие, в т.ч. после перезапуска | мгновенно (дисковый кэш) |
| Бюджет кэша | 192 МБ в памяти, 512 МБ на диске по умолчанию |

- **Только рабочий стол.** Бандл сохраняет Node-ветку libheif (`require('fs')`), поэтому в манифесте стоит `isDesktopOnly: true`.
- **Вывод 8-бит sRGB.** HDR, 10-битные и широкоцветные HEIC тонмапятся вниз — этого достаточно для просмотра, но не для цветокорректной работы.
- **Последовательности.** Декодируется только главное изображение HEIC-последовательности, а не анимация.
- **Конфликты расширений.** Если другой плагин тоже регистрирует `heic`, побеждает тот, что загрузился последним.

### Установка

1. **Каталог сообщества** — после одобрения публикации: *Settings → Community plugins → Browse*, найти **HEIC Image Preview**.
2. **Вручную** — скачать `main.js`, `manifest.json` и `styles.css` из последнего релиза в `<vault>/.obsidian/plugins/heic-image-preview/`, затем перезагрузить Obsidian и включить плагин.
3. **BRAT** — добавить `ChuanfuChen/obsidian-heic-preview` как beta-плагин.

### Технологии

TypeScript и esbuild; единственная рантайм-зависимость — `libheif-js` (LGPL-3.0); набор правил `eslint-plugin-obsidianmd` поддерживается с нулевыми ошибками; сквозной тестовый набор запускает собранный плагин в настоящем Chromium поверх минимальной заглушки Obsidian API — декодирование, сравнение пикселей, отрисовка представления, масштаб, замена встраиваний, экспорт PNG, дисковый кэш и восстановление после повреждённых файлов.

Код плагина лицензирован MIT; встроенный WebAssembly-декодер — LGPL-3.0, условия перераспространения и соответствующие исходники перечислены в `THIRD-PARTY-NOTICES.md`.

- [Исходный код](https://github.com/ChuanfuChen/obsidian-heic-preview)
- [Последний релиз](https://github.com/ChuanfuChen/obsidian-heic-preview/releases/latest)

<p style="text-align:right" class="proj-lang-nav"><a href="#top">English</a> · <a href="#chinese">中文</a> · <a href="#russian">Русский</a></p>
