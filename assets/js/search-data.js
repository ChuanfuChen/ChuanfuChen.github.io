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
  },{id: "nav-博客",
          title: "博客",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-блог",
          title: "Блог",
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
        },{id: "nav-论文",
          title: "论文",
          description: "经同行评议的期刊论文与会议论文，按发表时间倒序排列。",
          section: "Navigation",
          handler: () => {
            window.location.href = "/zh/publications/";
          },
        },{id: "nav-публикации",
          title: "Публикации",
          description: "Рецензируемые журнальные статьи и материалы конференций в обратном хронологическом порядке.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ru/publications/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Peer-reviewed journal articles and conference papers, sorted in reverse chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-项目",
          title: "项目",
          description: "我自己写并维护的工具：科研代码与每天在用的插件。",
          section: "Navigation",
          handler: () => {
            window.location.href = "/zh/projects/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Tools I build and maintain — research code and the plugins I use every day.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Tools I build and maintain — research code and the plugins I use every day.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ru/projects/";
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
        },{id: "nav-repositories",
          title: "repositories",
          description: "Local-first tools I write for my own research vault — Obsidian plugins that open the file types Obsidian cannot.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ru/repositories/";
          },
        },{id: "nav-简历",
          title: "简历",
          description: "点击顶部的 PDF 按钮即可下载完整简历。",
          section: "Navigation",
          handler: () => {
            window.location.href = "/zh/cv/";
          },
        },{id: "nav-резюме",
          title: "Резюме",
          description: "Полную версию резюме можно скачать по кнопке PDF вверху страницы.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ru/cv/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "You can click the top pdf download button.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-教学",
          title: "教学",
          description: "物理学",
          section: "Navigation",
          handler: () => {
            window.location.href = "/zh/teaching/";
          },
        },{id: "nav-преподавание",
          title: "Преподавание",
          description: "Физика",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ru/teaching/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Physics",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-people",
          title: "people",
          description: "members of the lab or group",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-people",
          title: "people",
          description: "members of the lab or group",
          section: "Navigation",
          handler: () => {
            window.location.href = "/zh/people/";
          },
        },{id: "nav-people",
          title: "people",
          description: "members of the lab or group",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ru/people/";
          },
        },{id: "dropdown-bookshelf",
              title: "bookshelf",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/books/";
              },
            },{id: "dropdown-bookshelf",
              title: "bookshelf",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/books/";
              },
            },{id: "dropdown-bookshelf",
              title: "bookshelf",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/books/";
              },
            },{id: "post-restarting-the-blog-one-post-one-idea",
        
          title: "Restarting the Blog: One Post, One Idea",
        
        description: "Why the blog is being rebuilt as a sequence of focused notes rather than a single research summary.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/one-post-one-idea/";
          
        },
      },{id: "post-ionogim-turning-a-gim-workflow-into-reproducible-code",
        
          title: "ionogim: Turning a GIM Workflow into Reproducible Code",
        
        description: "The ionogim project and why research code should make every processing choice inspectable.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/ionogim-reproducible-gim/";
          
        },
      },{id: "post-why-i-started-building-small-local-first-research-tools",
        
          title: "Why I Started Building Small Local-First Research Tools",
        
        description: "A workflow reflection around the Obsidian preview and code tools released in December 2026.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/local-first-research-tools/";
          
        },
      },{id: "post-mesoscale-ionospheric-waves-need-multi-mission-observations",
        
          title: "Mesoscale Ionospheric Waves Need Multi-Mission Observations",
        
        description: "The Obukhov 2026 conference contribution with Victor Zakharov using Swarm and CSES data.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/mesoscale-waves-swarm-cses/";
          
        },
      },{id: "post-starting-as-an-associate-professor-at-dalian-maritime-university",
        
          title: "Starting as an Associate Professor at Dalian Maritime University",
        
        description: "A new role at the College of Information Science and Technology, Dalian Maritime University.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/dlmu-associate-professor/";
          
        },
      },{id: "post-fine-scale-magnetopause-waves-remind-us-that-boundaries-are-dynamic",
        
          title: "Fine-Scale Magnetopause Waves Remind Us That Boundaries Are Dynamic",
        
        description: "Co-authored JGR: Space Physics paper on low-to-midlatitude magnetopause undulations.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/magnetopause-undulations/";
          
        },
      },{id: "post-what-mars-pickup-ions-taught-me-about-linear-stability-analysis",
        
          title: "What Mars Pickup Ions Taught Me About Linear Stability Analysis",
        
        description: "Co-authored ApJ paper on solar-wind parameters and pickup-ion beam instabilities upstream of Mars.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/mars-pickup-ions/";
          
        },
      },{id: "post-reviewing-papers-is-a-way-to-learn-how-science-is-checked",
        
          title: "Reviewing Papers Is a Way to Learn How Science Is Checked",
        
        description: "Becoming a reviewer for Advances in Space Research and Springer Nature journals.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/reviewing-papers/";
          
        },
      },{id: "post-taking-altboc-questions-to-the-auroral-physics-community",
        
          title: "Taking AltBOC Questions to the Auroral Physics Community",
        
        description: "The 48th Annual Seminar on Physics of Auroral Phenomena in Apatity.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/apatity-altboc-seminar/";
          
        },
      },{id: "post-staying-connected-to-msu-as-a-junior-researcher",
        
          title: "Staying Connected to MSU as a Junior Researcher",
        
        description: "Continuing research at MSU from 2025 while building a new academic position in China.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/junior-researcher-msu/";
          
        },
      },{id: "post-what-it-means-to-represent-gec-in-operational-models",
        
          title: "What It Means to Represent GEC in Operational Models",
        
        description: "The 2025 Journal of Radio Electronics paper on GEC in Klobuchar, BDGIM and NeQuickG.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/gec-operational-models-jre/";
          
        },
      },{id: "post-altboc-is-not-just-a-signal-it-changes-how-we-estimate-tec",
        
          title: "AltBOC Is Not Just a Signal: It Changes How We Estimate TEC",
        
        description: "The first-author Sensors paper on Galileo and BeiDou AltBOC signals for ionospheric TEC studies.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/altboc-tec-perspectives/";
          
        },
      },{id: "post-defending-a-thesis-built-around-models-signals-and-diagnostics",
        
          title: "Defending a Thesis Built Around Models, Signals and Diagnostics",
        
        description: "Completing the Ph.D. in physics and mathematics at MSU in September 2024.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/phd-defense/";
          
        },
      },{id: "post-when-ionospheric-tomography-enters-a-device-algorithm-summit",
        
          title: "When Ionospheric Tomography Enters a Device-Algorithm Summit",
        
        description: "The HUAWEI Device Algorithm Summit 2024 contribution with Artem Padokhin on GNSS, tomography and disturbances.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/huawei-summit-ionosphere/";
          
        },
      },{id: "post-gec-changes-the-question-from-ray-paths-to-the-global-ionosphere",
        
          title: "GEC Changes the Question from Ray Paths to the Global Ionosphere",
        
        description: "The PROGNOZ-2024 contribution on GEC representation in BDGIM and NeQuickG.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/gec-bdgim-nequickg-prognoz/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-why-the-radio-sounding-seminar-matters-for-model-evaluation",
        
          title: "Why the Radio Sounding Seminar Matters for Model Evaluation",
        
        description: "The 2024 Ionospheric Radio Sounding seminar contribution on GEC in NeQuickG, BDGIM and global models.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/ionospheric-radio-sounding-seminar/";
          
        },
      },{id: "post-what-the-extreme-insight-award-meant-beyond-the-prize",
        
          title: "What the Extreme Insight Award Meant Beyond the Prize",
        
        description: "The 2024 Huawei Russia Research Institute Extreme Insight Award.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/extreme-insight-award/";
          
        },
      },{id: "post-connecting-ionospheric-research-to-device-algorithms",
        
          title: "Connecting Ionospheric Research to Device Algorithms",
        
        description: "Working as an expert consultant at Huawei Russia Research Center from 2023 to 2024.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/huawei-consulting/";
          
        },
      },{id: "post-tec-agreement-does-not-guarantee-positioning-accuracy",
        
          title: "TEC Agreement Does Not Guarantee Positioning Accuracy",
        
        description: "The 2023 Sensors comparison of nine ionospheric models in TEC and positioning domains.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/nine-models-tce-positioning/";
          
        },
      },{id: "post-why-bdgim-needed-a-china-region-test",
        
          title: "Why BDGIM Needed a China-Region Test",
        
        description: "The 2022 Remote Sensing Conference paper on BDGIM ionospheric-delay testing in the China region.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/bdgim-china-region/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-starting-the-ph-d-from-using-models-to-questioning-them",
        
          title: "Starting the Ph.D.: From Using Models to Questioning Them",
        
        description: "The beginning of doctoral research in atmospheric and climate sciences at MSU.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/phd-start/";
          
        },
      },{id: "post-the-csc-training-program-and-the-value-of-crossing-disciplines",
        
          title: "The CSC Training Program and the Value of Crossing Disciplines",
        
        description: "The China Scholarship Council training program for professionals in Russia, Ukraine and Belarus.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/csc-training-program/";
          
        },
      },{id: "post-an-early-award-was-a-signal-to-keep-testing-models",
        
          title: "An Early Award Was a Signal to Keep Testing Models",
        
        description: "The 2020 MSU award for an outstanding report at the international youth scientific conference.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/lomonosov-award/";
          
        },
      },{id: "post-one-receiver-can-still-ask-a-serious-question-about-bdgim",
        
          title: "One Receiver Can Still Ask a Serious Question About BDGIM",
        
        description: "The 2020 Lomonosov study on BDGIM testing at mid-latitudes using a single GNSS receiver.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/bdgim-single-receiver/";
          
        },
      },{id: "post-choosing-ionospheric-modeling-at-msu",
        
          title: "Choosing Ionospheric Modeling at MSU",
        
        description: "Starting the M.Sc. program in physics and moving from language preparation into atmospheric and climate sciences.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2019/msu-master-program/";
          
        },
      },{id: "post-my-first-lomonosov-paper-was-about-education",
        
          title: "My First Lomonosov Paper Was About Education",
        
        description: "The 2019 Lomonosov conference paper on modern Chinese education and why an early conference paper still matters.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2019/first-lomonosov-education-paper/";
          
        },
      },{id: "post-learning-russian-as-a-scientific-instrument",
        
          title: "Learning Russian as a Scientific Instrument",
        
        description: "Why Russian-language training at MSU’s Institute of Russian Language and Culture was part of the research path.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/russian-as-a-scientific-instrument/";
          
        },
      },{id: "post-leaving-shanghai-maritime-the-value-of-a-systems-perspective",
        
          title: "Leaving Shanghai Maritime: The Value of a Systems Perspective",
        
        description: "Graduation from Shanghai Maritime University and the transition toward physics and Russian-language training.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2017/leaving-shanghai-maritime/";
          
        },
      },{id: "post-a-scholarship-is-a-feedback-loop-not-a-finish-line",
        
          title: "A Scholarship Is a Feedback Loop, Not a Finish Line",
        
        description: "On the National Encouragement Scholarship and the difference between being rewarded and becoming more reliable.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2016/scholarship-as-feedback/";
          
        },
      },{id: "post-what-a-structures-competition-taught-me-about-boundary-conditions",
        
          title: "What a Structures Competition Taught Me About Boundary Conditions",
        
        description: "A memory from the World Brain Olympiad and a reminder that boundary conditions decide whether a model is useful.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2016/boundary-conditions-in-a-structures-competition/";
          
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
            },},{id: "projects-ionogim",
          title: 'ionogim',
          description: "Independent Python toolkit for GNSS-based global ionospheric TEC mapping — thin-shell geometry, broadcast orbits and spherical-harmonic inversion in one pipeline.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ionogim/";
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
