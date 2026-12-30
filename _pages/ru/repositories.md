---
layout: page
lang: ru
lang_ref: repositories
permalink: /ru/repositories/
title: Репозитории
description: Локальные инструменты, которые я пишу для своего научного хранилища — плагины Obsidian, открывающие форматы, которые Obsidian не поддерживает.
nav: true
nav_order: 4
---

Каждый инструмент ниже начинался с файла, который мне нужно было открыть в собственном хранилище и не мог: фотография с телефона, значок приложения, документ, экспортированный из Pages, сценарий Python, который открывался пустой вкладкой. Каждый плагин выполняет разбор локально на машине — ни сетевых запросов, ни загрузок, ни телеметрии, ни внешних бинарников. Исходный код открыт, трекеры задач открыты, а лицензии свободные.

## Плагины

<div class="row row-cols-1 row-cols-md-3">
  {% for repo in site.data.repositories.repositories %}
  <div class="col mb-4">
    <div style="height:100%;display:flex;flex-direction:column;padding:1rem 1.1rem;border:1px solid var(--global-divider-color);border-radius:8px;background:var(--global-card-bg-color);">
      <h3 style="font-size:1.02rem;font-weight:600;margin:0 0 .5rem;">{{ repo.name }}</h3>
      <p style="font-size:.88rem;line-height:1.5;margin:0 0 .75rem;">{{ repo.desc_ru }}</p>
      <p style="font-size:.75rem;line-height:1.5;margin:0 0 .9rem;color:var(--global-text-color-light, #828282);">{{ repo.files }} · Obsidian ≥ {{ repo.min_app }} · {{ repo.platform_ru }} · {{ repo.license }}</p>
      <p style="margin:auto 0 0;font-size:.82rem;">
        <a href="https://github.com/{{ repo.repo }}" style="color:var(--global-theme-color, #2b6cb0);text-decoration:none;">Исходный код</a>
        <span style="color:var(--global-divider-color, #ddd);margin:0 .5rem;">|</span>
        <a href="https://github.com/{{ repo.repo }}/releases" style="color:var(--global-theme-color, #2b6cb0);text-decoration:none;">Релизы</a>
        {% if repo.case_slug %}
        <span style="color:var(--global-divider-color, #ddd);margin:0 .5rem;">|</span>
        <a href="{{ '/projects/' | append: repo.case_slug | append: '/' | lang_url | relative_url }}" style="color:var(--global-theme-color, #2b6cb0);text-decoration:none;">История проекта</a>
        {% endif %}
      </p>
    </div>
  </div>
  {% endfor %}
</div>

*Замечание о платформах: в манифестах iWork и Code Studio не задан `isDesktopOnly`, но оба спроектированы и протестированы для настольной версии — и запуск скрипта по своей природе возможен только на десктопе.*

### Установка

Все четыре — обычные плагины сообщества; выберите удобный способ.

1. **Каталог сообщества** — после публикации: *Настройки → Сторонние плагины → Обзор* и поиск по имени плагина.
2. **BRAT** (самый быстрый способ получать обновления): установите [BRAT](https://github.com/TfTHacker/obsidian42-brat), запустите *BRAT: Add a beta plugin* и по одному вставляйте репозитории:

```
ChuanfuChen/obsidian-code-studio
ChuanfuChen/obsidian-heic-preview
ChuanfuChen/obsidian-icns-preview
ChuanfuChen/obsidian-iwork-preview
```

3. **Вручную** — скопируйте `main.js`, `manifest.json` и `styles.css` (для ICNS также `versions.json`) из последнего релиза в `<vault>/.obsidian/plugins/<plugin-id>/`, затем перезагрузите Obsidian.

Имя папки должно совпадать с id плагина: `code-studio`, `heic-image-preview`, `icns-preview`, `iwork-preview`. Если два плагина заявляют одно и то же расширение, побеждает последний загруженный — не запускайте два плагина предпросмотра для одного типа файла.

### Что эти инструменты сознательно не делают

- **HEIC** декодирует 8-битный sRGB через libheif, скомпилированный в WebAssembly. HDR- и 10-битные файлы тонально сжимаются; первое декодирование фото 12 Мп занимает примерно 80–150 мс (48 Мп: 0,4–1 с), после чего результат кэшируется в 192 МБ ОЗУ и 512 МБ на диске.
- **ICNS** читает только PNG-представления. Значки, в которых есть лишь JPEG 2000 или сырой ARGB, возвращают явную ошибку вместо неверной картинки; плагин никогда не записывает, не извлекает и не конвертирует файлы.
- **Code Studio** запускает скрипт только на десктопе и только после показа точной команды; он не определяет virtualenv, поэтому при необходимости укажите интерпретатор в `.venv/bin/python`. Панель предпросмотра по замыслу только для чтения, а ноутбуки отображают уже содержащиеся в них выводы — ни одна ячейка не выполняется.
- **iWork** показывает обложку, сохранённую Apple внутри контейнера, — обычно 724 × 1024, и это потолок формата, а не дефект рендеринга. Плагин ресемплирует до 3× и повышает резкость, а при наличии одноимённого PDF рядом с документом автоматически переключается на векторный рендеринг. Текст, формулы и слайды — приватные данные IWA: они не парсятся и не редактируются.

## GitHub

Всё остальное живёт на [github.com/ChuanfuChen](https://github.com/ChuanfuChen). Отчёты об ошибках, предложения функций и pull request приветствуются в трекере задач каждого репозитория; я читаю все.

Этот сайт построен на [al-folio](https://github.com/alshedivat/al-folio) на Jekyll и собирается и разворачивается через GitHub Actions из репозитория [ChuanfuChen/ChuanfuChen.github.io](https://github.com/ChuanfuChen/ChuanfuChen.github.io).
