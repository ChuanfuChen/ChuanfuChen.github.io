// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-блог",
          title: "Блог",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-博客",
          title: "博客",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-публикации",
          title: "Публикации",
          description: "Рецензируемые журнальные статьи и материалы конференций в обратном хронологическом порядке.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ru/publications/";
          },
        },{id: "nav-论文",
          title: "论文",
          description: "经同行评议的期刊论文与会议论文，按发表时间倒序排列。",
          section: "Navigation",
          handler: () => {
            window.location.href = "/zh/publications/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Peer-reviewed journal articles and conference papers, sorted in reverse chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-проекты",
          title: "Проекты",
          description: "Исследовательские проекты и открытые разработки в области моделирования ионосферы и GNSS: гранты РНФ/РФФИ, стипендия CSC, сотрудничество с Huawei RRI, ионосферная исследовательская инфраструктура, открытое ПО и плагины Obsidian.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ru/projects/";
          },
        },{id: "nav-项目",
          title: "项目",
          description: "陈川福的科研项目与开源作品：电离层与 GNSS 建模方向的 RSF/RFBR 基金、CSC 博士奖学金、华为俄罗斯研究院合作、电离层科研平台，以及开源软件与 Obsidian 插件。",
          section: "Navigation",
          handler: () => {
            window.location.href = "/zh/projects/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Research projects and open-source work by Chuanfu Chen in ionospheric and GNSS modeling: RSF/RFBR grants, the CSC doctoral scholarship, Huawei RRI collaboration, an ionospheric research facility, open-source software and Obsidian plugins.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-репозитории",
          title: "Репозитории",
          description: "Локальные инструменты, которые я пишу для своего научного хранилища — плагины Obsidian, открывающие форматы, которые Obsidian не поддерживает.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ru/repositories/";
          },
        },{id: "nav-开源仓库",
          title: "开源仓库",
          description: "为我自己科研笔记库写的本地优先工具——把 Obsidian 打不开的文件类型接进来。",
          section: "Navigation",
          handler: () => {
            window.location.href = "/zh/repositories/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "Local-first tools I write for my own research vault — Obsidian plugins that open the file types Obsidian cannot.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-резюме",
          title: "Резюме",
          description: "Полное резюме, версия 2027 года (семь страниц). PDF открывается кнопкой вверху.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ru/cv/";
          },
        },{id: "nav-简历",
          title: "简历",
          description: "2027 年完整版简历，共六页；点击顶部 PDF 按钮可下载排版版本。",
          section: "Navigation",
          handler: () => {
            window.location.href = "/zh/cv/";
          },
        },{id: "nav-curriculum-vitae",
          title: "Curriculum Vitae",
          description: "Full CV, updated for 2027. The PDF button opens the print layout.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-преподавание",
          title: "Преподавание",
          description: "Преподавание Чэнь Чуаньфу — курсы на физическом факультете МГУ, руководство выпускными работами и подготовка магистрантов и аспирантов в Даляньском морском университете.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ru/teaching/";
          },
        },{id: "nav-教学",
          title: "教学",
          description: "陈川福的教学页面：莫斯科国立大学物理系的《环境遥感物理基础》《力学实验》，大连海事大学本科毕业设计与研究生培养。",
          section: "Navigation",
          handler: () => {
            window.location.href = "/zh/teaching/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Teaching by Chuanfu Chen — courses at the MSU Faculty of Physics, capstone supervision and graduate training at Dalian Maritime University.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-коллектив",
          title: "Коллектив",
          description: "Наставники, коллеги и члены исследовательской команды Чэнь Чуаньфу в области физики ионосферы, ГНСС и космической погоды в МГУ, ИСЗФ СО РАН и других институтах.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ru/people/";
          },
        },{id: "nav-团队",
          title: "团队",
          description: "陈川福在电离层物理、GNSS 与空间天气方向的导师、合作者及研究团队成员，来自莫斯科国立大学、俄罗斯科学院太阳—地球物理研究所等机构。",
          section: "Navigation",
          handler: () => {
            window.location.href = "/zh/people/";
          },
        },{id: "nav-people",
          title: "people",
          description: "Mentors, collaborators and research-team members working on ionospheric physics, GNSS and space weather at Lomonosov MSU, ISTP SB RAS and related institutes.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "dropdown-msu",
              title: "msu",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/msu/";
              },
            },{id: "dropdown-bookshelf",
              title: "bookshelf",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/books/";
              },
            },{id: "dropdown-msu",
              title: "msu",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/msu/";
              },
            },{id: "dropdown-bookshelf",
              title: "bookshelf",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/books/";
              },
            },{id: "dropdown-msu",
              title: "msu",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/msu/";
              },
            },{id: "dropdown-bookshelf",
              title: "bookshelf",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/books/";
              },
            },{id: "post-ionogim-将-gim-工作流程转变为可重现的代码",
        
          title: "ionogim：将 GIM 工作流程转变为可重现的代码",
        
        description: "ionogim 项目以及为什么研究代码应该使每个处理选择都可检查。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2026/ionogim-reproducible-gim/";
          
        },
      },{id: "post-ionogim-превращение-рабочего-процесса-gim-в-воспроизводимый-код",
        
          title: "ionogim: Превращение рабочего процесса GIM в воспроизводимый код",
        
        description: "Проект ionogim и почему исследовательский код должен сделать каждый выбор обработки проверяемым.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2026/ionogim-reproducible-gim/";
          
        },
      },{id: "post-ionogim-turning-a-gim-workflow-into-reproducible-code",
        
          title: "ionogim: Turning a GIM Workflow into Reproducible Code",
        
        description: "The ionogim project and why research code should make every processing choice inspectable.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/ionogim-reproducible-gim/";
          
        },
      },{id: "post-为什么我开始构建小型本地优先研究工具",
        
          title: "为什么我开始构建小型本地优先研究工具",
        
        description: "围绕 2026 年 12 月发布的 Obsidian 预览版和代码工具的工作流程反思。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2026/local-first-research-tools/";
          
        },
      },{id: "post-почему-я-начал-создавать-небольшие-инструменты-для-локальных-исследований",
        
          title: "Почему я начал создавать небольшие инструменты для локальных исследований",
        
        description: "Обзор рабочего процесса, связанного с предварительной версией Obsidian и инструментами для написания кода, выпущенными в декабре 2026 года.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2026/local-first-research-tools/";
          
        },
      },{id: "post-why-i-started-building-small-local-first-research-tools",
        
          title: "Why I Started Building Small Local-First Research Tools",
        
        description: "A workflow reflection around the Obsidian preview and code tools released in December 2026.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/local-first-research-tools/";
          
        },
      },{id: "post-中尺度电离层波需要多任务观测",
        
          title: "中尺度电离层波需要多任务观测",
        
        description: "Victor Zakharov 使用 Swarm 和 CSES 数据为 Obukhov 2026 会议做出的贡献。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2026/mesoscale-waves-swarm-cses/";
          
        },
      },{id: "post-мезомасштабные-ионосферные-волны-требуют-многоцелевых-наблюдений",
        
          title: "Мезомасштабные ионосферные волны требуют многоцелевых наблюдений",
        
        description: "Выступление Виктора Захарова на конференции «Обухов 2026» с использованием данных Swarm и CSES.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2026/mesoscale-waves-swarm-cses/";
          
        },
      },{id: "post-mesoscale-ionospheric-waves-need-multi-mission-observations",
        
          title: "Mesoscale Ionospheric Waves Need Multi-Mission Observations",
        
        description: "The Obukhov 2026 conference contribution with Victor Zakharov using Swarm and CSES data.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/mesoscale-waves-swarm-cses/";
          
        },
      },{id: "post-大连海事大学副教授",
        
          title: "大连海事大学副教授",
        
        description: "大连海事大学信息科学与技术学院新角色",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2026/dlmu-associate-professor/";
          
        },
      },{id: "post-начало-работы-в-качестве-доцента-в-даляньском-морском-университете",
        
          title: "Начало работы в качестве доцента в Даляньском морском университете",
        
        description: "Новая должность в Колледже информационных наук и технологий Даляньского морского университета.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2026/dlmu-associate-professor/";
          
        },
      },{id: "post-starting-as-an-associate-professor-at-dalian-maritime-university",
        
          title: "Starting as an Associate Professor at Dalian Maritime University",
        
        description: "A new role at the College of Information Science and Technology, Dalian Maritime University.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/dlmu-associate-professor/";
          
        },
      },{id: "post-细尺度磁层顶波提醒我们边界是动态的",
        
          title: "细尺度磁层顶波提醒我们边界是动态的",
        
        description: "合着 JGR：关于低至中纬度磁层顶波动的空间物理学论文。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2026/magnetopause-undulations/";
          
        },
      },{id: "post-мелкомасштабные-волны-магнитопаузы-напоминают-нам-что-границы-динамичны",
        
          title: "Мелкомасштабные волны магнитопаузы напоминают нам, что границы динамичны",
        
        description: "Соавтор статьи JGR: Space Physics о волнах магнитопаузы в низких и средних широтах.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2026/magnetopause-undulations/";
          
        },
      },{id: "post-fine-scale-magnetopause-waves-remind-us-that-boundaries-are-dynamic",
        
          title: "Fine-Scale Magnetopause Waves Remind Us That Boundaries Are Dynamic",
        
        description: "Co-authored JGR: Space Physics paper on low-to-midlatitude magnetopause undulations.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/magnetopause-undulations/";
          
        },
      },{id: "post-火星拾取离子教会我有关线性稳定性分析的知识",
        
          title: "火星拾取离子教会我有关线性稳定性分析的知识",
        
        description: "与人合着了关于火星上游太阳风参数和拾取离子束不稳定性的 ApJ 论文。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2026/mars-pickup-ions/";
          
        },
      },{id: "post-чему-меня-научили-ионы-марса-об-анализе-линейной-стабильности",
        
          title: "Чему меня научили ионы Марса об анализе линейной стабильности",
        
        description: "Соавтор статьи ApJ о параметрах солнечного ветра и нестабильности пучка ионов вверх по течению от Марса.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2026/mars-pickup-ions/";
          
        },
      },{id: "post-what-mars-pickup-ions-taught-me-about-linear-stability-analysis",
        
          title: "What Mars Pickup Ions Taught Me About Linear Stability Analysis",
        
        description: "Co-authored ApJ paper on solar-wind parameters and pickup-ion beam instabilities upstream of Mars.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/mars-pickup-ions/";
          
        },
      },{id: "post-审阅论文是了解如何检查科学的一种方式",
        
          title: "审阅论文是了解如何检查科学的一种方式",
        
        description: "成为《太空研究进展》和《施普林格自然》期刊的审稿人。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2025/reviewing-papers/";
          
        },
      },{id: "post-рецензирование-статей-это-способ-узнать-как-проверяется-наука",
        
          title: "Рецензирование статей — это способ узнать, как проверяется наука",
        
        description: "Работа рецензентом журналов Advances in Space Research и Springer Nature.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2025/reviewing-papers/";
          
        },
      },{id: "post-reviewing-papers-is-a-way-to-learn-how-science-is-checked",
        
          title: "Reviewing Papers Is a Way to Learn How Science Is Checked",
        
        description: "Becoming a reviewer for Advances in Space Research and Springer Nature journals.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/reviewing-papers/";
          
        },
      },{id: "post-向极光物理社区提出-altboc-问题",
        
          title: "向极光物理社区提出 AltBOC 问题",
        
        description: "第 48 届阿帕提极光现象物理学年度研讨会。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2025/apatity-altboc-seminar/";
          
        },
      },{id: "post-вопросы-по-altboc-сообществу-физиков-полярных-сияний",
        
          title: "Вопросы по AltBOC сообществу физиков полярных сияний",
        
        description: "48-й ежегодный семинар по физике авроральных явлений в Апатитах.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2025/apatity-altboc-seminar/";
          
        },
      },{id: "post-taking-altboc-questions-to-the-auroral-physics-community",
        
          title: "Taking AltBOC Questions to the Auroral Physics Community",
        
        description: "The 48th Annual Seminar on Physics of Auroral Phenomena in Apatity.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/apatity-altboc-seminar/";
          
        },
      },{id: "post-作为初级研究员与莫斯科国立大学保持联系",
        
          title: "作为初级研究员与莫斯科国立大学保持联系",
        
        description: "从 2025 年起在莫斯科国立大学继续研究，同时在中国建立新的学术地位。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2025/junior-researcher-msu/";
          
        },
      },{id: "post-оставайтесь-на-связи-с-мгу-в-качестве-младшего-научного-сотрудника",
        
          title: "Оставайтесь на связи с МГУ в качестве младшего научного сотрудника",
        
        description: "Продолжение исследований в МГУ с 2025 года при создании новой академической позиции в Китае.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2025/junior-researcher-msu/";
          
        },
      },{id: "post-staying-connected-to-moscow-state-university-msu-as-a-junior-researcher",
        
          title: "Staying Connected to Moscow State University (MSU) as a Junior Researcher",
        
        description: "Continuing research at MSU from 2025 while building a new academic position in China.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/junior-researcher-msu/";
          
        },
      },{id: "post-在运营模型中代表-gec-意味着什么",
        
          title: "在运营模型中代表 GEC 意味着什么",
        
        description: "2025 年《无线电电子杂志》关于 Klobuchar、BDGIM 和 NeQuickG 中 GEC 的论文。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2025/gec-operational-models-jre/";
          
        },
      },{id: "post-что-значит-представлять-gec-в-операционных-моделях",
        
          title: "Что значит представлять GEC в операционных моделях",
        
        description: "Статья журнала Radio Electronics за 2025 год о GEC в Klobuchar, BDGIM и NeQuickG.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2025/gec-operational-models-jre/";
          
        },
      },{id: "post-what-it-means-to-represent-gec-in-operational-models",
        
          title: "What It Means to Represent GEC in Operational Models",
        
        description: "The 2025 Journal of Radio Electronics paper on GEC in Klobuchar, BDGIM and NeQuickG.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/gec-operational-models-jre/";
          
        },
      },{id: "post-altboc-不仅仅是一个信号-它改变了我们对-tec-的估计方式",
        
          title: "AltBOC 不仅仅是一个信号：它改变了我们对 TEC 的估计方式",
        
        description: "第一作者关于伽利略和北斗 AltBOC 信号用于电离层 TEC 研究的Sensors 期刊论文。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2024/altboc-tec-perspectives/";
          
        },
      },{id: "post-altboc-это-не-просто-сигнал-он-меняет-способ-оценки-tec",
        
          title: "AltBOC — это не просто сигнал: он меняет способ оценки TEC",
        
        description: "Статья первого автора Sensors о сигналах Galileo и BeiDou AltBOC для исследований TEC ионосферы.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2024/altboc-tec-perspectives/";
          
        },
      },{id: "post-altboc-is-not-just-a-signal-it-changes-how-we-estimate-tec",
        
          title: "AltBOC Is Not Just a Signal: It Changes How We Estimate TEC",
        
        description: "The first-author Sensors paper on Galileo and BeiDou AltBOC signals for ionospheric TEC studies.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/altboc-tec-perspectives/";
          
        },
      },{id: "post-围绕模型-信号和诊断进行论文答辩",
        
          title: "围绕模型、信号和诊断进行论文答辩",
        
        description: "完成博士学位2024 年 9 月在莫斯科国立大学获得物理和数学博士学位。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2024/phd-defense/";
          
        },
      },{id: "post-защита-диссертации-построенной-на-моделях-сигналах-и-диагностике",
        
          title: "Защита диссертации, построенной на моделях, сигналах и диагностике",
        
        description: "Завершение докторской степени. на физико-математическом факультете МГУ в сентябре 2024 года.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2024/phd-defense/";
          
        },
      },{id: "post-defending-a-thesis-built-around-models-signals-and-diagnostics",
        
          title: "Defending a Thesis Built Around Models, Signals and Diagnostics",
        
        description: "Completing the Ph.D. in physics and mathematics at Moscow State University (MSU) in September 2024.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/phd-defense/";
          
        },
      },{id: "post-当电离层层析成像进入设备算法峰会时",
        
          title: "当电离层层析成像进入设备算法峰会时",
        
        description: "Artem Padokhin 在 2024 年华为设备算法峰会上就 GNSS、层析成像和干扰问题做出贡献。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2024/huawei-summit-ionosphere/";
          
        },
      },{id: "post-когда-ионосферная-томография-выйдет-на-саммит-по-алгоритмам-устройств",
        
          title: "Когда ионосферная томография выйдет на саммит по алгоритмам устройств",
        
        description: "Выступление Артема Падохина на HUAWEI Device Algorithm Summit 2024 по ГНСС, томографии и возмущениям.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2024/huawei-summit-ionosphere/";
          
        },
      },{id: "post-when-ionospheric-tomography-enters-a-device-algorithm-summit",
        
          title: "When Ionospheric Tomography Enters a Device-Algorithm Summit",
        
        description: "The HUAWEI Device Algorithm Summit 2024 contribution with Artem Padokhin on GNSS, tomography and disturbances.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/huawei-summit-ionosphere/";
          
        },
      },{id: "post-gec-将问题从射线路径改为全球电离层",
        
          title: "GEC 将问题从射线路径改为全球电离层",
        
        description: "PROGNOZ-2024 对 BDGIM 和 NeQuickG 中 GEC 表示的贡献。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2024/gec-bdgim-nequickg-prognoz/";
          
        },
      },{id: "post-gec-меняет-вопрос-с-путей-лучей-на-глобальную-ионосферу",
        
          title: "GEC меняет вопрос с путей лучей на глобальную ионосферу",
        
        description: "Вклад ПРОГНОЗ-2024 в представление GEC в БДГИМ и NeQuickG.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2024/gec-bdgim-nequickg-prognoz/";
          
        },
      },{id: "post-gec-changes-the-question-from-ray-paths-to-the-global-ionosphere",
        
          title: "GEC Changes the Question from Ray Paths to the Global Ionosphere",
        
        description: "The PROGNOZ-2024 contribution on GEC representation in BDGIM and NeQuickG.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/gec-bdgim-nequickg-prognoz/";
          
        },
      },{id: "post-为什么无线电探测研讨会对于模型评估很重要",
        
          title: "为什么无线电探测研讨会对于模型评估很重要",
        
        description: "2024 年电离层无线电探测研讨会对 NeQuickG、BDGIM 和全球模型中的 GEC 的贡献。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2024/ionospheric-radio-sounding-seminar/";
          
        },
      },{id: "post-почему-семинар-по-радиозондированию-важен-для-оценки-модели",
        
          title: "Почему семинар по радиозондированию важен для оценки модели",
        
        description: "Вклад семинара по радиозондированию ионосферы 2024 года по GEC в NeQuickG, BDGIM и глобальных моделях.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2024/ionospheric-radio-sounding-seminar/";
          
        },
      },{id: "post-why-the-radio-sounding-seminar-matters-for-model-evaluation",
        
          title: "Why the Radio Sounding Seminar Matters for Model Evaluation",
        
        description: "The 2024 Ionospheric Radio Sounding seminar contribution on GEC in NeQuickG, BDGIM and global models.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/ionospheric-radio-sounding-seminar/";
          
        },
      },{id: "post-极端洞察奖除了奖项之外还有什么意义",
        
          title: "极端洞察奖除了奖项之外还有什么意义",
        
        description: "2024年华为俄罗斯研究院极限洞察奖。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2024/extreme-insight-award/";
          
        },
      },{id: "post-что-значила-премия-extreme-insight-помимо-самой-премии",
        
          title: "Что значила премия Extreme Insight помимо самой премии",
        
        description: "Премия российского научно-исследовательского института Huawei Extreme Insight 2024 года.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2024/extreme-insight-award/";
          
        },
      },{id: "post-what-the-extreme-insight-award-meant-beyond-the-prize",
        
          title: "What the Extreme Insight Award Meant Beyond the Prize",
        
        description: "The 2024 Huawei Russia Research Institute Extreme Insight Award.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/extreme-insight-award/";
          
        },
      },{id: "post-将电离层研究与设备算法联系起来",
        
          title: "将电离层研究与设备算法联系起来",
        
        description: "2023年至2024年在华为俄罗斯研究中心担任专家顾问。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2023/huawei-consulting/";
          
        },
      },{id: "post-соединение-ионосферных-исследований-с-алгоритмами-устройств",
        
          title: "Соединение ионосферных исследований с алгоритмами устройств",
        
        description: "Работа экспертом-консультантом в Российском исследовательском центре Huawei с 2023 по 2024 год.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2023/huawei-consulting/";
          
        },
      },{id: "post-connecting-ionospheric-research-to-device-algorithms",
        
          title: "Connecting Ionospheric Research to Device Algorithms",
        
        description: "Working as an expert consultant at Huawei Russia Research Center from 2023 to 2024.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/huawei-consulting/";
          
        },
      },{id: "post-tec协议不保证定位精度",
        
          title: "TEC协议不保证定位精度",
        
        description: "2023 Sensors 期刊对 TEC 和定位领域的九个电离层模型进行了比较。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2023/nine-models-tce-positioning/";
          
        },
      },{id: "post-соглашение-tec-не-гарантирует-точность-позиционирования",
        
          title: "Соглашение TEC не гарантирует точность позиционирования",
        
        description: "Сравнение датчиков 2023 года девяти моделей ионосферы в областях TEC и позиционирования.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2023/nine-models-tce-positioning/";
          
        },
      },{id: "post-tec-agreement-does-not-guarantee-positioning-accuracy",
        
          title: "TEC Agreement Does Not Guarantee Positioning Accuracy",
        
        description: "The 2023 Sensors comparison of nine ionospheric models in TEC and positioning domains.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/nine-models-tce-positioning/";
          
        },
      },{id: "post-为什么-bdgim-需要中国地区测试",
        
          title: "为什么 BDGIM 需要中国地区测试",
        
        description: "2022年遥感会议关于中国地区BDGIM电离层延迟测试的论文。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2022/bdgim-china-region/";
          
        },
      },{id: "post-почему-bdgim-понадобился-тест-в-китайском-регионе",
        
          title: "Почему BDGIM понадобился тест в китайском регионе",
        
        description: "Документ конференции по дистанционному зондированию 2022 года, посвященный испытаниям BDGIM на ионосферную задержку в китайском регионе.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2022/bdgim-china-region/";
          
        },
      },{id: "post-why-bdgim-needed-a-china-region-test",
        
          title: "Why BDGIM Needed a China-Region Test",
        
        description: "The 2022 Remote Sensing Conference paper on BDGIM ionospheric-delay testing in the China region.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/bdgim-china-region/";
          
        },
      },{id: "post-开始攻读博士学位-从使用模型到质疑模型",
        
          title: "开始攻读博士学位：从使用模型到质疑模型",
        
        description: "莫斯科国立大学大气和气候科学博士研究的开始。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2021/phd-start/";
          
        },
      },{id: "post-начинаем-докторскую-диссертацию-от-использования-моделей-к-их-допросу",
        
          title: "Начинаем докторскую диссертацию: от использования моделей к их допросу",
        
        description: "Начало докторской диссертации по наукам об атмосфере и климате в МГУ.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2021/phd-start/";
          
        },
      },{id: "post-starting-the-ph-d-from-using-models-to-questioning-them",
        
          title: "Starting the Ph.D.: From Using Models to Questioning Them",
        
        description: "The beginning of doctoral research in atmospheric and climate sciences at Moscow State University (MSU).",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/phd-start/";
          
        },
      },{id: "post-csc培训计划和跨学科的价值",
        
          title: "CSC培训计划和跨学科的价值",
        
        description: "国家留学基金委针对俄罗斯、乌克兰和白俄罗斯专业人士的培训项目。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2021/csc-training-program/";
          
        },
      },{id: "post-программа-обучения-csc-и-ценность-пересечения-дисциплин",
        
          title: "Программа обучения CSC и ценность пересечения дисциплин",
        
        description: "Программа обучения Китайского стипендиального совета для специалистов из России, Украины и Беларуси.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2021/csc-training-program/";
          
        },
      },{id: "post-the-csc-training-program-and-the-value-of-crossing-disciplines",
        
          title: "The CSC Training Program and the Value of Crossing Disciplines",
        
        description: "The China Scholarship Council training program for professionals in Russia, Ukraine and Belarus.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/csc-training-program/";
          
        },
      },{id: "post-早期获奖是继续测试模型的信号",
        
          title: "早期获奖是继续测试模型的信号",
        
        description: "2020 年莫斯科国立大学国际青年科学会议杰出报告奖。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2020/lomonosov-award/";
          
        },
      },{id: "post-досрочное-награждение-стало-сигналом-к-продолжению-тестирования-моделей",
        
          title: "Досрочное награждение стало сигналом к продолжению тестирования моделей",
        
        description: "Премия МГУ 2020 года за выдающийся доклад на международной молодежной научной конференции.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2020/lomonosov-award/";
          
        },
      },{id: "post-an-early-award-was-a-signal-to-keep-testing-models",
        
          title: "An Early Award Was a Signal to Keep Testing Models",
        
        description: "The 2020 Moscow State University (MSU) award for an outstanding report at the international youth scientific conference.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/lomonosov-award/";
          
        },
      },{id: "post-一位接收者仍然可以提出有关-bdgim-的严肃问题",
        
          title: "一位接收者仍然可以提出有关 BDGIM 的严肃问题",
        
        description: "2020 年罗蒙诺索夫研究使用单个 GNSS 接收器在中纬度地区进行 BDGIM 测试。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2020/bdgim-single-receiver/";
          
        },
      },{id: "post-один-получатель-все-еще-может-задать-серьезный-вопрос-о-bdgim",
        
          title: "Один получатель все еще может задать серьезный вопрос о BDGIM",
        
        description: "Исследование Ломоносова 2020 года по тестированию БДГИМ в средних широтах с использованием одного приемника ГНСС.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2020/bdgim-single-receiver/";
          
        },
      },{id: "post-one-receiver-can-still-ask-a-serious-question-about-bdgim",
        
          title: "One Receiver Can Still Ask a Serious Question About BDGIM",
        
        description: "The 2020 Lomonosov study on BDGIM testing at mid-latitudes using a single GNSS receiver.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/bdgim-single-receiver/";
          
        },
      },{id: "post-在莫斯科国立大学选择电离层建模",
        
          title: "在莫斯科国立大学选择电离层建模",
        
        description: "开始攻读硕士学位物理课程，并从语言准备转向大气和气候科学。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2019/msu-master-program/";
          
        },
      },{id: "post-выбор-ионосферного-моделирования-в-мгу",
        
          title: "Выбор ионосферного моделирования в МГУ",
        
        description: "Начало магистратуры. программа по физике и переход от языковой подготовки к наукам об атмосфере и климате.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2019/msu-master-program/";
          
        },
      },{id: "post-choosing-ionospheric-modeling-at-moscow-state-university-msu",
        
          title: "Choosing Ionospheric Modeling at Moscow State University (MSU)",
        
        description: "Starting the M.Sc. program in physics and moving from language preparation into atmospheric and climate sciences.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2019/msu-master-program/";
          
        },
      },{id: "post-我的第一篇罗蒙诺索夫论文是关于教育的",
        
          title: "我的第一篇罗蒙诺索夫论文是关于教育的",
        
        description: "2019 年罗蒙诺索夫会议论文关于现代中国教育以及为什么早期会议论文仍然很重要。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2019/first-lomonosov-education-paper/";
          
        },
      },{id: "post-моя-первая-статья-о-ломоносове-была-об-образовании",
        
          title: "Моя первая статья о Ломоносове была об образовании",
        
        description: "Доклад Ломоносовской конференции 2019 года о современном китайском образовании и почему ранний доклад конференции все еще важен.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2019/first-lomonosov-education-paper/";
          
        },
      },{id: "post-my-first-lomonosov-paper-was-about-education",
        
          title: "My First Lomonosov Paper Was About Education",
        
        description: "The 2019 Lomonosov conference paper on modern Chinese education and why an early conference paper still matters.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2019/first-lomonosov-education-paper/";
          
        },
      },{id: "post-将俄语作为科学工具来学习",
        
          title: "将俄语作为科学工具来学习",
        
        description: "为什么莫斯科国立大学俄罗斯语言和文化研究所的俄语培训是研究路径的一部分。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2018/russian-as-a-scientific-instrument/";
          
        },
      },{id: "post-изучение-русского-языка-как-научного-инструмента",
        
          title: "Изучение русского языка как научного инструмента",
        
        description: "Почему обучение русскому языку в Институте русского языка и культуры МГУ стало частью исследовательского пути.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2018/russian-as-a-scientific-instrument/";
          
        },
      },{id: "post-learning-russian-as-a-scientific-instrument",
        
          title: "Learning Russian as a Scientific Instrument",
        
        description: "Why Russian-language training at Moscow State University (MSU)’s Institute of Russian Language and Culture was part of the research path.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/russian-as-a-scientific-instrument/";
          
        },
      },{id: "post-离开上海海事-系统视角的价值",
        
          title: "离开上海海事：系统视角的价值",
        
        description: "从上海海事大学毕业并转向物理和俄语培训。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2017/leaving-shanghai-maritime/";
          
        },
      },{id: "post-уход-из-shanghai-maritime-ценность-системного-подхода",
        
          title: "Уход из Shanghai Maritime: ценность системного подхода",
        
        description: "Окончание Шанхайского морского университета и переход на физико-русское обучение.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2017/leaving-shanghai-maritime/";
          
        },
      },{id: "post-leaving-shanghai-maritime-the-value-of-a-systems-perspective",
        
          title: "Leaving Shanghai Maritime: The Value of a Systems Perspective",
        
        description: "Graduation from Shanghai Maritime University and the transition toward physics and Russian-language training.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2017/leaving-shanghai-maritime/";
          
        },
      },{id: "post-奖学金是一个反馈循环-而不是终点线",
        
          title: "奖学金是一个反馈循环，而不是终点线",
        
        description: "论国家励志奖学金以及获得奖励和变得更可靠之间的区别。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2016/scholarship-as-feedback/";
          
        },
      },{id: "post-стипендия-это-петля-обратной-связи-а-не-финишная-черта",
        
          title: "Стипендия — это петля обратной связи, а не финишная черта",
        
        description: "О Национальной стипендии поощрения и о разнице между вознаграждением и повышением надежности.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2016/scholarship-as-feedback/";
          
        },
      },{id: "post-a-scholarship-is-a-feedback-loop-not-a-finish-line",
        
          title: "A Scholarship Is a Feedback Loop, Not a Finish Line",
        
        description: "On the National Encouragement Scholarship and the difference between being rewarded and becoming more reliable.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2016/scholarship-as-feedback/";
          
        },
      },{id: "post-结构竞赛教会了我关于边界条件的知识",
        
          title: "结构竞赛教会了我关于边界条件的知识",
        
        description: "世界脑奥赛的记忆和提醒：边界条件决定模型是否有用。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2016/boundary-conditions-in-a-structures-competition/";
          
        },
      },{id: "post-чему-меня-научил-конкурс-конструкций-о-граничных-условиях",
        
          title: "Чему меня научил конкурс конструкций о граничных условиях",
        
        description: "Воспоминание о Всемирной олимпиаде мозга и напоминание о том, что граничные условия решают, полезна ли модель.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2016/boundary-conditions-in-a-structures-competition/";
          
        },
      },{id: "post-what-a-structures-competition-taught-me-about-boundary-conditions",
        
          title: "What a Structures Competition Taught Me About Boundary Conditions",
        
        description: "A memory from the World Brain Olympiad and a reminder that boundary conditions decide whether a model is useful.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2016/boundary-conditions-in-a-structures-competition/";
          
        },
      },{id: "post-海洋工程如何成为我大气物理工作的开始",
        
          title: "海洋工程如何成为我大气物理工作的开始",
        
        description: "第一篇文章讲述了为什么海事工程学位让我对导航、波浪和观察有了系统级的思考方式。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/zh/blog/2013/from-marine-engineering-to-atmospheric-physics/";
          
        },
      },{id: "post-как-морская-инженерия-стала-началом-моей-работы-по-физике-атмосферы",
        
          title: "Как морская инженерия стала началом моей работы по физике атмосферы",
        
        description: "Первый пост о том, почему степень морского инженера дала мне системный подход к навигации, волнам и наблюдениям.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/ru/blog/2013/from-marine-engineering-to-atmospheric-physics/";
          
        },
      },{id: "post-how-marine-engineering-became-the-start-of-my-atmospheric-physics-work",
        
          title: "How Marine Engineering Became the Start of My Atmospheric Physics Work",
        
        description: "A first post about why a maritime engineering degree gave me a systems-level way of thinking about navigation, waves and observation.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2013/from-marine-engineering-to-atmospheric-physics/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-joined-dalian-maritime-university-as-associate-professor",
          title: 'Joined Dalian Maritime University as Associate Professor',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-awarded-dalian-city-science-and-technology-project",
          title: 'Awarded Dalian City Science and Technology Project',
          description: "",
          section: "News",},{id: "projects-code-studio",
          title: 'Code Studio',
          description: "Edit code files in a real CodeMirror editor inside Obsidian, with live HTML/JSON/CSV/BibTeX preview, notebook, mail, saved-page and reference-list viewers, and in-app execution.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/code-studio/";
            },},{id: "projects-csc-doctoral-scholarship-russia-program",
          title: 'CSC Doctoral Scholarship — Russia Program',
          description: "China Scholarship Council (CSC) doctoral scholarship under the professional-talent training program for Russia, Ukraine and Belarus (2021–2024), supporting the PhD in Physics and Mathematics at Lomonosov Moscow State University.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/csc-phd-scholarship/";
            },},{id: "projects-dmu-xinghai-associate-professor-start-up-fund",
          title: 'DMU Xinghai Associate Professor Start-up Fund',
          description: "Principal investigator of the Xinghai Associate Professor research start-up fund at Dalian Maritime University (2026–2029), advancing GNSS/ionospheric correction for maritime navigation and supervising undergraduate capstone projects.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/dmu-startup-fund/";
            },},{id: "projects-huawei-russia-research-institute-s-amp-s-collaboration",
          title: 'Huawei Russia Research Institute — S&amp;amp;S Collaboration',
          description: "Expert Consultant at Huawei&#39;s Russia Research Institute (2023–2024), applying mathematics and physics to complex engineering problems in advanced-equipment R&amp;D and technology insight; recipient of the Extreme Insight Award.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/huawei-rri-collaboration/";
            },},{id: "projects-ionogim",
          title: 'ionogim',
          description: "Independent Python toolkit for GNSS-based global ionospheric TEC mapping — thin-shell geometry, broadcast orbits and spherical-harmonic inversion in one pipeline.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ionogim/";
            },},{id: "projects-msu-ionospheric-radio-tomography-facilities",
          title: 'MSU Ionospheric Radio-Tomography Facilities',
          description: "Shared research infrastructure of the MSU Chair of Atmospheric Physics used during the PhD: the coherent three-frequency satellite-signal reception complex (ISTINA 791391860) and the radio-tomographic complex for ionosphere and near-Earth space research (ISTINA 791393980).",
          section: "Projects",handler: () => {
              window.location.href = "/projects/msu-ionosphere-facilities/";
            },},{id: "projects-msu-state-task-122052000072-5-atmospheric-tomography",
          title: 'MSU State Task 122052000072-5 — Atmospheric Tomography',
          description: "Researcher in the long-running Russian state-assignment program at the MSU Chair of Atmospheric Physics (2004–2028) on satellite tomography and remote sensing of the atmosphere and ionosphere, TEC mapping and wave processes.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/msu-tomography-state-task/";
            },},{id: "projects-heic-image-preview",
          title: 'HEIC Image Preview',
          description: "Decode .heic and .heif photos inside Obsidian — libheif compiled to WebAssembly, bundled in a single main.js, fully offline.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/obsidian-heic-preview/";
            },},{id: "projects-icns-preview",
          title: 'ICNS Preview',
          description: "Preview Apple .icns icon files inside Obsidian — tab, modal or inline — with a pure-JavaScript parser and zero dependencies.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/obsidian-icns-preview/";
            },},{id: "projects-iwork-preview",
          title: 'iWork Preview',
          description: "Preview Pages, Numbers and Keynote documents inside Obsidian — cover rendering, zoom, embedded media and one-click export, fully local.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/obsidian-iwork-preview/";
            },},{id: "projects-rfbr-19-05-00941-satellite-radio-probing-of-the-ionosphere",
          title: 'RFBR 19-05-00941 — Satellite Radio Probing of the Ionosphere',
          description: "Researcher in the RFBR project led by E. S. Andreeva (2019–2021) on the structure and variations of high- and middle-latitude ionospheric parameters from satellite radio probing and radio-occultation data.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/rfbr-19-05-00941/";
            },},{id: "projects-rsf-22-27-00396-adaptive-ionospheric-modelling",
          title: 'RSF 22-27-00396 — Adaptive Ionospheric Modelling',
          description: "Researcher in the Russian Science Foundation project led by A. M. Padokhin (MSU, 2022–2023) on adaptive ionospheric modelling from heterogeneous remote-sensing data, radio tomography and inverse problems.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/rsf-22-27-00396/";
            },},{id: "projects-rsf-23-17-00157-ai-for-ionosphere-amp-navigation-quality",
          title: 'RSF 23-17-00157 — AI for Ionosphere &amp;amp; Navigation Quality',
          description: "Participant in the RSF project led by Yu. V. Yasyukevich (ISTP SB RAS, 2023–2026) on intelligent-data-analysis methods for monitoring and forecasting ionospheric conditions and high-precision navigation quality.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/rsf-23-17-00157/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%63%68%75%61%6E%66%75.%63%68%65%6E@%70%68%79%73%69%63%73.%6D%73%75.%72%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/ChuanfuChen", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/Chuanfu-Chen", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-9896-5841", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Chuanfu‑Chen‑3/", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=Cu65WpcAAAAJ", "_blank");
        },
      },{
        id: 'social-scopus',
        title: 'Scopus',
        section: 'Socials',
        handler: () => {
          window.open("https://www.scopus.com/authid/detail.uri?authorId=58292258000", "_blank");
        },
      },{
        id: 'social-wechat_qr',
        title: 'Wechat_qr',
        section: 'Socials',
        handler: () => {
          window.open("", "_blank");
        },
      },{
        id: 'social-whatsapp',
        title: 'whatsapp',
        section: 'Socials',
        handler: () => {
          window.open("https://wa.me/79252403456", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
