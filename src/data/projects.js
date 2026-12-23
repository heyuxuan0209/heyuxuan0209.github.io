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
];
