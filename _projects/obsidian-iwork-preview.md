---
layout: page
title: iWork Preview
description: Preview Pages, Numbers and Keynote documents inside Obsidian — cover rendering, zoom, embedded media and one-click export, fully local.
img: assets/img/iwork-preview-cover.jpg
importance: 4
category: obsidian
github: https://github.com/ChuanfuChen/obsidian-iwork-preview
hide_description: true
---

<p style="text-align:right" class="proj-lang-nav"><a href="#top">English</a> · <a href="#chinese">中文</a> · <a href="#russian">Русский</a></p>

**iWork Preview** opens `.pages`, `.numbers`, `.key` and `.keynote` documents inside Obsidian: the cover appears in the pane, you can zoom and pan, browse the media embedded in the document, and export in one click. Everything is parsed in memory — no upload, no network request, no conversion service.

<div class="row justify-content-sm-center">
    <div class="col-sm-11 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/iwork-preview-cover.jpg" title="iWork Preview" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    From container to screen: the cover bitmap Apple stores inside the document, resampled and sharpened for display, with a sidecar PDF used for vector rendering when one exists.
</div>

## Why it exists

A `.pages` or `.keynote` file is a ZIP container. The document itself lives in `Index.zip` (or a legacy `index.xml` / `.apxl` for very old files), and the one visual Apple guarantees is a cover bitmap — usually `preview.jpg` or `QuickLook/Thumbnail.jpg`. Obsidian sees an unknown binary attachment, so a vault full of iWork documents shows nothing but grey file cards.

That is awkward in exactly the situation where a note vault is most useful: a research folder with figures and posters drafted in Pages, a budget spreadsheet in Numbers, a lecture deck in Keynote. iWork Preview turns those files into something you can recognise at a glance and cite in your notes.

## What you get

| Capability | Detail |
| --- | --- |
| **Four extensions** | `.pages`, `.numbers`, `.key`, `.keynote` |
| **Cover preview** | Picks the largest cover candidate inside the container and adapts to light and dark themes |
| **High-quality render** | Up to 3× canvas resampling plus luminance sharpening, for a clearer zoomed view |
| **Zoom and pan** | Wheel zoom, drag to pan, double-click to zoom; the status bar reports the real source resolution and current scale |
| **Vector PDF** | A same-named PDF next to the iWork file is preferred for vector rendering; an embedded `Preview.pdf` in older containers can be switched to and exported |
| **Embedded media** | A sidebar lists the images inserted in the document — click for a large preview, export one or all |
| **Export** | Cover, a single medium or all media go to `_iWork-Exports/` next to the note; duplicates get an automatic suffix |
| **Structure fallback** | Without a usable preview image, the container's file structure is listed, which is enough to judge whether the file is corrupt |
| **Diagnostics** | One command prints the plugin directory, core files, which extension is owned by which plugin, and every cover candidate's resolution |
| **Fully local** | No network requests; all parsing happens in memory |

<div class="row justify-content-sm-center">
    <div class="col-sm-11 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/iwork-cover-compare.jpg" title="Rendering comparison" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Illustration of the same document at two preview resolutions. <a href="https://github.com/ChuanfuChen/obsidian-iwork-preview/blob/main/screenshots/cover-compare.png">Original rendering comparison</a>.
</div>

## The ceiling is in the file, not in the plugin

Apple stores exactly **one** cover bitmap inside an iWork container, commonly 724 × 1024 (A4 proportions, about 0.74 MP). Stretching those pixels across a 1400 px-wide pane means every source pixel covers two screen pixels; interpolation can only choose between "evenly blurry" and "jaggedly blurry". No viewer can invent detail that is not in the file.

Within those pixels, the plugin does four things:

| Move | Behaviour | What it buys |
| --- | --- | --- |
| Largest-candidate selection | Reads the header size of up to eight cover candidates and keeps the biggest | Some documents ship a larger `QuickLook/Thumbnail.jpg`, which lifts clarity a notch |
| Up to 3× resampling | High-quality canvas interpolation, long edge capped at 3000 px, instead of direct `<img>` stretching | 724 × 1024 becomes 2117 × 3002, matching Retina physical pixels |
| Luminance sharpening | A 1-2-1 separable convolution extracts the high-frequency band and blends it back by strength; about 110 ms at 6.4 MP | Text edges go from a grey haze to a crisp edge |
| Fit cap at 2× | Prefers whitespace over endless upscaling | No more "the more it fills, the blurrier it gets" on large screens |

**The real fix is a vector PDF.** When a same-named PDF sits next to the file, the plugin switches to its vector rendering automatically, which stays sharp at any zoom:

1. open the document in Pages, Numbers or Keynote;
2. *File → Export To → PDF*, with image quality set to **Best**;
3. save the PDF in the same folder, with the same filename and only the extension changed;
4. reopen the `.pages` file — the status bar reports a sidecar PDF vector preview.

The behaviour can be turned off with *Prefer sidecar PDF* in the settings.

## Commands

- **Export the current iWork file's cover image**
- **Export all embedded media of the current iWork file**
- **Open iWork file…** — fuzzy-search every iWork document in the vault; works even when the extension mapping is taken by another plugin
- **Run diagnostics** — check the plugin directory and extension ownership

## Settings

| Option | Default | Description |
| --- | --- | --- |
| HD resampling | On | High-quality canvas interpolation up to 3×; off shows the raw bitmap |
| Sharpening strength | Standard | Off / Light / Standard / Strong; only applies with resampling on |
| Prefer sidecar PDF | On | Switch to a same-named PDF for vector rendering |
| Default zoom | Fit to window | Or actual size (100%) |
| Parse embedded media | On | Turn off to speed up the first load of large files |
| Max media loaded | 60 | Keeps the N largest by size |
| Per-entry decompression limit | 48 MB | Skips bigger entries to prevent memory pressure |

## Install

1. **BRAT (recommended, easy updates)** — add `https://github.com/ChuanfuChen/obsidian-iwork-preview` as a beta plugin, then enable **iWork Preview**.
2. **Manual** — download the latest `iwork-preview-x.y.z.zip` from the releases page, extract the `iwork-preview/` folder into `<vault>/.obsidian/plugins/`, restart Obsidian and enable it.

## Implementation notes

The container reader is written for this format rather than borrowed: it walks the ZIP central directory, handles stored and deflate entries and the ZIP64 extension, and delegates only the deflate payload to `fflate`'s `inflateSync`. Image dimensions are parsed from headers instead of decoded, so choosing the largest candidate costs almost nothing. The view is a `FileView` with its own canvas, which is what makes the resampling and sharpening pipeline — and the precise zoom and pan behaviour — possible.

Plugin code is MIT licensed. Current version 1.3.2.

- [Source code](https://github.com/ChuanfuChen/obsidian-iwork-preview)
- [Latest release](https://github.com/ChuanfuChen/obsidian-iwork-preview/releases/latest)
- [中文说明（README）](https://github.com/ChuanfuChen/obsidian-iwork-preview/blob/main/README.zh-CN.md)

---

## 中文 {#chinese}

**iWork Preview（iWork 文档预览）** 让 Obsidian 直接打开 `.pages`、`.numbers`、`.key`、`.keynote` 文档：面板里显示封面，可以缩放平移，浏览文档内嵌的图片素材，一键导出。全部解析都在内存中完成——不上传、不联网、不经过任何转换服务。

### 为什么需要它

`.pages` 或 `.keynote` 文件本质上是一个 ZIP 容器：正文内容放在 `Index.zip`（极老的文件是 `index.xml` / `.apxl`），而苹果保证一定会有的视觉信息只有一张封面位图，通常是 `preview.jpg` 或 `QuickLook/Thumbnail.jpg`。Obsidian 只看到一个未知的二进制附件，于是满库的 iWork 文档在列表里都只是灰色文件卡片。

这恰好发生在笔记库最有用的时候：科研目录里用 Pages 画的图、排的海报，Numbers 记的预算表，Keynote 的讲课稿。iWork Preview 把这些文件变成一眼能认出、能在笔记里引用的东西。

### 它能做什么

| 能力 | 说明 |
| --- | --- |
| **四种扩展名** | `.pages`、`.numbers`、`.key`、`.keynote` |
| **封面预览** | 自动选取容器内最大的封面候选，适配浅色 / 深色主题 |
| **高质量渲染** | 最高 3 倍 canvas 重采样 + 亮度锐化，放大后更清楚 |
| **缩放与平移** | 滚轮缩放、拖动平移、双击缩放；状态栏显示真实源分辨率与当前倍率 |
| **矢量 PDF** | 同目录同名 PDF 优先用于矢量渲染；老容器内嵌的 `Preview.pdf` 也可切换并导出 |
| **内嵌媒体** | 侧栏列出文档中插入的图片，点击看大图，可单个或全部导出 |
| **导出** | 封面、单张素材或全部素材导出到笔记旁的 `_iWork-Exports/`，重名自动加后缀 |
| **结构兜底** | 没有可用预览图时，列出容器的文件结构，足以判断文件是否损坏 |
| **诊断** | 一条命令打印插件目录、核心文件、扩展名归属与每个封面候选的分辨率 |
| **完全本地** | 不发起网络请求，所有解析都在内存中完成 |

### 清晰度的天花板在文件里，不在插件里

苹果在 iWork 容器里只写**一张**封面位图，常见尺寸是 724 × 1024（A4 比例，约 74 万像素）。把这点像素拉到 1400 px 宽的面板里，等于每个源像素铺满两个屏幕像素，插值只能在"均匀地糊"和"锯齿地糊"之间选。任何阅读器都无法凭空造出文件里没有的细节。

在这点像素之内，插件做了四件事：

| 手段 | 做法 | 收益 |
| --- | --- | --- |
| 选最大候选 | 读取最多 8 个封面候选的头部尺寸，取最大的一张 | 有些文档会带更大的 `QuickLook/Thumbnail.jpg`，清晰度上一个台阶 |
| 最高 3 倍重采样 | 用高质量 canvas 插值（长边上限 3000 px）代替 `<img>` 直接拉伸 | 724 × 1024 变成 2117 × 3002，对齐 Retina 物理像素 |
| 亮度锐化 | 1-2-1 可分离卷积提取高频再按强度混回，6.4 MP 约 110 ms | 文字边缘从灰蒙蒙变成利落的一刀 |
| 适配上限 2 倍 | 宁可留白，也不无限放大 | 大屏上不再"越铺满越模糊" |

**真正的解法是矢量 PDF。** 当同目录存在同名 PDF 时，插件自动切到它的矢量渲染，任意缩放都锐利：

1. 用 Pages / Numbers / Keynote 打开文档；
2. 文件 → 导出到 → PDF，图像质量选"最佳"；
3. 把 PDF 放到同一目录、保持同名（只有扩展名不同）；
4. 重新打开 `.pages`，状态栏会显示"sidecar PDF 矢量预览"。

如果不想自动切换，在设置里关掉「优先使用同名 PDF」即可。

### 命令

- **导出当前 iWork 文件的封面图**
- **导出当前 iWork 文件的全部内嵌媒体**
- **打开 iWork 文件…** —— 模糊搜索库内所有 iWork 文档；即使扩展名已被其他插件占用也能用
- **运行诊断** —— 检查插件目录与扩展名占用情况

### 设置项

| 选项 | 默认 | 说明 |
| --- | --- | --- |
| 高清重采样 | 开 | 高质量 canvas 插值最高 3 倍；关闭则直接显示原始位图 |
| 锐化强度 | 标准 | 关 / 轻 / 标准 / 强；仅在高清重采样开启时生效 |
| 优先同名 PDF | 开 | 存在同名 PDF 时切换为矢量渲染 |
| 默认缩放 | 适应窗口 | 或实际大小（100%） |
| 解析内嵌媒体 | 开 | 关闭可加快大文件的首次打开 |
| 最大加载媒体数 | 60 | 按体积保留最大的 N 个 |
| 单条目解压上限 | 48 MB | 超过则跳过，防止内存压力 |

### 安装方式

1. **BRAT（推荐，升级方便）** —— 添加 `https://github.com/ChuanfuChen/obsidian-iwork-preview` 作为 beta 插件，然后启用 **iWork Preview**。
2. **手动安装** —— 从 Release 页面下载最新的 `iwork-preview-x.y.z.zip`，把 `iwork-preview/` 文件夹解压到 `<库>/.obsidian/plugins/`，重启 Obsidian 后启用。

### 实现说明

容器读取器是为这个格式专门写的，而不是套用现成方案：遍历 ZIP 中央目录，处理 stored 与 deflate 条目以及 ZIP64 扩展字段，只有 deflate 负载交给 `fflate` 的 `inflateSync`。图片尺寸直接从文件头解析而不解码，所以"挑选最大候选"几乎不花时间。视图是自带 canvas 的 `FileView`，这也是重采样与锐化管线、以及精确的缩放平移行为能够成立的前提。

插件代码采用 MIT 许可，当前版本 1.3.2。

- [源码](https://github.com/ChuanfuChen/obsidian-iwork-preview)
- [最新版本](https://github.com/ChuanfuChen/obsidian-iwork-preview/releases/latest)
- [英文 README](https://github.com/ChuanfuChen/obsidian-iwork-preview)

---

## Русский {#russian}

**iWork Preview** открывает документы `.pages`, `.numbers`, `.key` и `.keynote` прямо в Obsidian: в панели появляется обложка, можно масштабировать и панорамировать, просматривать встроенные в документ медиа и экспортировать в один щелчок. Всё разбирается в памяти — без загрузки, без сетевых запросов и без сервисов конвертации.

<div class="row justify-content-sm-center">
    <div class="col-sm-11 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/iwork-preview-cover.jpg" title="iWork Preview" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    От контейнера к экрану: растровая обложка, которую Apple хранит внутри документа, с ресемплингом и повышением резкости для показа; рядом используется PDF-дубликат для векторного рендеринга, если он есть.
</div>

### Зачем это нужно

Файл `.pages` или `.keynote` — это ZIP-контейнер. Сам документ живёт в `Index.zip` (или в устаревшем `index.xml` / `.apxl` для совсем старых файлов), а единственная визуальная гарантия от Apple — растровая обложка, обычно `preview.jpg` или `QuickLook/Thumbnail.jpg`. Obsidian видит неизвестное бинарное вложение, поэтому хранилище, полное iWork-документов, показывает только серые карточки файлов.

Это особенно неудобно ровно там, где хранилище заметок полезнее всего: папка исследований с рисунками и постерами, свёрстанными в Pages, таблица бюджета в Numbers, лекционная презентация в Keynote. iWork Preview превращает такие файлы в то, что можно узнать с первого взгляда и процитировать в заметках.

### Что умеет

| Возможность | Подробности |
| --- | --- |
| **Четыре расширения** | `.pages`, `.numbers`, `.key`, `.keynote` |
| **Предпросмотр обложки** | Выбирает самый большой кандидат-обложку внутри контейнера и адаптируется к светлой и тёмной темам |
| **Качественный рендеринг** | Ресемплинг на canvas до 3× плюс повышение яркостной резкости для более чёткого увеличенного вида |
| **Масштаб и панорамирование** | Масштаб колесом, панорамирование перетаскиванием, двойной щелчок для зума; статус-бар показывает реальное исходное разрешение и текущий масштаб |
| **Векторный PDF** | Одноимённый PDF рядом с iWork-файлом предпочитается для векторного рендеринга; встроенный `Preview.pdf` в старых контейнерах можно переключить и экспортировать |
| **Встроенные медиа** | Боковая панель перечисляет изображения, вставленные в документ, — щелчок для большого предпросмотра, экспорт одного или всех |
| **Экспорт** | Обложка, один медиафайл или все медиа уходят в `_iWork-Exports/` рядом с заметкой; дубликаты получают автоматический суффикс |
| **Запасной вариант по структуре** | Если пригодной обложки нет, выводится структура файла — этого достаточно, чтобы понять, повреждён ли файл |
| **Диагностика** | Одна команда печатает каталог плагина, основные файлы, какое расширение закреплено за каким плагином, и разрешение каждого кандидата-обложки |
| **Полностью локально** | Без сетевых запросов; весь разбор происходит в памяти |

<div class="row justify-content-sm-center">
    <div class="col-sm-11 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/iwork-cover-compare.jpg" title="Сравнение рендеринга" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Иллюстрация одного документа при двух разрешениях предпросмотра. <a href="https://github.com/ChuanfuChen/obsidian-iwork-preview/blob/main/screenshots/cover-compare.png">Исходное сравнение</a>.
</div>

### Потолок качества задаёт файл, а не плагин

Apple хранит внутри iWork-контейнера ровно **одну** растровую обложку, обычно 724 × 1024 (пропорции A4, около 0.74 МП). Растягивание этих пикселей на панель шириной 1400 px означает, что каждый исходный пиксель покрывает два экранных; интерполяция может выбрать только между «ровно размыто» и «рвано размыто». Ни один просмотрщик не способен придумать детали, которых нет в файле.

В пределах этих пикселей плагин делает четыре вещи:

| Приём | Поведение | Что даёт |
| --- | --- | --- |
| Выбор самого большого кандидата | Читает размер заголовка у до восьми кандидатов-обложек и оставляет самый большой | В некоторых документах лежит более крупный `QuickLook/Thumbnail.jpg`, что на ступень повышает чёткость |
| Ресемплинг до 3× | Качественная интерполяция canvas, длинная сторона ограничена 3000 px, вместо прямого растяжения `<img>` | 724 × 1024 превращается в 2117 × 3002, совпадая с физическими пикселями Retina |
| Повышение резкости | Разделяемая свёртка 1-2-1 выделяет высокочастотную полосу и подмешивает её обратно по силе; около 110 мс на 6.4 МП | Края текста из серой дымки становятся чёткими |
| Ограничение масштаба 2× | Лучше оставить поля, чем бесконечное увеличение | На больших экранах больше нет «чем сильнее заполнено, тем размытее» |

**Настоящее решение — векторный PDF.** Когда рядом с файлом лежит одноимённый PDF, плагин автоматически переключается на его векторный рендеринг, остающийся чётким при любом масштабе:

1. открыть документ в Pages, Numbers или Keynote;
2. *Файл → Экспортировать в → PDF*, качество изображений — **Лучшее**;
3. сохранить PDF в той же папке с тем же именем, отличающимся только расширением;
4. заново открыть `.pages` — статус-бар сообщит о векторном предпросмотре по sidecar-PDF.

Поведение можно отключить пунктом *Предпочитать sidecar-PDF* в настройках.

### Команды

- **Экспортировать обложку текущего iWork-файла**
- **Экспортировать все встроенные медиа текущего iWork-файла**
- **Открыть iWork-файл…** — нечёткий поиск по всем iWork-документам хранилища; работает даже когда маппинг расширения занят другим плагином
- **Запустить диагностику** — проверить каталог плагина и владение расширениями

### Настройки

| Параметр | По умолчанию | Описание |
| --- | --- | --- |
| HD-ресемплинг | Вкл | Качественная интерполяция canvas до 3×; выкл — показывать исходный bitmap |
| Сила резкости | Стандарт | Выкл / Лёгкая / Стандарт / Сильная; применяется только при включённом ресемплинге |
| Предпочитать sidecar-PDF | Вкл | Переключаться на одноимённый PDF для векторного рендеринга |
| Масштаб по умолчанию | Вписать в окно | либо фактический размер (100%) |
| Разбирать встроенные медиа | Вкл | Отключите, чтобы ускорить первый запуск больших файлов |
| Максимум загружаемых медиа | 60 | Оставляет N самых больших по размеру |
| Лимит распаковки на запись | 48 МБ | Пропускает более крупные записи, чтобы избежать давления на память |

### Установка

1. **BRAT (рекомендуется, удобные обновления)** — добавить `https://github.com/ChuanfuChen/obsidian-iwork-preview` как beta-плагин, затем включить **iWork Preview**.
2. **Вручную** — скачать последний `iwork-preview-x.y.z.zip` со страницы релизов, распаковать папку `iwork-preview/` в `<vault>/.obsidian/plugins/`, перезапустить Obsidian и включить плагин.

### Заметки о реализации

Читатель контейнера написан специально под этот формат, а не взят готовым: он обходит центральный каталог ZIP, обрабатывает записи stored и deflate и расширение ZIP64, а payload deflate делегирует только `fflate`'s `inflateSync`. Размеры изображений парсятся из заголовков без декодирования, поэтому выбор самого большого кандидата практически ничего не стоит. Представление — это `FileView` с собственным canvas; именно это делает возможными конвейер ресемплинга и резкости, а также точное поведение масштаба и панорамирования.

Код плагина лицензирован MIT. Текущая версия 1.3.2.

- [Исходный код](https://github.com/ChuanfuChen/obsidian-iwork-preview)
- [Последний релиз](https://github.com/ChuanfuChen/obsidian-iwork-preview/releases/latest)

<p style="text-align:right" class="proj-lang-nav"><a href="#top">English</a> · <a href="#chinese">中文</a> · <a href="#russian">Русский</a></p>
