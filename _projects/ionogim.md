---
layout: page
title: ionogim
description: Independent Python toolkit for GNSS-based global ionospheric TEC mapping — thin-shell geometry, broadcast orbits and spherical-harmonic inversion in one pipeline.
img: assets/img/ionogim-cover.jpg
importance: 1
category: software
github: https://github.com/ChuanfuChen/ionogim
hide_description: true
---

<p style="text-align:right" class="proj-lang-nav"><a href="#top">English</a> · <a href="#chinese">中文</a> · <a href="#russian">Русский</a></p>

**ionogim** turns a table of slant total electron content (TEC) observations into global ionospheric maps. It cleans and differentiates the arcs, fits a single-shell spherical-harmonic model with a temporal continuity constraint, optionally enforces TEC positivity, and writes the coefficients to HDF5 together with VTEC grid maps and a daily animation.

It is an independent implementation of the phase-difference GIM method, written for modern Python: typed configuration, a CLI and a tested Python API on top of the same pipeline.

<div class="row justify-content-sm-center">
    <div class="col-sm-11 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/ionogim-cover.jpg" title="ionogim" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Example VTEC map from CODE GIM, 23 March 2015 at 12:00 UTC. The display is illustrative and uses Natural Earth coastlines.
</div>

## The pipeline

```
slant TEC + ECEF coordinates
  → geometry      slant→vertical, elevation cutoff, IPP, mapping function
  → coordinates   geographic → geomagnetic, local/solar-fixed time, MODIP
  → preprocessing arc segmentation (time gap, TEC jump), sparsening, DCB differencing
  → inversion     normalised real spherical harmonics + temporal continuity + ridge
  → optional LCP  positivity correction (Lemke)
  → output        HDF5 coefficients, VTEC maps, daily GIF, residual diagnostics
```

## What is in it

| Stage | Detail |
| --- | --- |
| **Thin-shell geometry** | Slant-to-vertical conversion, elevation cutoff, ionospheric piercing point and mapping function. |
| **Broadcast orbits** | GPS, Galileo and BeiDou use a Kepler solver with harmonic perturbation corrections; GLONASS uses RK4 integration of the position–velocity state, with per-constellation GM and Earth-rotation constants. |
| **Coordinate frames** | Geographic to geomagnetic by dipole-axis rotation, geographic to local/solar-fixed time, optional MODIP grid interpolation. |
| **Arc preprocessing** | Continuous-arc segmentation by time gap and TEC jump, short-arc rejection, temporal sparsening, and two DCB-mitigation differencing modes (reference-minimum and derivative). |
| **Inversion** | Single shell, configurable maximum order and degree, piecewise-constant or linear temporal interpolation, elevation weighting, an inter-map coefficient continuity constraint (`sigma_v`) and diagonal ridge regularisation. |
| **Positivity** | Optional linear complementarity problem (Lemke) so the solution cannot produce negative TEC. |
| **Diagnostics** | Per-observation residuals with RMS, spread, maximum and 95th-percentile absolute residual, plus an elevation-band RMS breakdown. |
| **Output** | HDF5 coefficient file with metadata, VTEC grid maps and a daily GIF through Matplotlib. |

## Use it

Install from source and run the demo inversion:

```bash
python -m venv .venv && source .venv/bin/activate
pip install -e .

ionogim run --input examples/synthetic_demo.csv \
            --config config.example.toml --out results/
```

The same pipeline is available as a Python API:

```python
from ionogim.pipeline import GimPipeline

pipe = GimPipeline.from_config("config.example.toml")
result = pipe.run("examples/synthetic_demo.csv", out_dir="results/")
```

Optional extras: `[maps]` for Cartopy map backgrounds, `[lcp]` for the Lemke solver, `[dev]` for pytest and ruff. The input is a CSV or TXT table with `datetime`, `station`, `sat`, receiver and satellite ECEF coordinates, slant TEC and (optionally) elevation; every knob — shell heights, cutoff, arc thresholds, harmonic orders, weighting sigmas, positivity switch — lives in one TOML file.

## Why another GIM implementation

The numeric core is where this differs from the legacy reference codes:

1. **Normalised real spherical harmonics.** The basis is scaled so the normal matrix stays well conditioned at high order and degree, instead of relying on the raw (and rapidly growing) Legendre magnitudes.
2. **Continuity plus ridge.** The inter-map coefficient constraint is kept, and diagonal ridge regularisation is added on top, with a fallback to least squares or a pseudo-inverse when the normal matrix is rank-deficient — a single bad arc degrades the fit instead of wrecking the solve.
3. **Small modules, tested API.** Geometry, coordinates, harmonics, preprocessing, inversion, I/O and plotting are separate modules, each covered by unit tests (harmonics against closed-form values, forward–inverse self-consistency) plus an end-to-end pipeline smoke test.
4. **Reproducible configuration.** Typed TOML through dataclasses, `pyproject.toml` src layout, type annotations, ruff-clean.

## Where it stands

Stage 1 is the inversion core, and it is deliberately narrow: it consumes an existing slant-TEC table and does not parse RINEX yet — a reader interface is reserved for a permissively licensed parser. Dual-shell modelling, DCB estimation with phase-arc levelling and a comparison against IGS GIM products are the next milestones. Four-constellation broadcast-orbit propagation, residual diagnostics and the map/animation output are already in.

## Lineage and citation

The method follows the phase-difference GIM line of work of Artem Padokhin and co-authors at [Moscow State University](/msu/). `ionogim` itself is a clean-room implementation: no file, comment block, identifier scheme or code layout is copied from [MosGIM2](https://github.com/PadArt/mosgim2) (MIT) or [tec-suite](https://github.com/gnss-lab/tec-suite) (GPL v3), and no code from either is bundled or linked.

If you use it in research, cite the underlying paper and acknowledge the reference projects:

> Padokhin, A. M., Andreeva, E. S., Nazarenko, M. O., & Kalashnikova, S. A. (2023). Phase-Difference Approach for GNSS Global Ionospheric Total Electron Content Mapping. *Radiophysics and Quantum Electronics*, 65(7), 481–495. [doi:10.1007/s11141-023-10230-6](https://doi.org/10.1007/s11141-023-10230-6)

MIT licensed. English, 中文 and Русский READMEs are in the repository.

- [Source code](https://github.com/ChuanfuChen/ionogim)
- [中文 README](https://github.com/ChuanfuChen/ionogim/blob/main/README.zh-CN.md)
- [Русский README](https://github.com/ChuanfuChen/ionogim/blob/main/README.ru.md)

---

## 中文 {#chinese}

**ionogim** 把一张斜向 TEC（总电子含量）观测表变成全球电离层地图：先清洗与差分弧段，再用带时间连续性约束的单层球谐模型反演，可选地强制 TEC 非负，最后把系数写入 HDF5，并输出 VTEC 网格图与逐日动画。

它是相位差分 GIM 方法的独立实现，按现代 Python 工程来做：类型化配置、命令行入口，以及一套有测试覆盖的 Python API，背后是同一条流水线。

<div class="row justify-content-sm-center">
    <div class="col-sm-11 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/ionogim-cover.jpg" title="ionogim" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    屏幕上的 VTEC 示例来自 CODE GIM（2015 年 3 月 23 日 12:00 UTC），海岸线来自 Natural Earth。此图仅作示意。
</div>

### 处理链路

```
斜向 TEC + ECEF 坐标
  → 几何      斜向→垂直、高度角截止、穿刺点、映射函数
  → 坐标      地理→地磁、地方时/太阳固定时、MODIP
  → 预处理    按时间间隔与 TEC 跳变分段、抽稀、DCB 差分
  → 反演      归一化实球谐 + 时间连续性 + 岭正则
  → 可选 LCP  非负修正（Lemke 算法）
  → 输出      HDF5 系数、VTEC 网格图、逐日 GIF、残差诊断
```

### 包含哪些内容

| 环节 | 说明 |
| --- | --- |
| **薄壳几何** | 斜向—垂直转换、高度角截止、电离层穿刺点与投影函数。 |
| **广播星历轨道** | GPS / Galileo / BeiDou 用开普勒求解器外加谐波摄动修正；GLONASS 用 RK4 积分位置—速度状态；各星座使用各自的 GM 与地球自转常数。 |
| **坐标变换** | 地理坐标经偶极轴旋转转地磁坐标，转地方时/太阳固定时，可选 MODIP 网格插值。 |
| **弧段预处理** | 按时间间隔与 TEC 跳变切分连续弧段、剔除短弧、时间抽稀，并提供两种抑制 DCB 的差分模式（参考最小值法、导数法）。 |
| **反演** | 单层壳，阶次可配，时间方向可取分段常数或线性插值，高度角加权，地图间系数连续性约束（`sigma_v`），外加对角岭正则。 |
| **非负性** | 可选的线性互补问题（Lemke）约束，避免解出负 TEC。 |
| **诊断** | 逐观测残差的 RMS、离散度、最大绝对值、95 分位绝对值，以及按高度角分段的 RMS。 |
| **输出** | 带元数据的 HDF5 系数文件、VTEC 网格图，以及 Matplotlib 生成的逐日 GIF。 |

### 怎么用

从源码装好，直接跑自带的示例：

```bash
python -m venv .venv && source .venv/bin/activate
pip install -e .

ionogim run --input examples/synthetic_demo.csv \
            --config config.example.toml --out results/
```

同一条流水线也可以用 Python API 调用：

```python
from ionogim.pipeline import GimPipeline

pipe = GimPipeline.from_config("config.example.toml")
result = pipe.run("examples/synthetic_demo.csv", out_dir="results/")
```

可选依赖：`[maps]`（Cartopy 底图）、`[lcp]`（Lemke 求解器）、`[dev]`（pytest、ruff）。输入是一张 CSV/TXT 表，列为 `datetime`、`station`、`sat`、接收机与卫星的 ECEF 坐标、斜向 TEC，可带高度角；壳高、截止角、弧段阈值、球谐阶次、加权 sigma、非负开关等全部集中在一个 TOML 里。

### 与既有实现的差别

差别主要在数值内核：

1. **归一化实球谐**。基函数做了缩放，高阶时法方程条件数不会失控，不必依赖原始（增长极快的）Legendre 量级。
2. **连续 + 岭约束**。保留地图间系数连续性约束，再叠加对角岭正则；法方程秩亏时退回最小二乘或伪逆——一条坏弧段会让拟合变差，而不是把整个解算搞崩。
3. **小模块 + 有测试的 API**。几何、坐标、球谐、预处理、反演、I/O、绘图各自成模块，单元测试覆盖球谐闭式解与正演—反演自洽，另有端到端的流水线冒烟测试。
4. **可复现配置**。dataclass 描述的类型化 TOML、`pyproject.toml` 的 src 布局、类型标注，ruff 零告警。

### 当前状态

第一阶段只做反演内核，范围刻意收窄：吃的是现成的斜向 TEC 表，还不解析 RINEX——读取接口留着，等一个许可证宽松的解析器接进来。双壳建模、带相位弧段归算的 DCB 估计、与 IGS GIM 产品的对比是接下来的里程碑；四星座广播轨道、残差诊断与网格/动画输出已经就位。

### 来源与引用

方法沿用的是[莫斯科国立大学](/zh/msu/) Artem Padokhin 及其合作者的相位差分 GIM 路线。`ionogim` 本身是净室实现：没有从 [MosGIM2](https://github.com/PadArt/mosgim2)（MIT）或 [tec-suite](https://github.com/gnss-lab/tec-suite)（GPL v3）复制任何文件、注释、命名体系或代码布局，也没有打包或链接其中任何代码。

科研使用时请引用方法原文，并致谢上述参考项目：

> Padokhin, A. M., Andreeva, E. S., Nazarenko, M. O., & Kalashnikova, S. A. (2023). Phase-Difference Approach for GNSS Global Ionospheric Total Electron Content Mapping. *Radiophysics and Quantum Electronics*, 65(7), 481–495. [doi:10.1007/s11141-023-10230-6](https://doi.org/10.1007/s11141-023-10230-6)

采用 MIT 许可。仓库里同时提供英文、中文与俄文 README。

- [源码](https://github.com/ChuanfuChen/ionogim)
- [英文 README](https://github.com/ChuanfuChen/ionogim)
- [Русский README](https://github.com/ChuanfuChen/ionogim/blob/main/README.ru.md)

---

## Русский {#russian}

**ionogim** превращает таблицу наклонных значений полного электронного содержания (TEC) в глобальные ионосферные карты. Он очищает и дифференцирует дуги, подгоняет однооболочечную сферически-гармоническую модель с ограничением на временную непрерывность, при необходимости принудительно обеспечивает неотрицательность TEC и записывает коэффициенты в HDF5 вместе с сеточными картами VTEC и ежедневной анимацией.

Это независимая реализация метода фазовых разностей GIM, написанная в духе современного Python: типизированная конфигурация, CLI и протестированный Python API поверх одного и того же конвейера.

<div class="row justify-content-sm-center">
    <div class="col-sm-11 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/ionogim-cover.jpg" title="ionogim" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Пример карты вертикального ПЭС по данным CODE GIM за 23 марта 2015 г., 12:00 UTC. Береговые линии — Natural Earth.
</div>

### Конвейер

```
наклонное TEC + координаты ECEF
  → геометрия      наклонное→вертикальное, отсечение по высотному углу, IPP, функция отображения
  → координаты     географические→геомагнитные, местное/солнечно-фиксированное время, MODIP
  → предобработка  сегментация дуг (разрыв во времени, скачок TEC), прореживание, разности DCB
  → инверсия       нормированные вещественные сферические гармоники + временная непрерывность + ридж
  → доп. LCP       коррекция неотрицательности (Лемке)
  → вывод          коэффициенты HDF5, карты VTEC, ежедневный GIF, диагностика остатков
```

### Что внутри

| Этап | Подробности |
| --- | --- |
| **Геометрия тонкой оболочки** | Пересчёт наклонного TEC в вертикальное, отсечение по высотному углу, ионосферная точка пересечения (IPP) и функция отображения. |
| **Широковещательные орбиты** | GPS, Galileo и BeiDou используют решатель Кеплера с поправками на гармонические возмущения; GLONASS — интегрирование RK4 состояния «положение–скорость» с собственными для созвездия константами GM и вращения Земли. |
| **Системы координат** | Географические в геомагнитные поворотом дипольной оси, географические в местное/солнечно-фиксированное время, опциональная интерполяция сетки MODIP. |
| **Предобработка дуг** | Разбиение непрерывных дуг по разрыву времени и скачку TEC, отбраковка коротких дуг, временное прореживание и два режима дифференцирования для подавления DCB (по опорному минимуму и производная). |
| **Инверсия** | Одна оболочка, настраиваемые максимальные порядок и степень, кусочно-постоянная или линейная интерполяция во времени, взвешивание по высотному углу, ограничение на непрерывность коэффициентов между картами (`sigma_v`) и диагональная ридж-регуляризация. |
| **Неотрицательность** | Опциональная задача линейного дополнения (Лемке), чтобы решение не давало отрицательное TEC. |
| **Диагностика** | Остатки по наблюдениям: RMS, разброс, максимум и 95-й процентиль модуля остатка, плюс разбивка RMS по полосам высотного угла. |
| **Вывод** | Файл коэффициентов HDF5 с метаданными, сеточные карты VTEC и ежедневный GIF через Matplotlib. |

### Как использовать

Установка из исходников и запуск демонстрационной инверсии:

```bash
python -m venv .venv && source .venv/bin/activate
pip install -e .

ionogim run --input examples/synthetic_demo.csv \
            --config config.example.toml --out results/
```

Тот же конвейер доступен как Python API:

```python
from ionogim.pipeline import GimPipeline

pipe = GimPipeline.from_config("config.example.toml")
result = pipe.run("examples/synthetic_demo.csv", out_dir="results/")
```

Опциональные зависимости: `[maps]` для фоновых карт Cartopy, `[lcp]` для решателя Лемке, `[dev]` для pytest и ruff. Вход — таблица CSV или TXT со столбцами `datetime`, `station`, `sat`, ECEF-координатами приёмника и спутника, наклонным TEC и (при необходимости) высотным углом; все параметры — высоты оболочки, отсечения, пороги дуг, порядки гармоник, сигмы взвешивания, переключатель неотрицательности — собраны в одном TOML-файле.

### Почему ещё одна реализация GIM

Числовое ядро — здесь оно отличается от унаследованных референсных кодов:

1. **Нормированные вещественные сферические гармоники.** Базис масштабируется так, чтобы нормальная матрица оставалась хорошо обусловленной на высоких порядках и степенях, вместо опоры на сырые (и быстро растущие) величины Лежандра.
2. **Непрерывность плюс ридж.** Ограничение на коэффициенты между картами сохраняется, а поверх добавляется диагональная ридж-регуляризация с откатом к МНК или псевдообратной матрице при ранговом дефекте нормальной матрицы — одна плохая дуга ухудшает подгонку, а не рушит весь расчёт.
3. **Небольшие модули и тестируемый API.** Геометрия, координаты, гармоники, предобработка, инверсия, ввод/вывод и построение графиков — отдельные модули, покрытые юнит-тестами (гармоники сверяются с замкнутыми формулами, самосогласованность прямой и обратной задачи) плюс сквозной дымовой тест конвейера.
4. **Воспроизводимая конфигурация.** Типизированный TOML через dataclasses, src-раскладка `pyproject.toml`, аннотации типов, ruff без замечаний.

### Текущее состояние

Этап 1 — ядро инверсии, и оно намеренно узкое: потребляет готовую таблицу наклонного TEC и пока не парсит RINEX — интерфейс читателя зарезервирован под парсер с свободной лицензией. Двухоболочечное моделирование, оценка DCB с выравниванием фазовых дуг и сравнение с продуктами IGS GIM — следующие вехи; распространение орбит четырёх созвездий, диагностика остатков и вывод карт/анимации уже реализованы.

### Происхождение и ссылка

Метод следует линии работ по фазовым разностям GIM Артёма Падохина и соавторов из [Московского государственного университета](/ru/msu/). Сам `ionogim` — реализация с чистого листа: ни один файл, комментарий, схема идентификаторов или компоновка кода не скопированы из [MosGIM2](https://github.com/PadArt/mosgim2) (MIT) или [tec-suite](https://github.com/gnss-lab/tec-suite) (GPL v3), и код ни одного из них не включён и не подключён.

Если вы используете его в исследованиях, процитируйте исходную статью и поблагодарите референсные проекты:

> Padokhin, A. M., Andreeva, E. S., Nazarenko, M. O., & Kalashnikova, S. A. (2023). Phase-Difference Approach for GNSS Global Ionospheric Total Electron Content Mapping. *Radiophysics and Quantum Electronics*, 65(7), 481–495. [doi:10.1007/s11141-023-10230-6](https://doi.org/10.1007/s11141-023-10230-6)

Лицензия MIT. В репозитории есть README на английском, китайском и русском.

- [Исходный код](https://github.com/ChuanfuChen/ionogim)
- [Русский README](https://github.com/ChuanfuChen/ionogim/blob/main/README.ru.md)

<p style="text-align:right" class="proj-lang-nav"><a href="#top">English</a> · <a href="#chinese">中文</a> · <a href="#russian">Русский</a></p>
