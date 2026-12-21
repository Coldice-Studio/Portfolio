/**
 * 作品集主配置文件（个人资料 + 作品卡片 + 真实履历与 Logo + 真实素材开关）
 * ============================================================================
 * 1. 修改 profile 中的姓名、邮箱、GitHub / LinkedIn 链接即可全局生效。
 * 2. 如需替换真实图片/视频，将文件放入 assets/media/ 并在对应 projects[*].media 填路径即可。
 */
window.SITE_CONFIG = {
  defaultLang: "zh",

  profile: {
    brand: {
      zh: "沈文松 Cold",
      en: "Wensong Shen"
    },
    email: "coldice0115@gmail.com",
    links: {
      github: "https://github.com/Coldice-Studio",
      linkedin: "https://www.linkedin.com/in/cold-shen/",
      resumePdf: "" // 例如: "assets/media/resume.pdf"，留空则自动隐藏
    },
    footnote: {
      zh: "© 2026 沈文松 Cold",
      en: "© 2026 Wensong Shen (Cold)"
    }
  },

  hero: {
    kicker: {
      zh: "品牌战略运营 · 全域营销策划",
      en: "Brand Strategy · Integrated Marketing"
    },
    headlineMain: {
      zh: "品牌战略与内容传播，",
      en: "Brand strategy, visual craft"
    },
    headlineMuted: {
      zh: "也自己写代码做工具。",
      en: "& code-built tools."
    },
    desc: {
      zh: "具备严谨流程思维与市场战略敏感度，横跨医药包装、国际会展与商业品牌——从海外展会视觉、宣传片、领英矩阵，到 Python 行业监测与前端页面落地。",
      en: "Bridging brand strategy, visual production, and hands-on engineering across pharmaceutical packaging, global trade shows, and hospitality—from campaigns and LinkedIn feeds to Python intelligence pipelines and web builds."
    },
    pedigreeLabel: {
      zh: "履职经历 / EXPERIENCE AT",
      en: "EXPERIENCE AT"
    }
  },

  ui: {
    zh: {
      pageTitle: "沈文松 Cold — Portfolio",
      navWorks: "精选作品",
      navExp: "履历",
      navContact: "联系",
      copyEmailShort: "联系邮箱",
      worksHeading: "精选作品",
      expHeading: "履历与教育",
      eduHeading: "教育背景",
      filterAll: "全部",
      filterTools: "信息工具",
      filterDigital: "代码与影像",
      filterBrand: "展会与社媒",
      toolsLabel: "工具栈",
      sheetHint: "点击空白处返回",
      copiedToast: "已复制邮箱：",
      copyEmailBtn: "复制邮箱",
      downloadResume: "简历 PDF ↗",
      contactTitle: "有想法或合作机会？随时聊聊。",
      contactSub: "品牌战略运营 · B2B 海外传播 · 内容与数字工具实践",
      lbDeliverable: "交付内容",
      lbTools: "工具与方式",
      lbNote: "说明",
      lbVisitLive: "访问链接 ↗",
      intelUpdated: "更新",
      intelRecords: "条",
      intelCompanies: "家企业",
      intelAll: "全部企业",
      intelHighlights: "本期核心速览",
      intelPeriod: "统计周期",
      intelMonthlySummary: "月度概要",
      liAll: "全部",
      liImage: "图文",
      liVideo: "视频",
      liWatchOriginal: "查看领英原视频 ↗"
    },
    en: {
      pageTitle: "Wensong Shen (Cold) — Portfolio",
      navWorks: "Selected Works",
      navExp: "Experience",
      navContact: "Contact",
      copyEmailShort: "Copy Email",
      worksHeading: "Selected Works",
      expHeading: "Experience & Education",
      eduHeading: "Education",
      filterAll: "All",
      filterTools: "Intelligence",
      filterDigital: "Code & Motion",
      filterBrand: "Events & Social",
      toolsLabel: "Stack",
      sheetHint: "Click outside to return",
      copiedToast: "Email copied: ",
      copyEmailBtn: "Copy Email",
      downloadResume: "Resume PDF ↗",
      contactTitle: "Have a project in mind? Let's talk.",
      contactSub: "Brand Strategy · Global B2B Communications · Digital Tooling",
      lbDeliverable: "DELIVERABLE",
      lbTools: "STACK",
      lbNote: "NOTES",
      lbVisitLive: "Visit Site ↗",
      intelUpdated: "Updated",
      intelRecords: "items",
      intelCompanies: "companies",
      intelAll: "All",
      intelHighlights: "Key Highlights",
      intelPeriod: "Period",
      intelMonthlySummary: "Monthly Summary",
      liAll: "All",
      liImage: "Image",
      liVideo: "Video",
      liWatchOriginal: "Watch on LinkedIn ↗"
    }
  },

  bentoCards: {
    intel: {
      category: "tools",
      tag: { zh: "Python · LLM · 实时同步", en: "Python · LLM · Live Sync" },
      title: { zh: "同行媒体看板", en: "Peer Media Monitor" },
      sub: {
        zh: "自动追踪同行官网、公众号与领英公开动态并生成月度复盘",
        en: "Automated multi-channel competitor tracking & monthly digest"
      }
    },
    codeVideo: {
      category: "digital",
      tag: { zh: "Remotion · 1080p 60fps", en: "Remotion · 1080p 60fps" },
      title: { zh: "AI 公司代码宣传片", en: "Code-Driven Promo Film" },
      sub: {
        zh: "用前端代码直接编排界面动效与数据可视化镜头",
        en: "Software UI motion & data flows authored directly in code"
      }
    },
    web: {
      category: "digital",
      tag: { zh: "HTML · CSS · JS · 响应式", en: "HTML · CSS · JS · Responsive" },
      title: { zh: "企业官网前端开发", en: "Corporate Website Build" },
      sub: {
        zh: "华兰药用包材英文官网落地与视觉升级 Demo，支持桌面 / 移动端实时预览",
        en: "HUALAN global pharma website build & redesigned live interactive desktop/mobile demo"
      }
    },
    linkedin: {
      category: "brand",
      tag: { zh: "LinkedIn · 图文 / 视频", en: "LinkedIn · Posts & Video" },
      title: { zh: "海外领英内容矩阵", en: "Global LinkedIn Feed" },
      sub: {
        zh: "面向海外制药客户的英文品牌动态、国际展会预热与短视频内容",
        en: "Brand updates, global exhibition previews, and short videos for pharma buyers"
      }
    },
    poster: {
      category: "brand",
      tag: { zh: "CPHI 欧洲 · 美国 · 俄罗斯", en: "CPHI Europe · USA · Russia" },
      title: { zh: "国际展会主视觉海报", en: "Exhibition Key Visuals" },
      sub: {
        zh: "海外医药展会主视觉与系列产品海报",
        en: "Trade show key visuals & technical posters"
      }
    },
    brochure: {
      category: "brand",
      tag: { zh: "双面单页 · 3D 翻转", en: "Double-Sided · 3D Flip" },
      title: { zh: "产品双语宣传单页", en: "Bilingual Product Flyers" },
      sub: {
        zh: "5 张正面英文 / 反面中文产品单页，支持 3D 翻转查看正反面",
        en: "5 double-sided EN/ZH product datasheets with interactive 3D flip"
      }
    },
    expoVideo: {
      category: "brand",
      tag: { zh: "拍摄统筹 · 48h 快剪", en: "Filming · 48h Turnaround" },
      title: { zh: "国际展会现场剪辑", en: "Trade Show Recap Reel" },
      sub: {
        zh: "统筹海外展台拍摄并快速交付展后回顾成片",
        en: "On-site production & fast-turnaround recap film"
      }
    }
  },

  about: {
    bio: {
      zh: "我具备严谨流程思维与市场战略敏感度，善于以用户为核心统筹品牌项目、内容矩阵与展会传播，落地高质量市场化数字品牌体验。",
      en: "Grounded in structured process thinking and sharp market sensitivity, I lead user-centric brand programs, content matrices, and exhibition communications to deliver cohesive digital brand experiences."
    },
    education: [
      {
        school: { zh: "香港浸会大学", en: "Hong Kong Baptist University" },
        degree: { zh: "文学硕士 · 传媒管理", en: "Master, Media Management" },
        period: "2020.09 — 2021.10",
        periodEn: "2020.09 – 2021.08",
        gpa: { zh: "全英文教学 · GPA 3.2/4.0（top 15%）", en: "GPA: 3.2/4.0 (top 15%)" },
        courses: {
          zh: "主修：媒体内容运营、媒体项目策划、媒体组织、整合营销传播",
          en: "Module: Media Content Operation, Media Project Planning, Media Organization, Integrated Marketing Communication"
        }
      },
      {
        school: { zh: "香港浸会大学", en: "Hong Kong Baptist University" },
        degree: { zh: "文学学士 · 公共关系与广告", en: "Bachelor, Public Relations and Advertising" },
        period: "2016.09 — 2020.07",
        periodEn: "2016.09 – 2020.07",
        gpa: { zh: "全英文教学 · GPA 3.0/4.0（top 20%）", en: "GPA: 3.0/4.0 (top 20%)" },
        courses: {
          zh: "主修：传播理论、文案设计、广告视觉设计、组织行为学",
          en: "Module: Communication Theory, Copywriting Design, Advertising Visual Design, Organizational Behavior"
        }
      }
    ],
    tools: [
      "Photoshop",
      "Illustrator",
      "InDesign",
      "Premiere Pro",
      "After Effects",
      "Lightroom",
      "Audition",
      "Python",
      "LLM",
      "HTML / CSS / JS",
      "Remotion",
      "Office"
    ],
    experience: [
      {
        id: "hualan",
        shortName: { zh: "华兰股份", en: "Hualan" },
        period: "2025.06 — 至今",
        periodEn: "2025.06 – Present",
        logo: "assets/media/logos/hualan.webp",
        logoStyle: "light",
        role: { zh: "市场经理", en: "Marketing Manager" },
        org: {
          zh: "江苏华兰药用新材料股份有限公司（医药行业）",
          en: "Jiangsu Hualan New Pharmaceutical Material Co., Ltd. (Pharmaceutical Industry)"
        },
        bullets: {
          zh: [
            "负责医药包装产品宣传册、技术手册等营销物料的设计排版，输出标准化品牌推广素材",
            "统筹微信公众号、领英账号运营，制定内容策略并独立完成行业资讯、产品科普推文撰写及视觉设计",
            "主导企业宣传片全流程落地，完成创意策划、脚本撰写、拍摄及剪辑工作",
            "全权负责海内外高端医药展会整体宣传，统筹展台视觉、物料制作与对外传播，全年落地 20 余场行业展会",
            "开展企业官网日常运维、UI 设计与内容更新，定期发布新闻稿件与产品资讯，提升品牌专业度与行业曝光"
          ],
          en: [
            "Marketing Collateral Design: Design and layout comprehensive product brochures, technical manuals, and promotional materials for pharmaceutical primary packaging solutions",
            "Social Media & Content Management: Spearhead the operation of the corporate LinkedIn and WeChat Official Accounts. Formulate content strategies, write high-quality industry updates, and design visual posts",
            "Corporate Video Production: Oversee the end-to-end production of HUALAN promotional videos. Coordinate concept development, scriptwriting, and visual storytelling.",
            "Global Exhibition Coordination: Plan and execute visual marketing and communication support for major international industry exhibitions (e.g., Pharmapack, Interphex, CPHI). Create booth graphics, targeted promotional content.",
            "Website Optimization & Maintenance: Regularly update and maintain the official corporate website. Optimize the user interface, publish official press releases, and ensure seamless access."
          ]
        }
      },
      {
        id: "reed",
        shortName: { zh: "励展中国", en: "RX Global" },
        period: "2024.02 — 2025.04",
        periodEn: "2024.02 – 2025.04",
        logo: "assets/media/logos/rx.webp",
        logoStyle: "dark",
        role: { zh: "市场传讯主任", en: "Marketing Communication Executive" },
        org: {
          zh: "励展（中国）投资有限公司（会展行业）",
          en: "RX Global (Exhibition Industry)"
        },
        bullets: {
          zh: [
            "参与集团品牌战略体系 0-1 搭建，梳理确立品牌愿景、核心理念及 VI 视觉体系，搭建多品牌联动运营策略",
            "搭建微信公众号、视频号、抖音自媒体传播矩阵，策划产出爆款系列视频，累计实现 20w+ 全域曝光，单条最高播放 3w+",
            "迭代优化集团及下属子公司官网架构与内容体系，助力官网新增流量 10w+",
            "统筹大型行业展会策划工作，落地活动方案撰写、全域预热宣发及宣传视频制作等全流程工作"
          ],
          en: [
            "Content Release: Responsible for event content selection, topic planning, and integrated communication writing of Tencent Video Account, TikTok, Official Account and other platforms",
            "Media Segment: Responsible for the establishment of matrix accounts, formulating plans, optimizing processes, promoting video and live broadcast content, achieving brand promotion and store construction.",
            "KOL Cooperation: Select and collaborate with KOLs related to exhibitions, develop overall strategies and forms of cooperation for KOL cooperation, and create cooperation content.",
            "Optimize Official Website and Mini Program: Update and maintain the official website and mini program, provide exhibition guides for exhibitors and visitors, and optimize the registration process. Plan and write press releases to disseminate industry information."
          ]
        }
      },
      {
        id: "jinmao",
        shortName: { zh: "中国金茂", en: "Jinmao" },
        period: "2023.02 — 2024.02",
        periodEn: "2023.02 – 2024.02",
        logo: "assets/media/logos/jinmao.webp",
        logoStyle: "bleed",
        role: { zh: "营销策划专员", en: "Group Marketing Staff" },
        org: {
          zh: "金茂（中国）投资管理有限公司（酒店行业）",
          en: "Jinmao (China) Hotel Investments and Management Limited (Hotel Industry)"
        },
        bullets: {
          zh: [
            "负责金茂尊享公众号与商城小程序运营，完成月度及季度内容规划，优化界面并策划会员日、限时折扣等营销活动",
            "运营供应链系统，参与建立标准管理体系，评估供应商资质与生产能力，精细化仓储品控以降低库存损耗",
            "与超 20 家供应商洽谈并签订 30 余份经销合同，参与条款拟定、商务谈判及履约全流程"
          ],
          en: [
            "Official Account Operation: Publish the content regularly every month and quarter, write high-quality tweets and posters, including industry information, event announcements and preferential information",
            "Mini Program Operation: Product updating, PO processing and logistics service, maintaining and optimizing interfaces.",
            "Group Procurement Coordinator: Coordinate the group procurement business between properties and suppliers",
            "Purchasing Role for the Trading Business: Prepare the purchasing contracts, initiate the POs, prepare the delivery notes and schedule the payments",
            "Finance Coordinator: Assist finance to summary monthly revenue report and inventory ledger; be responsible for AR collection."
          ]
        }
      },
      {
        id: "gcl",
        shortName: { zh: "协鑫集团", en: "GCL" },
        period: "2021.11 — 2023.01",
        periodEn: "2021.11 – 2023.01",
        logo: "assets/media/logos/gcl.webp",
        logoStyle: "light",
        role: { zh: "品牌经理", en: "Brand Manager" },
        org: {
          zh: "协鑫集团（新能源行业）",
          en: "Golden Concord Limited Group Co., Ltd (New Energy Industry)"
        },
        bullets: {
          zh: [
            "参与集团品牌战略体系 0-1 搭建，梳理确立品牌愿景、核心理念及 VI 视觉体系，搭建多品牌联动运营策略",
            "搭建微信公众号、视频号、抖音自媒体传播矩阵，策划产出爆款系列视频，累计实现 20w+ 全域曝光，单条最高播放 3w+",
            "迭代优化集团及下属子公司官网架构与内容体系，助力官网新增流量 10w+",
            "统筹 SNEC 等新能源行业大型展会策划工作，落地活动方案撰写、全域预热宣发及宣传视频制作全流程"
          ],
          en: [
            "Video Creation: Responsible for planning the production of short videos and putting them on WeChat video account and Tik Tok. Every short video gained more than 20000 views on average, and the Tik Tok account has increased 600+ followers.",
            "Event Planning: Plan large-scale exhibitions and events in the new energy industry such as SNEC, including proposal writing, event preheating, brand placement, and promotional video production",
            "Media Operation: Responsible for the daily operation and promotion self-media platform, increasing attention and fan activity, and interacting with fans in a timely manner; collecting user feedback, analyzing user behavior and needs, and complete thematic planning activities.",
            "Brand Evaluation: Planned brand promotion programs, proposed brand construction programs, evaluated the communication forms and corporate image communication of energy-related activities."
          ]
        }
      }
    ]
  },

  projects: {
    web: {
      cardTitle: { zh: "企业官网前端开发", en: "Corporate Website Build" },
      type: "web",
      deliverable: {
        zh: "华兰英文官网静态架构落地 + 视觉升级单页交互 Demo（支持桌面 / 移动端实时切换）",
        en: "HUALAN global corporate site static build + redesigned interactive single-page demo"
      },
      tools: {
        zh: "HTML · CSS · JavaScript（零构建静态部署）",
        en: "HTML · CSS · JavaScript (Zero-Build Static)"
      },
      note: {
        zh: "基于线上实际落地的华兰英文官网（en.hua-lan.com）真实产品线、企业数据与新闻素材，在作品集 Demo 中重新梳理信息层级与瑞士医疗器械级极简视觉，去掉冗余装饰，强化产品参数筛选与海内外加载体验。",
        en: "Built upon the real HUALAN English corporate website (en.hua-lan.com), visually refined in this interactive demo with Swiss MedTech hierarchy, interactive product spec drawers, and crisp responsive desktop/mobile layouts."
      },
      media: {
        coverImage: "",
        demoUrl: "hualan-demo.html?v=4",
        liveUrl: ""
      }
    },

    codeVideo: {
      cardTitle: { zh: "AI 公司代码宣传片", en: "Code-Driven Promo Film" },
      type: "video",
      duration: 105,
      scenes: [
        {
          time: "00:00",
          sec: 0,
          label: { zh: "01 文献检索", en: "01 Query UI" },
          heading: "SCENE 01 / LITERATURE QUERY",
          sub: { zh: "流式输入与分子关键词匹配界面", en: "Streaming query UI & molecular keyword matching" }
        },
        {
          time: "00:36",
          sec: 36,
          label: { zh: "02 知识图谱", en: "02 Entity Graph" },
          heading: "SCENE 02 / ENTITY GRAPH",
          sub: { zh: "药包材标准 USP <382> 与临床文献节点连线", en: "Linking USP <382> standards with clinical reference nodes" }
        },
        {
          time: "01:12",
          sec: 72,
          label: { zh: "03 数据溯源", en: "03 Citations" },
          heading: "SCENE 03 / CITATION OUTPUT",
          sub: { zh: "高对比度参数表格与原文引用定位", en: "High-contrast spec tables with source citation anchors" }
        }
      ],
      deliverable: {
        zh: "1080p 完整版代码宣传片（MedGraphFilm）及无声循环切片",
        en: "Full 1080p code-driven film (MedGraphFilm) plus looping clips"
      },
      tools: { zh: "Remotion · React · Three.js · SVG", en: "Remotion · React · Three.js · SVG" },
      note: {
        zh: "直接用前端代码编写界面动效与数据流动画，比传统关键帧更准确地还原软件交互和文字排版。",
        en: "Authored UI choreography and data flows directly in code for pixel-accurate typography and software motion."
      },
      media: {
        coverImage: "",
        posterSrc: "assets/media/medgraph-poster.webp",
        videoSrc: "assets/media/MedGraphFilm.mp4",
        durationLabel: "01:00"
      }
    },

    poster: {
      cardTitle: { zh: "国际展会主视觉海报", en: "Exhibition Key Visuals" },
      type: "poster",
      deliverable: {
        zh: "CPHI欧洲展会海报、美国展会海报、俄罗斯展会海报",
        en: "CPHI Europe, USA & Russia International Exhibition Posters"
      },
      tools: { zh: "Illustrator · Photoshop · InDesign", en: "Illustrator · Photoshop · InDesign" },
      note: {
        zh: "围绕欧、美、俄三地国际医药展会定制主视觉，将主办城市文化地标与现代展台结构设计自然融合，直观呈现药用胶塞、预灌封组件等核心产品形态与展位导视信息，兼顾海外品牌辨识度与专业工业质感。",
        en: "Tailored key visuals for global pharma trade shows across Europe, the US, and Russia—blending host-city architectural motifs and booth structure renders with clear showcases of elastomeric closures and drug delivery components."
      },
      media: {
        coverImage: "",
        posterImages: [
          {
            src: "assets/media/posters/cphi-europe.webp",
            label: { zh: "CPHI欧洲展会海报", en: "CPHI Europe Poster" }
          },
          {
            src: "assets/media/posters/usa-invitation.webp",
            label: { zh: "美国展会海报", en: "USA Expo Poster" }
          },
          {
            src: "assets/media/posters/russia-poster.webp",
            label: { zh: "俄罗斯展会海报", en: "Russia Expo Poster" }
          }
        ]
      }
    },

    brochure: {
      cardTitle: { zh: "产品双语宣传单页", en: "Bilingual Product Flyers" },
      type: "brochure",
      deliverable: {
        zh: "5 张双面中英产品宣传单页（正面英文 / 反面中文，无封底封面独立单页）",
        en: "5 standalone double-sided bilingual product flyers (Front EN / Back ZH)"
      },
      tools: { zh: "InDesign · Illustrator · Photoshop", en: "InDesign · Illustrator · Photoshop" },
      note: {
        zh: "针对国内外医药展会现场高效分发场景，将核心产品线浓缩为 5 张正反双语单页：正面英文、反面中文，以统一网格与图标系统清晰呈现结构卖点与规格参数。",
        en: "Engineered for agile distribution at global pharma trade shows: 5 standalone double-sided sheets (English front, Chinese back) unifying product renders, visual highlights, and technical specification tables."
      },
      media: {
        coverImage: "",
        sheets: [
          {
            id: "cartridge",
            label: { zh: "01 卡式瓶组件", en: "01 Cartridge" },
            frontTitle: "Cartridge Components",
            backTitle: "卡式瓶组件",
            frontEn: "assets/media/brochure/page-01.webp",
            backZh: "assets/media/brochure/page-02.webp"
          },
          {
            id: "pfs",
            label: { zh: "02 预灌封组件", en: "02 PFS Components" },
            frontTitle: "Pre-Fillable Syringe Components",
            backTitle: "预灌封注射器组件",
            frontEn: "assets/media/brochure/page-03.webp",
            backZh: "assets/media/brochure/page-04.webp"
          },
          {
            id: "cop-pfs",
            label: { zh: "03 COP 预灌封系统", en: "03 COP Syringe" },
            frontTitle: "Pre-Filled Syringe System (COP)",
            backTitle: "预灌封注射器系统 (COP)",
            frontEn: "assets/media/brochure/page-05.webp",
            backZh: "assets/media/brochure/page-06.webp"
          },
          {
            id: "blood-gasket",
            label: { zh: "04 采血塞 & 活塞", en: "04 Blood & Gasket" },
            frontTitle: "Blood Collection & Syringe Gasket",
            backTitle: "采血塞 / 预冲洗活塞",
            frontEn: "assets/media/brochure/page-07.webp",
            backZh: "assets/media/brochure/page-08.webp"
          },
          {
            id: "vial-cap",
            label: { zh: "05 COP 西林瓶 & 组合盖", en: "05 COP Vial & Cap" },
            frontTitle: "COP Vial & CombiCap",
            backTitle: "西林瓶 / 组合盖",
            frontEn: "assets/media/brochure/page-09.webp",
            backZh: "assets/media/brochure/page-10.webp"
          }
        ]
      }
    },

    expoVideo: {
      cardTitle: { zh: "国际展会现场剪辑", en: "Trade Show Recap Reel" },
      type: "video",
      duration: 72,
      scenes: [
        {
          time: "00:00",
          sec: 0,
          label: { zh: "01 展馆空镜", en: "01 Show Hall" },
          heading: "CUT 01 / EXHIBITION HALL",
          sub: { zh: "开展前展位结构、样品陈列与灯光细节", en: "Pre-opening booth architecture & sample displays" }
        },
        {
          time: "00:24",
          sec: 24,
          label: { zh: "02 现场洽谈", en: "02 Talks" },
          heading: "CUT 02 / ON-SITE TALKS",
          sub: { zh: "现场产品讲解与海外客户洽谈纪实镜头", en: "Documentary footage of booth discussions" }
        },
        {
          time: "00:50",
          sec: 50,
          label: { zh: "03 英文落版", en: "03 Closing" },
          heading: "CUT 03 / CLOSING FRAME",
          sub: { zh: "英文信息字幕与展后联系入口", en: "English end-slate with post-show contact" }
        }
      ],
      deliverable: {
        zh: "CPHI 国际展会现场回顾成片及社媒传播剪辑版",
        en: "CPHI international trade show recap film & social cutdown"
      },
      tools: { zh: "现场拍摄统筹 · Premiere Pro", en: "On-site Shotlist · Premiere Pro" },
      note: {
        zh: "统筹现场拍摄清单并在撤展后 48 小时内完成剪辑，供销售团队展后跟进海外客户及领英社媒传播使用。",
        en: "Coordinated on-site filming and delivered the final edit within 48 hours for overseas sales follow-up and LinkedIn distribution."
      },
      media: {
        coverImage: "",
        posterSrc: "assets/media/cphi-recap-poster.webp?v=2",
        videoSrc: "assets/media/cphi-recap.mp4",
        durationLabel: "01:07"
      }
    }
  }
};
