// 作品集。新增作品 = 往这个数组里加一项。
// featured: true 的作品会用旗舰版式（标题更大、背景带金色渐变）。
// links: { demo, repo, extra } —— demo 有值时卡片会显示「打开 Demo」按钮。
// media: { video, poster, label, cta } —— 卡片右侧的演示位。
//   video 进视野才加载并自动播放（静音循环），滚走自动暂停，见 Projects.astro。
//   没有 media 的条目会退化成「待录制」占位框，提醒自己去补素材。
//   tall: true 用素材原始比例（教程视频是 3024×2194，用统一 16:10 会裁掉底部字幕）。
export const projects = [
  {
    slug: 'knowledge-workbench',
    featured: true,
    name: 'Knowledge Workbench',
    zh: '知识工作台',
    kicker: '旗舰项目',
    tagline: 'AI 吃掉杂活、判断留给人 —— 一个人把「信息 → 认知 → 内容」做成飞轮',
    description:
      '收藏了几百篇，真到动笔一篇都想不起来。这个工作台把「你读到的」和「你自己攒下的」（灵感、项目踩坑，来自飞书多维表格 / 文档 / 群聊 / 会议纪要）放在一起碰撞，长出别人写不出、只有你能写的内容 —— 再让它真的写出来、发出去、复盘反哺下一篇。',
    highlights: [
      '采集 / 翻译 / 摘要 / 聚类 / 排版 / 平台适配全部交给 AI',
      '飞书全家桶打通：多维表格、文档、知识库、群聊双向同步',
      'read-anything · watch-anything 是从这里长出来的两个开源件',
    ],
    tags: ['Claude Code', 'Agent 工作流', '飞书', '内容飞轮'],
    links: { repo: 'https://github.com/heyuxuan0209/knowledge-workbench' },
    media: {
      video: '/media/knowledge-workbench.mp4',
      poster: '/media/knowledge-workbench-poster.jpg',
      label: '飞轮三步',
      tall: true,
    },
    status: 'build in public',
  },
  {
    slug: 'mall-operation-system',
    name: 'Mall Operation Agent',
    zh: '商场经营 Agent',
    tagline: '把资深商场专家的经营判断，变成可复用、可追踪、可沉淀的 Agent 工作流',
    description:
      '商场不缺数据，缺的是可复制的经营研判能力。销售、客流、合同、活动、评分、巡店记录分散在各处，不同岗位只看得到局部 —— 这套系统把它们收成一条研判链路，输出可执行的改善动作。',
    highlights: ['商场工作台 / 商户改善工作台双端', 'Next.js 16 · React 19 · TypeScript'],
    tags: ['Next.js', 'Agent 工作流', '零售运营'],
    links: {
      demo: 'https://mall-operation-system.vercel.app',
      repo: 'https://github.com/heyuxuan0209/mall-operation-system',
    },
    demoLabel: '打开 Demo',
    media: {
      video: '/media/mall.mp4',
      poster: '/media/mall-poster.jpg',
      label: '真实录屏',
      cta: '自己点点看',
    },
  },
  {
    slug: 'lawyer-ai',
    name: 'Lawyer-AI',
    zh: '法律 AI 产品组合',
    tagline: '把混乱的咨询记录，整理成律师可改、可确认、可交付的工作底稿',
    description:
      '面向律师客户咨询场景的 AI 产品探索。当前主线是劳动争议付费咨询助手 MVP —— 边说边转写，右侧同步长出案情要点、追问建议和方案草稿。另有法律文书脱敏网关、工作流底座等模块在推进。',
    highlights: ['咨询助手 MVP 已上线体验', '文书脱敏 / 工作流底座 / 共享法律语义层'],
    tags: ['法律 AI', '产品探索', 'MVP'],
    links: {
      demo: 'https://prototype-pi-weld.vercel.app',
      repo: 'https://github.com/heyuxuan0209/Lawyer-AI',
    },
    demoLabel: '打开 Demo',
    media: {
      video: '/media/lawyer-ai.mp4',
      poster: '/media/lawyer-ai-poster.jpg',
      label: '真实录屏',
      cta: '自己点点看',
    },
  },
  {
    slug: 'y-line',
    name: '人字纪 · The Y-Line',
    zh: '百年京张 AI 创新带 · 正式参赛方案',
    tagline: '全球首次把 43.6 km² 真实城市设计开放给 AI Agent —— 我和 Claude Code 一起投的标',
    description:
      '1909 年詹天佑在青龙桥画下「人」字形铁路，而「人」字分叉与 git branch 是同一个图形。方案用 city-as-repo 把城市治理写成仓库：城市 issue → 全球 PR → 人类评审 → 每年九月 Merge Day 鸣钟合并。',
    highlights: [
      '9 层 GeoJSON + 复算指标 + 1.6 万字报告 + A3/A0 图纸，自检四关全 PASS',
      '已作为 PR #280 正式提交到 open-city-ai/haidian',
    ],
    tags: ['城市设计', 'Claude Code', 'GeoJSON', '开源征集'],
    links: {
      demo: 'https://heyuxuan0209.github.io/y-line/',
      repo: 'https://github.com/heyuxuan0209/y-line',
      extra: { label: '正式 PR', href: 'https://github.com/open-city-ai/haidian/pull/280' },
    },
    demoLabel: '在线漫游',
    media: {
      video: '/media/y-line.mp4',
      poster: '/media/y-line-poster.jpg',
      label: '方案漫游',
      cta: '自己走一遍',
    },
  },
];
