---
layout: page
title: Code Studio
description: Edit code files in a real CodeMirror editor inside Obsidian, with live HTML/JSON/CSV/BibTeX preview, notebook, mail, saved-page and reference-list viewers, and in-app execution.
img: assets/img/code-studio-cover.png
importance: 1
category: obsidian
github: https://github.com/ChuanfuChen/obsidian-code-studio
hide_description: true
---

<p style="text-align:right" class="proj-lang-nav"><a href="#top">English</a> · <a href="#chinese">中文</a> · <a href="#russian">Русский</a></p>

**Code Studio** gives Obsidian the file types it treats as dead weight. A `.py`, `.js`, `.ts`, `.go` or `.rs` file opens in a real CodeMirror 6 editor — highlighting, folding, search, autosave — and next to it the same file can be read as a rendered page, a JSON tree, a CSV table, a bibliography, an email, a Jupyter notebook or a saved web page. Scripts run in place, with their output streaming into a panel.

It is the largest of the plugins I use daily: one `main.js`, a permissive licence, and no network request at any point.

<div class="row justify-content-sm-center">
    <div class="col-sm-11 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/code-studio-cover.png" title="Code Studio" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    A file in the vault, a real editor, a run button and an output panel — the whole loop stays inside Obsidian.
</div>

## The problem it solves

Obsidian draws a file it does not recognise as an attachment card. For code that means clicking `main.py` opens an empty tab, and reading ten lines costs a jump to VS Code; for a `.ipynb` it means the raw JSON; for a bibliography it means the BibTeX source; for a saved page it means a grey card that tells you nothing about what is inside.

Code Studio registers the extensions as first-class file views, so the file opens as itself.

## The editor

| | |
| --- | --- |
| **Real editor** | CodeMirror 6 with highlighting, line numbers, folding, bracket matching and auto-close, indent guides, search and replace, multiple cursors, rectangular selection, per-language indentation. |
| **Autosave** | Two seconds after you stop typing the file is written back; `Cmd/Ctrl+S` saves immediately. The toolbar shows *Saved* / *Saving…* / *Unsaved*. |
| **30+ languages** | Python, JS/TS/JSX/TSX, JSON, HTML, CSS/SCSS, C/C++, C#, Java, Kotlin, Scala, Dart, Objective-C, Go, Rust, PHP, SQL, YAML, TOML, XML/SVG, shell, PowerShell, Ruby, Lua, Perl, R, Julia, MATLAB, Haskell, OCaml, Clojure, Swift, LaTeX, Dockerfile, Nginx, Diff, CMake, Verilog, Fortran, BibTeX — plus filename detection for `Dockerfile`, `Makefile`, `CMakeLists.txt`, `.env`, `.gitignore`. |
| **Theme-native colours** | Highlighting uses Obsidian's own `--code-*` variables, so it follows every light and dark theme instead of shipping a palette of its own. |
| **Bilingual UI** | Command names, settings and messages follow the interface language (English / 简体中文). |

## The preview pane

The right-hand pane is not a generic "render the file" switch; each format gets its own reader:

- **HTML and SVG** render in a sandboxed iframe; **JSON, YAML and XML** become collapsible trees; **CSV/TSV** becomes a table.
- **`.bib`, `.ris` and `.enw`** become reference lists — type badge, year, key, title with LaTeX accents resolved, authors, venue with volume and pages, DOI and arXiv links, a filter box, and broken records reported with their line numbers rather than swallowing the rest.
- **`.eml`** opens as mail: header, body in a scriptless iframe with remote images blocked until you ask, attachments listed and saveable next to the file. The MIME reader is written for the plugin — folded headers, RFC 2047 words, base64, quoted-printable, nested multipart, `message/rfc822`, RFC 2231 filenames.
- **`.ipynb`** opens as the notebook: markdown cells through Obsidian's own renderer, code cells highlighted with the kernel's language and execution counts in the gutter, outputs under the code — inline images, pandas tables on a white sheet, tracebacks in red — with the untrusted HTML sanitised inside a shadow root. Nothing executes; a rendered cell is not a live kernel.
- **Everything else** gets a symbol outline you can click to jump to a declaration.

## Code inside notes

`![[script.py]]` behaves like an embedded image: a highlighted, read-only block with a language badge, line numbers, a copy button and a pencil that opens the file in the editor. `#L12-L30` narrows it to one range, a line cap keeps a long file from pushing the note apart, and the copy button still copies the whole file. Bibliographies, mail and notebooks paint their cards and cells instead of their source.

Fenced code blocks get the same treatment: a numbered gutter and the language's own logo — 43 of them, inlined as SVG at build time, Python's two-tone snake and JavaScript's badge included — in both reading view and live preview. The block text is never modified, so copy, search and export behave exactly as before.

## Run, in place

On desktop the Run button executes the file and streams stdout and stderr into a panel with the exit code, a duration, a Stop button and a 30-second timeout. Nothing runs until you confirm, and the dialog shows the exact command. Each extension has a command template (`python3 {file}`, `node {file}`, `go run {file}`…), overridable per type in settings; there is no shell in between, so pipes and `&&` belong in a `.sh` file.

## Saved pages

`.webarchive` (Safari), `.mhtml` / `.mht` (Chrome, Edge, Internet Explorer) and `.enex` (Evernote) open in a reader view: the archive is unpacked in memory and every `src`, `href`, `srcset`, `url(…)` and `cid:` reference is rewritten to point at bytes the file already holds, with stylesheets inlined against their own URL and `@import` followed through. A page saved in 2019 renders what it captured, offline, with scripts forbidden by CSP. The toolbar reports the source URL, the save date and how many resources were inlined, and can show the reconstructed HTML when a layout looks wrong.

## Install

1. **Community directory** — *Settings → Community plugins → Browse*, search **Code Studio**, then *Install → Enable*.
2. **BRAT** — add `ChuanfuChen/obsidian-code-studio` as a beta plugin.
3. **Manual** — put `main.js`, `manifest.json` and `styles.css` from the latest release into `<vault>/.obsidian/plugins/code-studio/`, then reload.

## Limits worth knowing

- **Running is desktop only.** Preview, editing and every reader work on mobile; a process cannot be spawned there.
- **A virtualenv is not detected.** Point the interpreter override at `.venv/bin/python` when a script needs one.
- **No live kernel.** Notebooks render their recorded outputs; cells are not executed, and nothing is editable inside the preview.
- **Preview is read-only by design.** The editor is the single source of truth, so there is no second copy of the file to drift out of sync.

MIT licensed, no telemetry, no bundled binaries. The repository ships the source, a changelog, and `THIRD-PARTY-NOTICES.md` for the Devicon marks.

- [Source code](https://github.com/ChuanfuChen/obsidian-code-studio)
- [Latest release](https://github.com/ChuanfuChen/obsidian-code-studio/releases/latest)
- [中文 README](https://github.com/ChuanfuChen/obsidian-code-studio/blob/main/README.zh-CN.md)

---

## 中文 {#chinese}

**Code Studio** 把 Obsidian 当成"死附件"的那些文件类型接进来。`.py`、`.js`、`.ts`、`.go`、`.rs` 在真正的 CodeMirror 6 编辑器里打开——高亮、折叠、搜索、自动保存；同一份文件还能在右侧当网页、JSON 树、CSV 表格、参考文献、邮件、Jupyter 笔记本或存下来的网页来读。脚本可以就地运行，输出流进面板。

这是我日常用得最多的一个插件：一个 `main.js`、宽松许可，全程不发网络请求。

<div class="row justify-content-sm-center">
    <div class="col-sm-11 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/code-studio-cover.png" title="Code Studio" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    库里的文件、真编辑器、运行按钮和输出面板——整个闭环都留在 Obsidian 里。
</div>

### 它解决的问题

Obsidian 遇到不认识的扩展名，一律画成附件卡片。结果是：点 `main.py` 打开一片空白，读十行代码得跳去 VS Code；`.ipynb` 只能看原始 JSON；参考文献看到的是 BibTeX 源码；存下来的网页只是一张灰色卡片，看不出里面是什么。

Code Studio 把这些扩展名注册成一等文件视图，文件就以它自己的样子打开。

### 编辑器

| | |
| --- | --- |
| **真编辑器** | CodeMirror 6：高亮、行号、折叠、括号匹配与自动补全、缩进参考线、查找替换、多光标、矩形选择、按语言缩进。 |
| **自动保存** | 停止输入 2 秒后写回文件，`Cmd/Ctrl+S` 立即保存；工具栏显示"已保存 / 保存中 / 未保存"。 |
| **30+ 种语言** | Python、JS/TS/JSX/TSX、JSON、HTML、CSS/SCSS、C/C++、C#、Java、Kotlin、Scala、Dart、Objective-C、Go、Rust、PHP、SQL、YAML、TOML、XML/SVG、shell、PowerShell、Ruby、Lua、Perl、R、Julia、MATLAB、Haskell、OCaml、Clojure、Swift、LaTeX、Dockerfile、Nginx、Diff、CMake、Verilog、Fortran、BibTeX，另按文件名识别 `Dockerfile`、`Makefile`、`CMakeLists.txt`、`.env`、`.gitignore`。 |
| **跟随主题配色** | 高亮使用 Obsidian 自己的 `--code-*` 变量，明暗主题切换都跟着走，不另带一套色板。 |
| **双语界面** | 命令名、设置项与提示跟随界面语言（English / 简体中文）。 |

### 预览面板

右侧不是一个笼统的"渲染"开关，每种格式都有自己的读取器：

- **HTML 与 SVG** 在沙箱 iframe 里渲染；**JSON、YAML、XML** 变成可折叠树；**CSV/TSV** 变成表格。
- **`.bib`、`.ris`、`.enw`** 变成参考文献列表——类型徽章、年份、引用键、还原 LaTeX 重音的标题、作者、期刊卷期页码、DOI 与 arXiv 链接，长列表带过滤框；坏记录连同行号列在上面，不会把其余条目一起吞掉。
- **`.eml`** 按邮件打开：头部、正文（无脚本 iframe，远程图片默认拦截，需手动加载）、附件列表并可存到文件旁。MIME 解析器是为这个插件写的——折行头部、RFC 2047 编码字、base64、quoted-printable、嵌套 multipart、`message/rfc822`、RFC 2231 文件名。
- **`.ipynb`** 按笔记本打开：markdown 单元走 Obsidian 自己的渲染器，代码单元按内核语言高亮、行号处显示执行序号，输出贴在代码下方——内联图片、白底上的 pandas 表格、红色的 traceback——不可信的 HTML 先清洗再放进 shadow root。这里不执行任何东西：渲染出来的单元不是活内核。
- **其他文件**给出符号大纲，点一下跳到声明处。

### 笔记里的代码

`![[script.py]]` 和内嵌图片一个用法：只读高亮块，带语言徽章、行号、复制按钮，以及一个把文件送进编辑器的铅笔按钮。加 `#L12-L30` 只看某一段；超过行数上限会截断并标出剩余，复制按钮仍复制整份文件。参考文献、邮件、笔记本嵌入时画的是卡片与单元，而不是源码。

围栏代码块享受同样待遇：左侧行号槽 + 语言自己的图标（共 43 个，构建时内联为 SVG，Python 的蓝黄蛇、JavaScript 的黄色徽章都在），阅读视图与实时预览都生效。代码文本一个字符都不改，复制、搜索、导出行为与原来完全一致。

### 就地运行

桌面端点运行按钮执行文件，stdout 与 stderr 流进面板，附退出码、耗时、停止按钮和默认 30 秒超时。未确认前不会执行，确认框里写明具体命令。每种扩展名都有命令模板（`python3 {file}`、`node {file}`、`go run {file}` 等），可在设置里按类型覆盖；中间不过 shell，管道和 `&&` 请写进 `.sh`。

### 存下来的网页

`.webarchive`（Safari）、`.mhtml` / `.mht`（Chrome、Edge、旧版 IE）与 `.enex`（Evernote）按阅读视图打开：归档在内存里解开，标记与 CSS 里的每个 `src`、`href`、`srcset`、`url(…)`、`cid:` 都改写成文件自身已有的字节，样式表按其原始 URL 内联、`@import` 一路跟进。2019 年存下的网页，离线时长相仍是当年那样，脚本被 CSP 一律禁止。工具栏会报告来源 URL、保存日期与内联资源数量，布局异常时可以切到重建后的 HTML 源码。

### 安装

1. **社区插件市场** —— 设置 → 第三方插件 → 浏览 → 搜索 **Code Studio** → 安装并启用。
2. **BRAT** —— 添加 `ChuanfuChen/obsidian-code-studio` 作为 beta 插件。
3. **手动** —— 从最新 Release 取 `main.js`、`manifest.json`、`styles.css` 放进 `<库>/.obsidian/plugins/code-studio/`，重启 Obsidian。

### 需要知道的限制

- **运行仅限桌面端。** 预览、编辑与各类读取器在移动端都能用，但移动端无法启动进程。
- **不自动识别虚拟环境。** 脚本需要 venv 时，把解释器覆盖指到 `.venv/bin/python`。
- **没有活内核。** 笔记本渲染的是已记录的输出，单元不执行，预览里也不可编辑。
- **预览刻意只读。** 编辑器是唯一真相来源，不会出现第二份内容漂移的副本。

MIT 许可，无遥测、无内置二进制。仓库里带源码、变更日志，以及 Devicon 图标对应的 `THIRD-PARTY-NOTICES.md`。

- [源码](https://github.com/ChuanfuChen/obsidian-code-studio)
- [最新版本](https://github.com/ChuanfuChen/obsidian-code-studio/releases/latest)
- [英文 README](https://github.com/ChuanfuChen/obsidian-code-studio)

---

## Русский {#russian}

**Code Studio** подключает к Obsidian те типы файлов, которые тот считает «мёртвым грузом». Файл `.py`, `.js`, `.ts`, `.go` или `.rs` открывается в настоящем редакторе CodeMirror 6 — подсветка, сворачивание, поиск, автосохранение, — а рядом тот же файл можно читать как отрисованную страницу, JSON-дерево, CSV-таблицу, библиографию, письмо, Jupyter-блокнот или сохранённую веб-страницу. Скрипты выполняются прямо на месте, а их вывод потоково поступает в панель.

Это самый крупный из плагинов, которыми я пользуюсь каждый день: один `main.js`, свободная лицензия и ни одного сетевого запроса.

<div class="row justify-content-sm-center">
    <div class="col-sm-11 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/code-studio-cover.png" title="Code Studio" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Файл в хранилище, настоящий редактор, кнопка запуска и панель вывода — весь цикл остаётся внутри Obsidian.
</div>

### Какую проблему он решает

Незнакомое расширение Obsidian рисует как карточку вложения. Для кода это значит, что щелчок по `main.py` открывает пустую вкладку, а чтобы прочитать десять строк, нужно переключиться в VS Code; для `.ipynb` — это сырой JSON; для библиографии — исходник BibTeX; для сохранённой страницы — серая карточка, по которой не понять, что внутри.

Code Studio регистрирует эти расширения как полноценные представления файлов, поэтому файл открывается самим собой.

### Редактор

| | |
| --- | --- |
| **Настоящий редактор** | CodeMirror 6 с подсветкой, номерами строк, сворачиванием, сопоставлением скобок и автозакрытием, направляющими отступа, поиском и заменой, множественными курсорами, прямоугольным выделением и отступами для каждого языка. |
| **Автосохранение** | Через две секунды после остановки ввода файл записывается обратно; `Cmd/Ctrl+S` сохраняет сразу. Панель инструментов показывает *Сохранено* / *Сохранение…* / *Не сохранено*. |
| **30+ языков** | Python, JS/TS/JSX/TSX, JSON, HTML, CSS/SCSS, C/C++, C#, Java, Kotlin, Scala, Dart, Objective-C, Go, Rust, PHP, SQL, YAML, TOML, XML/SVG, shell, PowerShell, Ruby, Lua, Perl, R, Julia, MATLAB, Haskell, OCaml, Clojure, Swift, LaTeX, Dockerfile, Nginx, Diff, CMake, Verilog, Fortran, BibTeX — плюс определение по имени файла для `Dockerfile`, `Makefile`, `CMakeLists.txt`, `.env`, `.gitignore`. |
| **Цвета в тему** | Подсветка использует собственные переменные Obsidian `--code-*`, поэтому следует каждой светлой и тёмной теме, а не поставляет свой палитру. |
| **Двуязычный интерфейс** | Имена команд, настройки и сообщения следуют языку интерфейса (English / 简体中文). |

### Панель предпросмотра

Правая панель — не универсальный переключатель «отрисовать файл»; для каждого формата свой читатель:

- **HTML и SVG** рендерятся в изолированном iframe; **JSON, YAML и XML** превращаются в сворачиваемые деревья; **CSV/TSV** — в таблицу.
- **`.bib`, `.ris` и `.enw`** становятся списком источников — значок типа, год, ключ, заголовок с восстановленными акцентами LaTeX, авторы, журнал с томом и страницами, ссылки DOI и arXiv, поле фильтра; повреждённые записи сообщаются с номером строки, а не проглатывают остальные.
- **`.eml`** открывается как письмо: заголовки, тело в iframe без скриптов с заблокированными удалёнными изображениями до вашего разрешения, список вложений с возможностью сохранить их рядом с файлом. MIME-читатель написан специально для плагина — свёрнутые заголовки, слова RFC 2047, base64, quoted-printable, вложенный multipart, `message/rfc822`, имена файлов RFC 2231.
- **`.ipynb`** открывается как блокнот: markdown-ячейки через собственный рендерер Obsidian, кодовые ячейки с подсветкой языка ядра и номерами выполнения в желобе, вывод под кодом — встроенные изображения, таблицы pandas на белом листе, трассировки ошибок красным, — а недоверенный HTML очищается внутри shadow root. Ничего не выполняется: отрисованная ячейка не является живым ядром.
- **Всё остальное** получает контур символов, по щелчку на который можно перейти к объявлению.

### Код в заметках

`![[script.py]]` ведёт себя как встроенное изображение: блок с подсветкой только для чтения, значком языка, номерами строк, кнопкой копирования и карандашом, открывающим файл в редакторе. `#L12-L30` сужает его до одного диапазона, ограничение по числу строк не даёт длинному файлу раздуть заметку, а кнопка копирования всё равно копирует весь файл. Библиографии, письма и блокноты рисуют свои карточки и ячейки вместо исходника.

Ограждённые кодовые блоки получают то же самое: нумерованный желоб и собственный логотип языка — их 43, встроены как SVG при сборке, включая двухцветную змею Python и значок JavaScript, — и в режиме чтения, и в Live Preview. Текст блока никогда не меняется, поэтому копирование, поиск и экспорт ведут себя ровно как раньше.

### Запуск на месте

На рабочем столе кнопка «Запустить» выполняет файл и передаёт stdout и stderr в панель с кодом выхода, длительностью, кнопкой «Стоп» и таймаутом 30 секунд. Пока вы не подтвердите, ничего не запускается, а в диалоге показана точная команда. У каждого расширения есть шаблон команды (`python3 {file}`, `node {file}`, `go run {file}`…), переопределяемый по типу в настройках; промежуточного shell нет, поэтому пайпы и `&&` стоит писать в `.sh`-файле.

### Сохранённые страницы

`.webarchive` (Safari), `.mhtml` / `.mht` (Chrome, Edge, Internet Explorer) и `.enex` (Evernote) открываются в режиме чтения: архив распаковывается в памяти, и каждая ссылка `src`, `href`, `srcset`, `url(…)` и `cid:` переписывается на байты, которые уже есть в файле; таблицы стилей встраиваются по собственному URL, а `@import` проходит рекурсивно. Страница, сохранённая в 2019 году, выглядит так, как была захвачена, офлайн, со скриптами, запрещёнными CSP. Панель инструментов сообщает исходный URL, дату сохранения и число встроенных ресурсов, а при кривой вёрстке можно показать восстановленный HTML.

### Установка

1. **Каталог сообщества** — *Settings → Community plugins → Browse*, найти **Code Studio**, затем *Install → Enable*.
2. **BRAT** — добавить `ChuanfuChen/obsidian-code-studio` как beta-плагин.
3. **Вручную** — положить `main.js`, `manifest.json` и `styles.css` из последнего релиза в `<vault>/.obsidian/plugins/code-studio/`, затем перезагрузить.

### Ограничения, которые стоит знать

- **Запуск только на рабочем столе.** Предпросмотр, редактирование и все читатели работают на мобильных; запустить процесс там нельзя.
- **Виртуальное окружение не определяется автоматически.** Если скрипту нужен venv, укажите переопределение интерпретатора на `.venv/bin/python`.
- **Нет живого ядра.** Блокнот показывает записанные выводы; ячейки не выполняются, и внутри предпросмотра ничего нельзя редактировать.
- **Предпросмотр намеренно только для чтения.** Единственный источник правды — редактор, поэтому нет второй копии файла, способной рассинхронизироваться.

Лицензия MIT, без телеметрии и встроенных бинарников. В репозитории лежат исходники, журнал изменений и `THIRD-PARTY-NOTICES.md` для значков Devicon.

- [Исходный код](https://github.com/ChuanfuChen/obsidian-code-studio)
- [Последний релиз](https://github.com/ChuanfuChen/obsidian-code-studio/releases/latest)

<p style="text-align:right" class="proj-lang-nav"><a href="#top">English</a> · <a href="#chinese">中文</a> · <a href="#russian">Русский</a></p>
