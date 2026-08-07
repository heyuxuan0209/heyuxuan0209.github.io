// 作品集。新增作品 = 往这个数组里加一项。
// featured: true 的作品会占满整行（旗舰位）。
// links: { demo, repo } —— demo 有值时卡片会显示「在线 Demo」按钮。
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
    status: 'build in public',
  },
  {
    slug: 'read-anything',
    name: 'read-anything',
    zh: '任意链接 → 中文解读',
    tagline: '网页 / 播客 / 视频 / X 链接 → 中文结构化解读 → NotebookLM 式对话',
    description:
      '自包含 skill，任何能跑 shell 的 AI agent 都能用。丢一个链接进来，拿到摘要、要点、金句中英对照，再就着它继续追问。',
    highlights: ['自包含，不依赖特定平台，agent 无关', '摘要 / 要点 / 金句中英对照一次给全'],
    tags: ['Agent Skill', '开源', '信息处理'],
    links: { repo: 'https://github.com/heyuxuan0209/read-anything' },
  },
  {
    slug: 'watch-anything',
    name: 'watch-anything',
    zh: '让 AI 替你看视频',
    tagline: 'X / YouTube / B站 视频链接 → 一眼看完的中文卡片',
    description:
      'read-anything 的姊妹：read 管读文字，watch 管看视频。自动下载音轨、转写、出中文卡片（全文 / 摘要 / 要点 / 金句中英对照），再存进灵感库。',
    highlights: ['抓取 + 转写 + 中文卡片，全程本地跑', '产物是 markdown，随手存进自己的灵感库'],
    tags: ['Agent Skill', '开源', '视频理解'],
    links: { repo: 'https://github.com/heyuxuan0209/watch-anything' },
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
    demoLabel: '在线 Demo',
  },
  {
    slug: 'lawyer-ai',
    name: 'Lawyer-AI',
    zh: '法律 AI 产品组合',
    tagline: '把混乱的咨询记录，整理成律师可改、可确认、可交付的工作底稿',
    description:
      '面向律师客户咨询场景的 AI 产品探索。当前主线是劳动争议付费咨询助手 MVP，另有法律文书脱敏网关、工作流底座等模块在推进。',
    highlights: ['咨询助手 MVP 已上线体验', '文书脱敏 / 工作流底座 / 共享法律语义层'],
    tags: ['法律 AI', '产品探索', 'MVP'],
    links: {
      demo: 'https://prototype-pi-weld.vercel.app',
      repo: 'https://github.com/heyuxuan0209/Lawyer-AI',
    },
    demoLabel: '在线 Demo',
  },
  {
    slug: 'kol-match',
    name: 'KOL-match',
    zh: '达人投放决策系统',
    tagline: '电商达人投放：从「找人」变成「分组 + 排期 + 先谈名单」',
    description:
      '围绕抖音主声量、小红书高客单种草、视频号高性价比测试三条线，输出一套可执行的达人分组、适合渠道、建议合作方式和首轮先谈名单。Web 端与命令行端双形态。',
    highlights: ['Web + CLI 双入口', '已跑通冲牙器新品投放真实场景'],
    tags: ['电商', '投放决策', 'Python'],
    links: { repo: 'https://github.com/heyuxuan0209/KOL-match' },
  },
  {
    slug: 'open-skills',
    name: 'open-skills',
    zh: '实战踩坑攒出来的 Skills',
    tagline: '在真实项目里用出来、清洗后开源的 Claude Code / Agent Skills',
    description:
      '每个 skill 都不是「设计」出来的，是被坑出来的。deep-clean（定期大扫除）核心是一条实战教训：AI 最会把文件夹摆整齐，最容易跳过核对内容 —— 所以分诊可以看名字，归档必须验内容。',
    highlights: ['deep-clean：验证式归档，删除只出候选清单', 'README 只讲怎么用，坑的故事在文章里'],
    tags: ['Claude Code', '开源', 'Skill'],
    links: { repo: 'https://github.com/heyuxuan0209/open-skills' },
  },
  {
    slug: 'codex-feishu-bridge',
    name: 'codex-feishu-bridge',
    zh: 'Codex → 飞书机器人',
    tagline: '把 Codex CLI 桥接成飞书 / Lark 机器人，空闲不烧 token',
    description:
      '本地 patch lark-channel-bridge + 扫码建机器人 + macOS launchd 后台常驻。让手机上的飞书变成随时能用的 agent 入口。',
    highlights: ['launchd 常驻，开机自启', '空闲态零 token 消耗'],
    tags: ['飞书', 'Codex CLI', '自动化'],
    links: { repo: 'https://github.com/heyuxuan0209/codex-feishu-bridge' },
  },
  {
    slug: 'mindforge',
    name: 'mindforge',
    zh: '多 AI 协作终端',
    tagline: 'Terminal-based multi-AI collaboration，自动管理上下文与决策',
    description:
      '一个终端里让多个 AI 一起干活的工具：自动传递上下文、记录分歧与决策过程，避免每换一个模型就要重讲一遍背景。',
    highlights: ['自动 context 传递', '决策记录可回溯'],
    tags: ['多 Agent', 'CLI', '开源'],
    links: { repo: 'https://github.com/heyuxuan0209/mindforge' },
  },
];
