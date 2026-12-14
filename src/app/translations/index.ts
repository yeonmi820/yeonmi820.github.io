import type { ProjectCopy, ProjectSlug } from "../projects";

export const translations = {
  en: {
    nav: {
      portfolio: "Portfolio",
      work: "Work",
      about: "About",
      experience: "Experience",
      resume: "Resume",
      home: "Home",
    },
    hero: {
      greeting: "Yanmei Cui",
      tagline: "Game Design, Technology & Collaboration",
      shortcuts: [
        { before: "Press", key: "E", after: "to Play." },
        { before: "Or", key: "R", after: "to Resume ;P" },
      ],
      background: [
        "Bridging creative ideas, technical development, and people.",
        "Mandarin · Korean · English",
      ],
      viewWork: "View Work",
      resume: "Resume",
    },
    work: {
      title: "Selected Work",
      detailsComingSoon: "Project details coming soon",
      games: {
        "bunny-adventure-2": {
          description: "A 3D puzzle adventure about a rabbit that escapes its burrow only to find a forest full of strange creatures.",
          tags: ["3D Adventure", "Environmental Puzzles"],
          overview: [
            "How does a rabbit move a boulder? By pulling on a branch. In the opening level, you tug the branch loose with your teeth and the boulder rolls into a gap, clearing a path out of the burrow.",
            "Inside the burrow, we use fixed camera angles to keep the branch and the boulder in the same frame. Outside, the camera follows you into the tall grass. You have to watch how the creatures move and decide when to sneak past and when to run.",
            "Bunny Adventure 2 is a team project in development with Unity HDRP.",
            "Where’s Bunny Adventure 1? There isn’t one. The 2 is part of the name.",
          ].join("\n\n"),
        },
        "no-comment": {
          description: "Overlay patterns, reveal secrets: A puzzle game of redacted truths.",
          tags: ["Puzzle", "Global GameJam", "Narrative"],
          role: "Game Designer",
          overview:
            "A satirical puzzle game created for Global Game Jam. Playing as a corporate censor, players must use an 'overlap-to-clear' mechanic to manipulate black blocks—strategically redacting critical information from documents to meet the organization's hidden agendas. \n\n https://globalgamejam.org/games/2026/no-comment-0",
          challenges:
            "Teaching the core 'overlap-to-clear' mechanic intuitively through gameplay, minimizing reliance on explicit text tutorials.",
          solution:
            "Designed an interactive main menu where players must naturally apply the overlap mechanic to generate the 'START' button, creating an 'invisible tutorial' that teaches the rules before the game even begins.",
        },
        "realm-of-seasons": {
          description: "An area-control cards-based borad game",
          tags: ["Area Control", "Cards", "Turn-based"],
          role: "Game Designer",
          overview:
            "A turn-based area control board game featuring a unique seasonal magic system. Assuming the roles of the four seasons, players deploy tokens to conquer territories while utilizing spell cards to manipulate the board state and disrupt opponents' hands.",
          challenges:
            "Balancing the asymmetric abilities of four distinct factions (seasons)—ensuring each deck feels thematically authentic while maintaining competitive fairness and continuous player engagement.",
          solution:
            "Conducted 10+ iterative playtesting sessions to fine-tune mutually countering card effects. This fostered deep strategic counterplay, ultimately establishing a dynamic, self-balancing game ecosystem.",
        },
        avengine: {
          description: "A custom 3D game engine built with C++, Vulkan, and SDL3.",
          tags: ["Game Engine", "C++", "Vulkan"],
          role: "Developer",
          overview:
            "A custom cross-platform 3D game engine built from scratch using C++, Vulkan, and SDL3. As a Core Engine Programmer, I co-architected the modular framework and developed the Input and Camera subsystems, ultimately validating the engine's capability by delivering a fully playable 3D game demo.\n\nhttps://github.com/Game-Engine-Team/Engine",
          challenges:
            "The main difficulty lay in architectural decoupling for cross-platform portability. For the Input system, it required completely separating high-level game logic from OS-specific SDL3 hardware calls. For the Camera system, the challenge was flawlessly integrating it into our custom Entity-Node scene graph, decoupling mathematical calculations from the Vulkan rendering pipeline, and designing a highly extensible base class structure.",
          solution:
            "Engineered a robust abstraction layer translating raw SDL3 events into engine-agnostic input signals, and implemented a JSON-based data-driven pipeline for dynamic key binding configurations. Designed a scalable Object-Oriented base camera class, implementing it as a distinct Node component that strictly separates update logic from rendering. Collaborated with the team to successfully build a stable 3D game demo utilizing the complete engine API.",
        },
        mpc: {
          description: "A turn-based stealth puzzle game built around indirect control.",
          tags: ["Puzzle", "Step by Step", "NPC control"],
          role: "Creative Designer",
          overview:
            "A deterministic turn-based stealth puzzle game focused on planning and execution. While players have direct WASD control over the protagonist, evasion alone is insufficient. To survive, players must utilize an indirect control system—equipping enemy NPCs with modular 'masks' to alter their behavioral logic and create safe paths.",
          challenges:
            "The core design challenge was shifting the player's mindset from traditional evasion to proactive systemic manipulation. We needed to intuitively teach players that standard movement guarantees failure without the strategic application of different masks to alter NPC logic, all while minimizing text tutorials.",
          solution:
            "Designed a progressive learning curve with meticulously paced introductory levels. By intentionally crafting 'impossible-to-pass' bottlenecks that force the use of specific masks, players naturally observed the cause-and-effect of altered NPC behaviors, organically mastering the synergy between protagonist movement and environmental manipulation.",
        },
        phobos: {
          description: "Best theme - Spooky GameJam 2025",
          tags: ["Space", "Survival", "Story-Driven"],
          role: "Game Designer",
          overview:
            "A card-based interactive narrative game blending space survival with psychological horror. Players explore unknown planetary locations to scavenge resources needed to repair their ship, constantly balancing survival against their rapidly declining Sanity.",
          challenges:
            "Designing a controlled RNG system that feels threatening but fair. The main challenge lay in tuning a complex 'probability tree'—balancing resource gains, Sanity drains, and recovery cards—while simultaneously writing diverse and compelling horror events to make each card draw narratively impactful.",
          solution:
            "Spent extensive time iterating on the weighted probability math to perfect the risk-reward tension (risking Sanity for vital ship repairs). Authored a rich database of atmospheric event texts, seamlessly weaving the mechanical dread of drawing high-danger cards into an immersive psychological horror experience.",
        },
        "case-study": {
          description:
            "Game Design Teardown: Ludonarrative Harmony in 'It Takes Two'",
          tags: ["It Takes Two", "Co-op", "Mechanics"],
          role: "Game Research",
          overview:
            "A comprehensive design analysis and academic research project exploring 'Ludonarrative Harmony' in the critically acclaimed game It Takes Two. This study investigates how dynamic mechanics and cooperative systems are meticulously designed to merge with the narrative, ultimately fostering deep emotional engagement between players.",
          challenges:
            "The analytical challenge was to systematically deconstruct the 'invisible bridge' between game mechanics and player psychology. It required investigating how abstract emotional metaphors (such as a failing relationship) are successfully translated into intuitive, engaging gameplay loops without causing cognitive overload or mechanical frustration.",
          solution:
            "Employed a mixed-method approach combining Ethnographic Observation with structural Close Reading. Mapped distinct game mechanics to specific narrative arcs (e.g., using magnets to symbolize lost attraction) and categorized the cooperative design into three functional frameworks. Ultimately validated how an ultra-forgiving trial-and-error environment empowers players to interact directly with the story rather than struggling with the controls.",
        },
      } satisfies Record<ProjectSlug, ProjectCopy>,
    },
    about: {
      title: "About",
      paragraph1:
        "I’m pursuing an MSc in Game Design & Technology at the University of Gothenburg. Before that, I worked as a Bridge System Engineer at Samsung SDS, coordinating software development between Korean headquarters and teams in China. I managed requirements, tracked development progress, coordinated releases, managed risks, and supported live production systems.",
      paragraph2:
        "My love of cooperative games began with playing couch co-op with my sister. I’m still drawn to games that bring people together, and I enjoy that same spirit of teamwork when building and playtesting prototypes at game jams.",
      paragraph3:
        "I enjoy coming up with ideas and being a sounding board for teammates. I like listening carefully, offering constructive feedback, and brainstorming together until an idea takes shape and we can try it out.",
      skills: {
        development: {
          title: "Game Development",
          description:
            "Unity, Unreal Engine, and custom engine development in C++",
        },
        design: {
          title: "Game Design",
          description:
            "Game mechanics, level design, narrative systems, and playtesting",
        },
        coordination: {
          title: "Technical Coordination",
          description:
            "Requirements, development progress, releases, and risk management",
        },
        creativity: {
          title: "Collaborative Creativity",
          description:
            "Active listening, constructive feedback, and team brainstorming",
        },
      },
      stats: {
        years: "Years",
        games: "Games",
        players: "Players",
        awards: "Awards",
      },
    },
    experience: {
      title: "Professional Experience",
      samsung: {
        company: "Samsung SDS",
        role: "Bridge System Engineer",
        period: "March 2024 – September 2024",
        location: "Xi’an, China",
        summary:
          "I served as the technical liaison between Korean headquarters and software development teams in China, helping both sides clarify requirements and coordinate work on a global after-sales system.",
        responsibilities: [
          "Managed requirements, translated technical documents, and facilitated engineering discussions between Korean headquarters and Chinese development teams.",
          "Tracked development progress, coordinated software releases, and managed delivery risks.",
          "Supported live production operations for the global after-sales system and worked with developers to troubleshoot issues.",
        ],
      },
    },
    footer: {
      copyright: "© 2026 Yanmei Cui",
    },
    resume: {
      backToPortfolio: "Back to Portfolio",
      downloadPDF: "Download PDF",
      subtitle: "Game Design and Technology",
      location: "Gothenburg, Sweden",
      summary:
        "Game Design & Technology MSc candidate with a background in computer science and technical coordination at Samsung SDS. Experience spans gameplay prototyping, game engine development, and research on cooperative play, alongside requirements management, release coordination, and live software operations across international teams.",
      education: "Education",
      competencies: "Competencies",
      languagesSkill: "Languages",
      enginesTools: "Technical Skills",
      designWorkflows: "Design & Workflows",
      productionSkills: "Technical Production",
      awards: "Awards",
      selectedProjects: "Selected Projects",
      experience: "Experience",
      educationContent: [
        {
          degree: "MSc in Game Design & Technology",
          school: "University of Gothenburg",
          location: "Gothenburg, Sweden",
          period: "2025 – present",
          note: "Expected graduation June 2027",
        },
        {
          degree: "BSc in Computer Science",
          school: "Xidian University",
          location: "Xi'an, China",
          period: "2019 – 2023",
        },
        {
          degree: "Computer Science Exchange Semester",
          school: "Hanyang University",
          period: "March – June 2022",
          note: "Courses taught in Korean and English",
        },
      ],
      skillsContent: {
        languages: "Korean and Mandarin (native)\nEnglish (fluent, IELTS 7.0)",
        engines: "C, C++, C# · Unity, Unreal Engine 5 (Blueprints) · OpenGL · Git, Jira, Trello",
        design:
          "Mechanics prototyping, level and tabletop design, playtesting, design documentation, Agile/Scrum",
        production:
          "Requirements management, progress tracking, release coordination, risk management, live system operations, cross-team communication",
      },
    },
  },
  zh: {
    nav: {
      portfolio: "作品集",
      work: "作品",
      about: "关于",
      experience: "经历",
      resume: "简历",
      home: "首页",
    },
    hero: {
      greeting: "崔妍美",
      tagline: "游戏设计、技术与协作",
      shortcuts: [
        { before: "按", key: "E", after: "开玩，" },
        { before: "或按", key: "R", after: "查看简历 ;P" },
      ],
      background: [
        "连接创意、技术开发与团队。",
        "中文 · 韩语 · 英语",
      ],
      viewWork: "查看作品",
      resume: "查看简历",
    },
    work: {
      title: "个人项目",
      detailsComingSoon: "项目详情待补充",
      games: {
        "bunny-adventure-2": {
          description: "一款 3D 冒险解谜游戏。好不容易逃出地洞，小兔子却闯进了一片怪异生物出没的森林。",
          tags: ["3D 冒险", "环境解谜"],
          overview: [
            "一只兔子怎么搬得动巨石？只要拖走一根树枝。开场关卡里，你用牙齿咬住树枝往后一拉，巨石就会滚进坑里，让出一条通往洞外的路。",
            "在地洞里，我们用固定镜头把树枝和巨石放在同一个画面里，让玩家有机会发现两者的联系。出了洞，镜头跟着兔子钻进草丛。你得观察那些生物的动向，判断什么时候能悄悄溜过去，什么时候该拔腿就跑。",
            "《Bunny Adventure 2》是我们用 Unity HDRP 合作开发的游戏，目前仍在制作中。",
            "《Bunny Adventure 1》在哪？没有第一部。这个「2」就是名字的一部分。",
          ].join("\n\n"),
        },
        "no-comment": {
          description: "重叠图案，揭开秘密：一款关于被涂黑真相的解谜游戏。",
          tags: ["解谜", "GGJ", "重叠消除"],
          role: "玩法设计",
          overview:
            "Global GameJam作品。一款反讽与解谜相结合的游戏，玩家需要根据提示通过重叠消除黑块，保留相应信息。",
          challenges:
            "尽量不通过文字，而是通过游戏引导玩家掌握重叠消除的机制。",
          solution:
            "在初始界面通过消除生成START按钮来开启游戏，并让玩家意识到游戏机制",
        },
        "realm-of-seasons": {
          description: "区域控制卡牌回合制桌游",
          tags: ["区域控制", "卡牌", "回合制"],
          role: "游戏设计",
          overview:
            "一款区域控制卡牌回合制多人桌游，具有独特的季节魔法卡牌系统，扮演不同季节的玩家目标是尽可能用token占领最多的领域，并通过卡牌影响自己或其他季节的区域或手牌。",
          challenges:
            "平衡四个不同的季节卡牌效果，并且卡牌效果符合季节特性，同时确保每个季节的玩家的参与度。",
          solution:
            "进行10+次测试，实现了相互制衡的卡牌能力，使玩家能够策略性地应对对手，从而创造了一个自我平衡的游戏系统。",
        },
        avengine: {
          description: "使用 C++、Vulkan 和 SDL3 构建的自定义 3D 游戏引擎。",
          tags: ["游戏引擎", "C++", "Vulkan"],
          role: "开发",
          overview:
            "一款基于 C++、Vulkan 和 SDL3 从零开发的自定义跨平台 3D 游戏引擎。作为核心引擎程序员，参与了整体模块化架构的设计，主导开发了输入与相机子系统，并最终通过构建可玩的 3D 游戏Demo验证了引擎的端到端能力。\n\nhttps://github.com/Game-Engine-Team/Engine",
          challenges:
            "核心难点在于为实现跨平台移植性而进行的架构解耦。输入系统需要建立严格的抽象层，将顶层逻辑与底层 SDL3 硬件调用彻底分离，并避免硬编码；相机系统则需完美融入自定义的 Entity-Node 场景图架构，严格剥离数学计算与 Vulkan 渲染管线，并设计高扩展性的基类结构。",
          solution:
            "构建了严谨的输入抽象层，将底层 SDL3 事件转化为独立于操作系统的引擎级信号，并实现了基于 JSON 的数据驱动管线，支持动态配置键位绑定。对于相机，设计了具备良好面向对象特性的可扩展基类，将其作为独立的 Node 组件接入场景图，严格分离逻辑更新与渲染阶段。与团队紧密协作，成功调用完整引擎 API 打造出运行稳定的 3D 游戏 Demo。",
        },
        mpc: {
          description: "以间接控制为核心的回合制潜行解谜游戏。",
          tags: ["解谜", "步进推进", "NPC控制"],
          role: "设计",
          overview:
            "一款聚焦于预先计划与执行的确定性回合制潜行解谜游戏。虽然玩家可以直接控制主角（WASD）移动，但仅靠基础走位无法通关。为了生存，玩家必须利用间接控制系统——为敌方 NPC 戴上不同的模块化“面具”以改变其行为逻辑，从而为主角开辟安全路线。",
          challenges:
            "核心设计挑战在于如何扭转玩家的思维定势，使其从“传统的走位躲避”转向“主动的系统操纵”。我们需要在极少文字教程的限制下，直觉性地让玩家意识到：如果不策略性地使用面具来改变 NPC 逻辑，单纯的移动必死无疑。",
          solution:
            "设计了平滑的渐进式难度曲线与严密的引导关卡。通过刻意构造仅靠移动“绝对无法通过”的瓶颈路段，强制玩家尝试特定的面具。这让玩家自然地观察到 NPC 行为改变的因果关系，从而有机地掌握“主角走位”与“机制操纵”之间的协同作用。",
        },
        phobos: {
          description: "宇宙恐怖主题GameJam——最佳主题",
          tags: ["太空", "生存", "故事驱动"],
          role: "设计",
          overview:
            "一款融合太空生存与心理恐怖的卡牌交互叙事游戏。玩家通过卡牌探索未知的星球地点，收集修复飞船逃离所需的资源，同时在生存与理智（Sanity）的流失之间艰难权衡。",
          challenges:
            "设计一套充满压迫感却不失公平的“受控随机系统”。核心难点在于平衡复杂的卡牌“概率树”——精准调控资源获取、理智掉落与恢复的数值；同时还要撰写大量多样且引人入胜的恐怖事件文本，确保每一次抽卡都能带来深刻的叙事冲击。",
          solution:
            "花费大量时间反复迭代加权概率的数值公式，将“高风险高回报”（冒着掉 San 值的风险去换取修船资源）的紧张感打磨至完美。同时编写了海量恐怖事件文本，将抽取高危卡牌的机制压迫感与沉浸式的心理恐怖体验无缝编织在一起。",
        },
        "case-study": {
          description:
            "游戏设计拆解：《双人成行》中的玩法叙事结合法",
          tags: ["双人成行", "合作", "机制"],
          role: "游戏研究",
          overview:
            "一份对于备受赞誉的作品《双人成行》全面深度的游戏设计拆解与学术研究，探讨其中的“玩法叙事和谐（Ludonarrative Harmony）”。本研究深入剖析了游戏中的动态机制与合作系统是如何被精心设计并与叙事无缝融合，最终在玩家之间培养出深度的情感共鸣。",
          challenges:
            "研究的分析难点在于系统性地解构游戏机制与玩家心理学之间的“无形桥梁”。需要探究抽象的情感隐喻（如一段破裂的婚姻关系）是如何被成功转化为直觉性且极具吸引力的玩法循环，并且在这一过程中避免给玩家带来认知超载或操作上的挫败感。",
          solution:
            "采用了将民族志玩家观察（Ethnographic Observation）与结构化文本细读（Close Reading）相结合的混合研究方法。将具体的游戏机制与叙事弧线进行了深度映射（例如用磁铁隐喻失去的吸引力），并将合作关卡设计总结为三大功能框架。最终论证了“极高容错的试错环境”是如何赋能玩家，使其能够直接与叙事本身进行交互，而非在操作中挣扎。",
        },
      } satisfies Record<ProjectSlug, ProjectCopy>,
    },
    about: {
      title: "关于我",
      paragraph1:
        "我目前在哥德堡大学攻读游戏设计与技术硕士。此前，我在三星 SDS 担任桥梁系统工程师，协调韩国总部与中国团队的软件开发工作，负责需求管理、开发进度跟踪、版本发布协调和风险管理，并支持生产环境中的系统运维。",
      paragraph2:
        "小时候和姐姐一起玩本地合作游戏，让我喜欢上了能把人聚在一起的游戏。现在参加 Game Jam 时，我也享受这种一起创作的乐趣，尤其是和队友一起快速制作原型、试玩和迭代。",
      paragraph3:
        "我喜欢提出自己的点子，也乐于陪队友一起推敲他们的想法。我会认真倾听、给出建设性反馈，并和大家一起头脑风暴，帮助点子逐步成形，变成可以动手尝试的方案。",
      skills: {
        development: {
          title: "游戏开发",
          description:
            "Unity、Unreal Engine，以及使用 C++ 开发自定义游戏引擎",
        },
        design: {
          title: "游戏设计",
          description: "游戏机制、关卡设计、叙事系统与试玩",
        },
        coordination: {
          title: "技术协调",
          description: "需求管理、开发进度跟踪、版本发布协调与风险管理",
        },
        creativity: {
          title: "创意协作",
          description: "主动倾听、建设性反馈与团队头脑风暴",
        },
      },
      stats: {
        years: "年经验",
        games: "游戏",
        players: "名玩家",
        awards: "项奖项",
      },
    },
    experience: {
      title: "专业经历",
      samsung: {
        company: "三星 SDS",
        role: "桥梁系统工程师",
        period: "2024年3月 – 2024年9月",
        location: "中国西安",
        summary:
          "担任韩国总部与中国软件开发团队之间的技术联络人，协助双方明确需求，并协调全球售后系统的开发工作。",
        responsibilities: [
          "管理需求、翻译技术文档，并协调韩国总部与中国开发团队的工程沟通。",
          "跟踪开发进度、协调软件版本发布，并管理交付风险。",
          "支持全球售后系统的生产运维，与开发人员合作排查线上问题。",
        ],
      },
    },
    footer: {
      copyright: "© 2026 崔妍美",
    },
    resume: {
      backToPortfolio: "返回作品集",
      downloadPDF: "下载PDF",
      subtitle: "游戏设计与技术",
      location: "瑞典 哥德堡",
      summary:
        "游戏设计与技术硕士在读，拥有计算机科学背景和三星 SDS 的技术协调经验。项目经历涵盖玩法原型、游戏引擎开发与合作玩法研究。曾与跨国团队合作，负责需求管理、版本发布协调及生产环境运维支持。",
      education: "教育背景",
      competencies: "专业能力",
      languagesSkill: "语言能力",
      enginesTools: "技术能力",
      designWorkflows: "设计与工作流",
      productionSkills: "技术协调与交付",
      awards: "获奖情况",
      selectedProjects: "个人项目",
      experience: "工作经历",
      educationContent: [
        {
          degree: "游戏设计与技术 硕士",
          school: "哥德堡大学",
          location: "瑞典 哥德堡",
          period: "2025年至今",
          note: "预计2027年6月毕业",
        },
        {
          degree: "计算机科学与技术 学士",
          school: "西安电子科技大学",
          location: "中国 西安",
          period: "2019年 – 2023年",
        },
        {
          degree: "计算机科学交换学习",
          school: "汉阳大学",
          period: "2022年3月 – 6月",
          note: "修读韩语授课和英语授课的课程",
        },
      ],
      skillsContent: {
        languages: "韩语和普通话（母语）\n英语（流利，IELTS 7.0）",
        engines: "C、C++、C# · Unity、Unreal Engine 5（蓝图）· OpenGL · Git、Jira、Trello",
        design:
          "机制原型、关卡与桌游设计、试玩、设计文档、敏捷开发 / Scrum",
        production:
          "需求管理、进度跟踪、版本发布协调、风险管理、生产环境运维、跨团队沟通",
      },
    },
  },
};
