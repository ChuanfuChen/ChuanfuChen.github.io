---
layout: page
title: ICNS Preview
description: Preview Apple .icns icon files inside Obsidian — tab, modal or inline — with a pure-JavaScript parser and zero dependencies.
img: assets/img/icns-preview-cover.png
importance: 3
category: obsidian
github: https://github.com/ChuanfuChen/obsidian-icns-preview
hide_description: true
---

<p style="text-align:right" class="proj-lang-nav"><a href="#top">English</a> · <a href="#chinese">中文</a> · <a href="#russian">Русский</a></p>

**ICNS Preview** renders macOS `.icns` icon files directly inside Obsidian — in a tab, in a modal, or inline in a note. The container is parsed in plain JavaScript, the sharpest embedded representation is selected automatically, and the result is displayed as an ordinary image. No Mac, no external tool, and no third-party library is involved.

<div class="row justify-content-sm-center">
    <div class="col-sm-11 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/icns-preview-cover.png" title="ICNS Preview" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    An `.icns` file is a table of contents pointing at the same artwork stored at many sizes; the plugin walks it, keeps the largest PNG payload, and renders that.
</div>

## Why it exists

A macOS application icon is a `.icns` file: a small container that bundles the same artwork at 16 px, 32 px, 128 px, 256 px, 512 px and 1024 px. Obsidian classifies `.icns` as an unsupported attachment, so clicking one does nothing useful and there is no way to see what is inside without leaving the app.

That matters more than it sounds when the vault is where the work happens: documenting a Mac or iOS app and wanting its real icon on the page, maintaining an icon set and comparing revisions, or writing about UI design, packaging and App Store submission.

## What you get

| Feature | Detail |
| --- | --- |
| **Tab view** | `.icns` files open in a real Obsidian tab. Splits, stacked tabs, drag-to-new-window and session restore all keep working. |
| **Modal preview** | Open an icon in a modal without leaving the current note. |
| **Inline rendering** | Embed an icon in any note with an `icns` code block, optionally at a fixed pixel width. |
| **Context menu** | Right-click an `.icns` file for *Preview in popup* or *Open in new tab*. |
| **Commands** | Two commands, enabled only when an `.icns` file is active, both assignable to hotkeys. |
| **Sharpest representation** | Picks the highest-resolution variant it can decode, instead of whatever happens to come first. |
| **Bilingual interface** | Menu items, command names and error messages follow the Obsidian interface language (English / 简体中文). |
| **Zero dependencies** | Pure CommonJS, no build step, no network access, no third-party library, three files in total. |

## Which resolution gets shown

An `.icns` container is a sequence of entries tagged with a four-character OSType. The parser does four things, in order:

1. walks the table of contents, skipping non-image entries (`TOC `, `icnV`, `info`, `name`);
2. keeps only payloads that begin with the PNG signature;
3. reads the `IHDR` width and height of every candidate and keeps the largest one;
4. falls back to the OSType priority table when two candidates have the same pixel count.

So a modern icon shows its 1024 × 1024 artwork scaled down into the pane — not a blurry 16 × 16 slice that happened to be the first entry.

| OSType | Typical payload |
| --- | --- |
| `ic07` | 128 × 128 |
| `ic08` | 256 × 256 |
| `ic09` | 512 × 512 |
| `ic10` | 1024 × 1024 |
| `ic11`–`ic14` | Retina and 16 pt additions |

## Embedding in a note

Point the `icns` code block at a vault-relative path; append a width after a vertical bar to pin the display size:

````markdown
```icns
Assets/AppIcon.icns
```

```icns
Assets/AppIcon.icns|128
```
````

Click a rendered icon to open it in a tab. The path is resolved with `vault.getAbstractFileByPath`, so it must be relative to the vault root and use `/` as separator.

## Limitations

- **PNG payloads only.** Very old icons that store JPEG 2000 or raw ARGB/RLE data fail with a clear message instead of rendering something wrong.
- **Read-only.** The plugin displays icons; it does not extract, convert or edit them. Use `iconutil` or Preview.app on macOS for that.
- **Desktop only** (`isDesktopOnly: true`), though parsing is platform-independent and works on Windows and Linux just as well.
- **Icons are read fully into memory.** Fine for real `.icns` files (typically well under 1 MB); a multi-hundred-megabyte file would be slow.

## Install

1. **Community directory** — once listed: *Settings → Community plugins → Browse*, search for **ICNS Preview**.
2. **BRAT** — add `ChuanfuChen/obsidian-icns-preview` as a beta plugin, for builds published before the official listing.
3. **Manual** — download `manifest.json`, `main.js`, `styles.css` and `versions.json` into `<vault>/.obsidian/plugins/icns-preview/`, then restart Obsidian and enable the plugin. The folder name must match the plugin `id`.

## Implementation notes

The parser is defensive by default: it validates the container header, entry lengths and buffer bounds, so a truncated or malformed file fails with a readable message rather than hanging or throwing a raw `RangeError`. Styling lives in `styles.css` and uses Obsidian theme variables, so themes and CSS snippets can override it. Base64 conversion processes the buffer in chunks, which keeps large 1024 px representations from overflowing the call stack.

Plugin code is MIT licensed.

- [Source code](https://github.com/ChuanfuChen/obsidian-icns-preview)
- [Latest release](https://github.com/ChuanfuChen/obsidian-icns-preview/releases/latest)
- [中文说明（README）](https://github.com/ChuanfuChen/obsidian-icns-preview/blob/main/README.zh-CN.md)

---

## 中文 {#chinese}

**ICNS Preview（ICNS 图标预览）** 让 Obsidian 直接显示 macOS 的 `.icns` 图标文件——支持标签页、弹窗，也可以在笔记里内嵌。容器由纯 JavaScript 解析，自动挑出其中分辨率最高的一份，再当作普通图片渲染。不需要 Mac、不需要外部工具、不引入任何第三方库。

### 为什么需要它

macOS 的应用图标就是 `.icns` 文件：一个小容器，把同一张图标在 16 px、32 px、128 px、256 px、512 px、1024 px 下的多份数据打包在一起。Obsidian 把 `.icns` 归类为"不支持的附件"，点开没有反应，想看一眼图标内容就得离开 Obsidian。

当笔记库本身就是工作现场时，这件事比听起来更麻烦：在笔记里记录某个 Mac / iOS 应用，想把真正的图标放进页面；维护图标资源，想快速比对不同版本；或者写 UI 设计、打包上架相关的笔记时需要引用图标。

### 它能做什么

| 功能 | 说明 |
| --- | --- |
| **标签页视图** | `.icns` 在真正的 Obsidian 标签页中打开，分屏、堆叠标签、拖到新窗口、重启后恢复会话都照常。 |
| **弹窗预览** | 不离开当前笔记，在模态窗口中查看图标。 |
| **笔记内嵌** | 用 `icns` 代码块在任意笔记里嵌入图标，可指定固定像素宽度。 |
| **右键菜单** | 右键 `.icns` 文件，可选「弹窗预览」或「在新标签页打开」。 |
| **命令** | 两个命令，仅在当前文件为 `.icns` 时可用，均可绑定快捷键。 |
| **取最清晰的一档** | 自动选择能解码的最大分辨率，而不是容器里排在最前面的那一档。 |
| **中英双语界面** | 菜单项、命令名与报错信息跟随 Obsidian 界面语言（English / 简体中文）。 |
| **零依赖** | 纯 CommonJS，无需构建、不联网、不引入第三方库，一共三个文件。 |

### 显示的是哪一档分辨率

`.icns` 容器是一串用四字符 OSType 标记的条目。解析器按顺序做四件事：

1. 遍历目录表，跳过非图片条目（`TOC `、`icnV`、`info`、`name`）；
2. 只保留以 PNG 签名开头的数据块；
3. 读取每个候选块的 `IHDR` 宽高，取像素最多的那一份；
4. 像素数相同时，按 OSType 优先级表兜底。

所以一个现代图标显示的是它 1024 × 1024 的美术图等比缩放到面板里的样子，而不是恰好排在第一位的、模糊的 16 × 16 切片。

| OSType | 典型尺寸 |
| --- | --- |
| `ic07` | 128 × 128 |
| `ic08` | 256 × 256 |
| `ic09` | 512 × 512 |
| `ic10` | 1024 × 1024 |
| `ic11`–`ic14` | Retina 与 16 pt 补充档 |

### 在笔记里内嵌

在 `icns` 代码块里写库内相对路径；在竖线后面写像素宽度可以固定显示大小：

````markdown
```icns
Assets/AppIcon.icns
```

```icns
Assets/AppIcon.icns|128
```
````

点击渲染出的图标即可在标签页中打开。路径通过 `vault.getAbstractFileByPath` 解析，因此必须相对库根、使用 `/` 作为分隔符。

### 限制

- **只认 PNG 数据块。** 极老的图标只存 JPEG 2000 或裸 ARGB/RLE 数据，这类文件会给出明确的错误提示，而不是悄悄渲染成错误的样子。
- **只读。** 插件负责显示，不负责提取、转换或编辑；需要这些请用 macOS 上的 `iconutil` 或"预览"。
- **仅桌面端**（`isDesktopOnly: true`），但解析本身与平台无关，在 Windows 和 Linux 上一样能打开 `.icns`。
- **整图读入内存。** 真实图标（通常远小于 1 MB）毫无压力；几百 MB 的文件会明显变慢。

### 安装方式

1. **社区插件市场** —— 上架后：设置 → 第三方插件 → 浏览 → 搜索 **ICNS Preview**。
2. **BRAT** —— 添加 `ChuanfuChen/obsidian-icns-preview` 作为 beta 插件，适合上架前想跟最新代码的情况。
3. **手动安装** —— 下载 `manifest.json`、`main.js`、`styles.css`、`versions.json`，放进 `<库>/.obsidian/plugins/icns-preview/`，重启 Obsidian 后启用。文件夹名必须与插件 `id` 一致。

### 实现说明

解析器默认是防御式的：校验容器头、条目长度与缓冲区边界，截断或损坏的文件会得到一条可读的错误信息，而不是卡死或抛出原始的 `RangeError`。样式表独立放在 `styles.css`，全部使用 Obsidian 主题变量，主题和 CSS 片段都可以覆盖。Base64 转换分块处理缓冲区，避免 1024 px 大图触发调用栈溢出。

插件代码采用 MIT 许可。

- [源码](https://github.com/ChuanfuChen/obsidian-icns-preview)
- [最新版本](https://github.com/ChuanfuChen/obsidian-icns-preview/releases/latest)
- [英文 README](https://github.com/ChuanfuChen/obsidian-icns-preview)

---

## Русский {#russian}

**ICNS Preview** показывает файлы иконок macOS `.icns` прямо в Obsidian — во вкладке, в модальном окне или встроенными в заметку. Контейнер разбирается на чистом JavaScript, автоматически выбирается самое чёткое вложенное изображение, и результат отображается как обычная картинка. Не нужны ни Mac, ни внешние инструменты, ни сторонние библиотеки.

<div class="row justify-content-sm-center">
    <div class="col-sm-11 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/icns-preview-cover.png" title="ICNS Preview" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Файл `.icns` — это оглавление, указывающее на одно и то же изображение в десятках размеров; плагин обходит его, оставляет самый большой PNG-пayload и рисует его.
</div>

### Зачем это нужно

Иконка приложения macOS — это файл `.icns`: небольшой контейнер, в котором один и тот же artwork упакован в размерах 16 px, 32 px, 128 px, 256 px, 512 px и 1024 px. Obsidian классифицирует `.icns` как неподдерживаемое вложение, поэтому щелчок ничего полезного не даёт, а увидеть содержимое, не выходя из приложения, невозможно.

Это важнее, чем кажется, когда хранилище — рабочее место: документируешь Mac- или iOS-приложение и хочешь настоящую иконку на странице, поддерживаешь набор иконок и сравниваешь ревизии, либо пишешь про UI-дизайн, упаковку и публикацию в App Store.

### Что умеет

| Возможность | Подробности |
| --- | --- |
| **Просмотр во вкладке** | Файлы `.icns` открываются в настоящей вкладке Obsidian. Сплиты, стопка вкладок, перетаскивание в новое окно и восстановление сессии работают как обычно. |
| **Модальный предпросмотр** | Открыть иконку в модальном окне, не покидая текущую заметку. |
| **Встраивание в заметку** | Встроить иконку в любую заметку код-блоком `icns`, при необходимости задав фиксированную ширину в пикселях. |
| **Контекстное меню** | Щёлкните правой кнопкой по `.icns`, чтобы выбрать *Предпросмотр во всплывающем окне* или *Открыть в новой вкладке*. |
| **Команды** | Две команды, доступные только при активном файле `.icns`; обе можно назначить на горячие клавиши. |
| **Самое чёткое представление** | Выбирает вариант максимального разрешения, который удаётся декодировать, а не первый попавшийся. |
| **Двуязычный интерфейс** | Пункты меню, имена команд и сообщения об ошибках следуют языку интерфейса Obsidian (English / 简体中文). |
| **Нулевые зависимости** | Чистый CommonJS, без сборки, без сети, без сторонних библиотек; всего три файла. |

### Какое разрешение показывается

Контейнер `.icns` — это последовательность записей, помеченных четырёхсимвольным OSType. Парсер делает четыре шага по порядку:

1. обходит оглавление, пропуская записи не-изображений (`TOC `, `icnV`, `info`, `name`);
2. оставляет только payload, начинающиеся с сигнатуры PNG;
3. читает ширину и высоту `IHDR` у каждого кандидата и оставляет самый большой;
4. при равном числе пикселей откатывается к таблице приоритета OSType.

Поэтому современная иконка показывается как artwork 1024 × 1024, масштабированный под панель, — а не размытый срез 16 × 16, который случайно оказался первой записью.

| OSType | Типичный payload |
| --- | --- |
| `ic07` | 128 × 128 |
| `ic08` | 256 × 256 |
| `ic09` | 512 × 512 |
| `ic10` | 1024 × 1024 |
| `ic11`–`ic14` | Retina и дополнения 16 pt |

### Встраивание в заметку

Укажите в код-блоке `icns` путь относительно корня хранилища; ширина после вертикальной черты фиксирует размер отображения:

````markdown
```icns
Assets/AppIcon.icns
```

```icns
Assets/AppIcon.icns|128
```
````

Щелчок по отрисованной иконке открывает её во вкладке. Путь разрешается через `vault.getAbstractFileByPath`, поэтому он должен быть относительно корня хранилища и использовать `/` как разделитель.

### Ограничения

- **Только PNG-payload.** Очень старые иконки с JPEG 2000 или сырыми данными ARGB/RLE завершаются понятным сообщением об ошибке, вместо того чтобы показать что-то неверное.
- **Только чтение.** Плагин отображает иконки, но не извлекает, не конвертирует и не редактирует их; для этого используйте `iconutil` или приложение «Просмотр» в macOS.
- **Только рабочий стол** (`isDesktopOnly: true`), хотя сам парсинг платформенно-независим и одинаково работает в Windows и Linux.
- **Иконки полностью читаются в память.** Для настоящих `.icns` (обычно намного меньше 1 МБ) это не проблема; файл в несколько сотен МБ будет тормозить.

### Установка

1. **Каталог сообщества** — после публикации: *Settings → Community plugins → Browse*, найти **ICNS Preview**.
2. **BRAT** — добавить `ChuanfuChen/obsidian-icns-preview` как beta-плагин, чтобы получать сборки до официального листинга.
3. **Вручную** — скачать `manifest.json`, `main.js`, `styles.css` и `versions.json` в `<vault>/.obsidian/plugins/icns-preview/`, затем перезапустить Obsidian и включить плагин. Имя папки должно совпадать с `id` плагина.

### Заметки о реализации

Парсер по умолчанию защитный: он проверяет заголовок контейнера, длины записей и границы буфера, поэтому обрезанный или повреждённый файл завершается читаемым сообщением, а не зависанием или сырым `RangeError`. Стили живут в `styles.css` и используют переменные темы Obsidian, так что темы и CSS-сниппеты могут их переопределять. Преобразование Base64 обрабатывает буфер по блокам, чтобы большие представления 1024 px не переполняли стек вызовов.

Код плагина лицензирован MIT.

- [Исходный код](https://github.com/ChuanfuChen/obsidian-icns-preview)
- [Последний релиз](https://github.com/ChuanfuChen/obsidian-icns-preview/releases/latest)

<p style="text-align:right" class="proj-lang-nav"><a href="#top">English</a> · <a href="#chinese">中文</a> · <a href="#russian">Русский</a></p>
