# 站点多语言（EN / 中文 / Русский）设计说明与维护手册

本文件说明 `chuanfuchen.github.io` 的三语切换是怎么实现的、以后怎么加译文、以及翻译时哪些该译、哪些不能译。

---

## 1. 设计目标与取舍

| 需求 | 方案 | 原因 |
| --- | --- | --- |
| 一键切换，且停留在“同一页” | 导航栏右侧三段式胶囊 `EN / 中文 / РУ`，每段是一个真实 `<a>` 链接 | 一次点击即跳转；禁用 JS 也能用；可右键新开标签页 |
| 每个页面单独翻译，逐步补齐 | 页面用 `lang_ref` 配对，语言在 URL 前缀上（`/`、`/zh/`、`/ru/`） | 译文是真实 HTML，Google 能分别收录；分享链接自带语言 |
| 没翻译的页面不能 404 | `_plugins/i18n.rb` 自动生成英文兜底副本，并在页顶显示提示条 | 切换永远不会断链；译文上线后自动替换，不用改任何链接 |
| 翻译要准确、可复核 | 译文与原文分开存放、`translation_status: draft` 标记、`bin/i18n-status` 覆盖率报表 | 原文和译文各自可 diff；未复核的译文在页面上明确标注 |
| 搜索引擎正确理解三语版本 | `<link rel="alternate" hreflang>` + `x-default` 指向英文 | 避免三份内容互相竞争排名 |

**为什么不用纯前端切换（JS 换文字）**：正文不在 HTML 里，Google 只索引到英文；分享出去的 `/zh/` 链接打开是英文；切换时页面闪烁。对学术主页来说，论文与个人介绍被正确索引比省事更重要。

**URL 约定**

```
/                    英文首页          /zh/                 中文首页          /ru/                 俄文首页
/publications/       英文论文          /zh/publications/    中文论文          /ru/publications/    俄文论文
/news/  /cv/  /teaching/  /projects/  /repositories/  /blog/  … 同理
```

---

## 2. 目录与文件

```
_data/i18n_languages.yml     语言清单（唯一真源：代码、名称、hreflang、首页）
_data/i18n/en.yml            界面文案，英文（基准）
_data/i18n/zh.yml            界面文案，中文
_data/i18n/ru.yml            界面文案，俄文
_data/translations/news.yml  news 条目的逐条译文（按文件名做 key）
_data/translations/*.yml     其他集合同理（projects.yml …）
_pages/about.md              英文页，front matter 里 lang: en + lang_ref: about
_pages/zh/about.md           中文页，permalink: /zh/ + lang_ref: about
_pages/ru/about.md           俄文页，同上
_includes/i18n/switcher.liquid       导航栏胶囊
_includes/i18n/fallback-notice.liquid 兜底 / 草稿提示条
_includes/i18n/alternates.liquid      hreflang
_plugins/i18n.rb             t / lang_url 过滤器 + 兜底页生成器
_sass/_base.scss             .i18n-switch / .i18n-notice 样式
assets/js/i18n.js            记住语言偏好（可选自动跳转）
bin/i18n-status              翻译覆盖率报表
```

**站点名也跟着语言走**：`_data/i18n/zh.yml` 与 `ru.yml` 的 `meta.brand`（中文「陈川福」、俄文「Чэнь Чуаньфу」）会替换导航栏左上角的姓名；英文不设该键，沿用 `_config.yml` 的 `first_name` / `last_name`。首页（about 页）按主题原有逻辑不显示站点名，所以只有在子页面上能看到它。

**长标签的版面适配**：俄文导航比英文宽约 1.4 倍。样式规则是——≥1200px 时导航容器放宽到 1320px；1100–1199px 隐藏左侧姓名、字号降到 0.84rem；768–1099px 允许换行；<768px 收进折叠菜单（胶囊置底、右对齐）。所有断点都验证过不产生横向滚动。

---

## 3. 新增一个页面的译文（以 `publications` 为例）

**第 1 步**：英文页声明配对键（只写一次）

```yaml
---
layout: page
lang: en
lang_ref: publications   # 稳定不变的配对键，改标题、改 URL 都不影响
permalink: /publications/
title: publications
---
```

**第 2 步**：新建 `_pages/zh/publications.md`

```yaml
---
layout: page
lang: zh
lang_ref: publications        # 必须与英文页完全一致
permalink: /zh/publications/  # 规则：/zh + 英文 permalink
title: 论文                    # 自己的标题，会显示在 H1 与导航（导航优先取 _data/i18n/zh.yml 的 nav.*）
description: 经同行评议的期刊论文与会议论文，按发表时间倒序排列。
nav: true
nav_order: 2                  # 与英文页保持一致，保证三语导航顺序相同
---

{% include bib_search.liquid %}
<div class="publications">
{% bibliography %}
</div>
```

**第 3 步**：核对

```bash
bin/i18n-status        # publications 一行应出现 zh
bundle exec jekyll serve
```

> 只要 `lang_ref` 相同，导航栏胶囊、hreflang、兜底页都会自动认出来，**不需要在任何地方登记这个新页面**。

页面正文较长的（about / repositories / teaching），整篇重写 `---` 之后的部分即可；纯结构页（publications / news / blog）只需译标题与描述，正文照抄。

---

## 4. 新增一条 news / project 的译文

条目级内容（news、projects）不复制文件，只追加译文，避免日期、链接出现两份：

```yaml
# _data/translations/news.yml
announcement_3:
  zh:
    text: 获批国家自然科学基金青年项目
  ru:
    text: Получен грант РФФИ для молодых учёных
```

* key = 文件名去掉 `.md`（Jekyll 的 `doc.slug`）。
* inline 条目用 `text`，独立页面条目用 `title`（正文另开译文页）。
* 缺哪个语言就自动回退英文，不会留空。

模板侧已经写好：

```liquid
{% assign item_tr = site.data.translations.news[item.slug] %}
{{ item_tr[page.lang].text | default: item.content }}
```

---

## 5. 兜底页（还没翻译的页面）

`_plugins/i18n.rb` 在构建时为每个 `lang: en` + `lang_ref: X` 的页面生成 `/zh/…`、`/ru/…` 副本：

* 内容仍是英文，页顶显示：“此页尚未翻译成中文，以下为英文原文。”并给一个“英文原文”链接；
* 一旦你写好同 `lang_ref` 的译文页，生成器检测到后**不再生成**兜底页，切换按钮的 `is-fallback` 灰度样式也随之消失；
* 不想参与的语言副本：在该页 front matter 加 `i18n_skip: true`（`404.md` 已加）；
* 分页页（`/blog/`）不自动生成，中文/俄文博客页是手写的，一次列出全部文章。

---

## 6. 翻译准则（“准确”到底指什么）

学术主页的翻译不是把每个词都换成中文，而是**让读者得到同样的信息，且不制造原文没有的事实**。

### 必须译

* 页面标题、描述、导航标签；
* 个人简介、教学经历、项目说明、新闻正文；
* 界面文案（按钮、提示、分页、无障碍标签）。

### 不要译

| 内容 | 处理方式 | 理由 |
| --- | --- | --- |
| 论文标题、期刊名、作者名 | 保留英文原文 | 学术检索以英文题录为准；译名会让引用对不上 |
| 学位、机构、项目专有名词 | 首次出现给“中文（英文/俄文原文）” | 便于核对，如 物理—数学科学博士（Ph.D.） |
| 代码、命令、文件名、插件 id | 原样保留 | 译了会失效 |
| 人名 | 中文页用中文名（陈川福）；俄文页用俄文转写（Чэнь Чуаньфу），首次出现附拉丁写法 | 三种语言各自可读、可检索 |

### 术语表（三语统一用词）

| English | 中文 | Русский |
| --- | --- | --- |
| ionosphere | 电离层 | ионосфера |
| total electron content (TEC) | 总电子含量（TEC） | полное электронное содержание (ПЭС, TEC) |
| global electron content (GEC) | 全球电子含量（GEC） | глобальное электронное содержание (GEC) |
| GNSS | 全球导航卫星系统（GNSS） | ГНСС |
| BDGIM | 北斗全球电离层模型（BDGIM） | глобальная ионосферная модель BeiDou (BDGIM) |
| NeQuick-G | 伽利略 NeQuick-G 模型 | модель NeQuick-G (Galileo) |
| AltBOC | 交替二进制偏移载波（AltBOC） | модуляция AltBOC |
| Associate Professor | 副教授 | доцент |
| Ph.D. (Russian kand. nauk) | 物理—数学科学博士（Ph.D.；禁用“副博士”） | кандидат физико-математических наук |
| Lomonosov Moscow State University | 罗蒙诺索夫莫斯科国立大学 | МГУ имени М. В. Ломоносова |

> 术语规则（2026-12-30 用户确定，长期有效）：俄语 кандидат наук（Candidate of Sciences，旧译“副博士/候选博士”）中文一律译“博士”，**禁止使用“副博士”**，例如“物理数学博士学位”“博士论文答辩”“指导博士论文”；俄语 доктор наук（Doctor of Sciences）可译“科学博士（大博士）”。

### 质量门槛

1. 数字、日期、机构名逐项对照原文，不增删；
2. 专有名词首次出现带原文；
3. 中文用书面语，不用机翻腔（“致力于”“旨在”滥用）；
4. 俄文用学术书面语，人名、机构名按俄文规范转写，格变位正确；
5. 译文由第二人（或母语者）过一遍后，删除 front matter 里的 `translation_status: draft`。

---

## 7. 当前进度

```
$ bin/i18n-status
Pages  (lang_ref → en, zh, ru)
----------------------------------------------------------------
about               en   zh   ru
blog                en   zh   ru
bookshelf           en    –    –  (fallback: zh, ru)
cv                  en   zh   ru
news                en   zh   ru
people              en    –    –  (fallback: zh, ru)
projects            en   zh   ru
publications        en   zh   ru
repositories        en   zh    –  (fallback: ru)
submenus            en    –    –  (fallback: zh, ru)
teaching            en   zh   ru

Items  (_data/translations/*.yml)
news               zh: 2/2
news               ru: 2/2

UI keys  (_data/i18n/*.yml)
en: 44 keys
zh: 44/44 keys
ru: 44/44 keys
```

带 `–` 的页面不是 404，而是自动生成的英文兜底页（页顶有提示条），补上同 `lang_ref` 的译文后自动消失。

剩余项按优先级：

1. `repositories` 俄文（技术长文，建议人工精译后再上）；
2. `people`：三位合作者的简介，需本人确认后再译，避免替他人措辞；
3. `bookshelf`：只需译页面说明与书名说明，书名本身按惯例保留原文；
4. `submenus`：主题自带的“更多”下拉演示页（里面只有书架），如果不想要，把 `_pages/dropdown.md` 改成 `nav: false` 即可，三语导航会同时消失。

正文之外的空白：

* 论文题录（标题、作者、期刊）按学术惯例保留英文，译文只覆盖页面标题、描述与界面按钮；
* 博客文章（`_posts/`）目前按单语处理：中文/俄文博客索引会列出全部文章，点进去是英文正文，语言胶囊会把你送回对应语言的首页。逐篇文章出译文需要把配对逻辑从“页面”扩展到“文章集合”（`site.posts`），属于下一步工作；现有 `lang_ref` 约定可以直接沿用。

## 8. 语言偏好与自动跳转

`assets/js/i18n.js` 会把当前语言写入 `localStorage.preferred-lang`。默认**不**自动跳转（避免搜索引擎和首次访问被劫持）。需要“记住上次语言、下次直接进中文”时，在 `_config.yml` 打开：

```yaml
i18n:
  enabled: true
  auto_redirect: true
```

---

## 9. 部署

GitHub Actions 用 `bundle exec jekyll build` 构建（`.github/workflows/deploy.yml`），自定义插件会正常执行，**不需要新增任何 gem 或 npm 包**。

本地预览：

```bash
bundle exec jekyll serve --livereload
# 检查清单：/  /zh/  /ru/  三语导航顺序是否一致；
# 切换胶囊是否停留在同一页；未译页面是否出现提示条；
# 查看源代码是否有 hreflang；禁用 JS 后切换是否仍可用。
```
