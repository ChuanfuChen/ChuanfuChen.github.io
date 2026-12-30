---
layout: page
lang: zh
lang_ref: repositories
permalink: /zh/repositories/
title: 开源仓库
description: 为我自己科研笔记库写的本地优先工具——把 Obsidian 打不开的文件类型接进来。
nav: true
nav_order: 4
---

下面这些工具，起点都是我自己库里的一个打不开的文件：手机上拍的照片、一个应用图标、一份从 Pages 导出的文档、一个点开只有空白页的 Python 脚本。四个插件都在本机完成解析——不联网、不上传、不上报，也不依赖任何外部可执行程序。源码公开，issue 一直开着，许可证宽松。

## 插件

<div class="row row-cols-1 row-cols-md-3">
  {% for repo in site.data.repositories.repositories %}
  <div class="col mb-4">
    <div style="height:100%;display:flex;flex-direction:column;padding:1rem 1.1rem;border:1px solid var(--global-divider-color);border-radius:8px;background:var(--global-card-bg-color);">
      <h3 style="font-size:1.02rem;font-weight:600;margin:0 0 .5rem;">{{ repo.name }}</h3>
      <p style="font-size:.88rem;line-height:1.5;margin:0 0 .75rem;">{{ repo.desc_zh }}</p>
      <p style="font-size:.75rem;line-height:1.5;margin:0 0 .9rem;color:var(--global-text-color-light, #828282);">{{ repo.files }} · Obsidian ≥ {{ repo.min_app }} · {{ repo.platform_zh }} · {{ repo.license }}</p>
      <p style="margin:auto 0 0;font-size:.82rem;">
        <a href="https://github.com/{{ repo.repo }}" style="color:var(--global-theme-color, #2b6cb0);text-decoration:none;">源码</a>
        <span style="color:var(--global-divider-color, #ddd);margin:0 .5rem;">|</span>
        <a href="https://github.com/{{ repo.repo }}/releases" style="color:var(--global-theme-color, #2b6cb0);text-decoration:none;">下载</a>
        {% if repo.case_slug %}
        <span style="color:var(--global-divider-color, #ddd);margin:0 .5rem;">|</span>
        <a href="{{ '/projects/' | append: repo.case_slug | append: '/' | lang_url | relative_url }}" style="color:var(--global-theme-color, #2b6cb0);text-decoration:none;">案例故事</a>
        {% endif %}
      </p>
    </div>
  </div>
  {% endfor %}
</div>

*平台说明：iWork 与 Code Studio 的 manifest 都没有标 `isDesktopOnly`，但两者都是按桌面版设计和测试的；运行脚本本身也只有桌面端能做。*

### 安装

四个都是普通社区插件，按你的习惯选一种方式。

1. **社区插件市场** —— 上架后：*设置 → 第三方插件 → 浏览*，搜索插件名。
2. **BRAT**（跟进更新最快）：先装 [BRAT](https://github.com/TfTHacker/obsidian42-brat)，执行 *BRAT: Add a beta plugin*，一次粘一个仓库地址：

```
ChuanfuChen/obsidian-code-studio
ChuanfuChen/obsidian-heic-preview
ChuanfuChen/obsidian-icns-preview
ChuanfuChen/obsidian-iwork-preview
```

3. **手动安装** —— 从最新 Release 下载 `main.js`、`manifest.json`、`styles.css`（ICNS 还需要 `versions.json`），放进 `<你的库>/.obsidian/plugins/<插件 id>/`，然后重启 Obsidian。

文件夹名必须等于插件 id：`code-studio`、`heic-image-preview`、`icns-preview`、`iwork-preview`。同一种扩展名不要让两个插件同时接管——后加载的那个生效。

### 能力边界

- **HEIC**：用编译成 WebAssembly 的 libheif 解 8 位 sRGB。HDR 与 10 位文件会做色调映射降位；1200 万像素照片首次解码约 80–150 ms（4800 万像素 0.4–1 s），之后走 192 MB 内存缓存 + 512 MB 磁盘缓存。
- **ICNS**：只读容器里的 PNG 表示。老图标若只存 JPEG 2000 或原始 ARGB，会给出明确报错，而不是渲染出错误图像；插件只读，不写文件、不提取、不转换。
- **Code Studio**：脚本只在桌面端运行，且执行前会先给你看具体命令；不自动识别虚拟环境，需要时把解释器覆盖指到 `.venv/bin/python`。预览面板刻意只读，笔记本渲染的是已记录的输出，不执行任何单元。
- **iWork**：显示的是 Apple 写进容器里的封面位图，通常 724 × 1024——这是格式的天花板，不是渲染缺陷。插件做到 3× 重采样 + 亮度锐化，并在同名 PDF 存在时自动切到矢量渲染。正文、公式、幻灯片页属于私有 IWA 数据，不解析、不可编辑。

## GitHub

其余都在 [github.com/ChuanfuChen](https://github.com/ChuanfuChen)。问题反馈、功能建议、PR 都欢迎提到各仓库的 issue 里，我都会看。

本站用 [al-folio](https://github.com/alshedivat/al-folio) 模板跑在 Jekyll 上，由 GitHub Actions 从 [ChuanfuChen/ChuanfuChen.github.io](https://github.com/ChuanfuChen/ChuanfuChen.github.io) 自动构建并部署。
