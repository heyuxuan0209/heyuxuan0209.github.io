// 开源 Skills —— 和「作品集」分开，因为它们是装上就能用的小件，不是产品。
//
// 分两层展示（见 Skills.astro）：
//   有 media 的 → 上层大卡，右侧/顶部放演示
//   没 media 的 → 下层紧凑索引行，只有名字 + 一句话 + star
// 别给没素材的 skill 硬造一个空视频框，那比不放还难看。
//
// slug 要和 links.repo 对得上，star 数由 scripts/fetch-github.mjs 按 slug 回填。
// deep-clean 住在 open-skills 仓库里，所以 slug 用 open-skills（star 跟着仓库走），
// 但链接直接落到它自己的目录，别让人进仓库根自己找。
export const skills = [
  {
    slug: 'read-anything',
    name: 'read-anything',
    zh: '任意链接 → 中文解读',
    description:
      '网页 / 播客 / 视频 / X 链接丢进来，拿到摘要、要点、金句中英对照，再就着它继续追问。自包含，任何能跑 shell 的 agent 都能用。',
    repo: 'https://github.com/heyuxuan0209/read-anything',
    media: { video: '/media/read-anything.mp4', poster: '/media/read-anything-poster.jpg' },
  },
  {
    slug: 'watch-anything',
    name: 'watch-anything',
    zh: '让 AI 替你看视频',
    description:
      'read-anything 的姊妹：X / YouTube / B站 链接 → 自动下载音轨、转写、出中文卡片，全程本地跑，产物是 markdown。',
    repo: 'https://github.com/heyuxuan0209/watch-anything',
    media: { video: '/media/watch-anything.mp4', poster: '/media/watch-anything-poster.jpg' },
  },
  {
    slug: 'open-skills',
    name: 'deep-clean',
    zh: '定期大扫除',
    description:
      'AI 最会把文件夹摆整齐、最容易跳过核对内容 —— 所以分诊可以看名字，归档必须验内容，删除只出候选清单。',
    repo: 'https://github.com/heyuxuan0209/open-skills/tree/main/deep-clean',
    starRepo: 'https://github.com/heyuxuan0209/open-skills',
  },
  {
    slug: 'mindforge',
    name: 'mindforge',
    zh: '多 AI 协作终端',
    description:
      '一个终端里让多个 AI 一起干活：自动传上下文、记录分歧与决策过程，不用每换一个模型就重讲一遍背景。',
    repo: 'https://github.com/heyuxuan0209/mindforge',
  },
  {
    slug: 'codex-feishu-bridge',
    name: 'codex-feishu-bridge',
    zh: 'Codex → 飞书机器人',
    description:
      '把 Codex CLI 桥接成飞书 / Lark 机器人，launchd 常驻开机自启，空闲态零 token 消耗 —— 手机上的飞书就是 agent 入口。',
    repo: 'https://github.com/heyuxuan0209/codex-feishu-bridge',
  },
];
