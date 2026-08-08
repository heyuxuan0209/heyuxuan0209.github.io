# 给接手这个仓库的 agent

杰西卡的个人站（Astro 静态站 → GitHub Pages）。日常改动看 `README.md` 就够，
这份文件只记**踩过的坑**和**不看会做错的约定** —— 这些在代码里看不出来。

## 最常见的两件事

**加一个作品** → 改 `src/data/projects.js`，往数组里加一项。不用改组件，
卡片数量、Hero 里的「公开项目 / 在线 Demo」计数、star 徽章都会自动跟上。
**加一个 skill** 同理，改 `src/data/skills.js`。两个文件的 `slug` 都会被
`scripts/fetch-github.mjs` 拿去回填 star，改 slug 记得对得上仓库名。

**绑自有域名** → `public/CNAME` 写域名 + `astro.config.mjs` 的 `site` 改成新域名，
再去 GitHub `Settings → Pages → Custom domain` 填一遍并勾 Enforce HTTPS。
DNS 记录见 README。**别忘了 `site` 那行**，漏了会导致 og:image / canonical 指向旧域名。

## 坑（都是真踩过的）

**1. `gh secret set --body -` 会把值写成字面量 `-`**
用文件重定向：`gh secret set NAME --repo OWNER/REPO < file`。
症状是本地跑得通、CI 报飞书 `10003 invalid param`，很难查。
`scripts/fetch-feishu.mjs` 里那个「哪一步失败 + 各配置项字符长度」的报错就是为此加的，别删。

**2. 推 `.github/workflows/` 需要 token 有 `workflow` scope**
被拒了就让用户跑 `gh auth refresh -h github.com -s workflow`（交互式，要浏览器授权，
你自己跑不了，得让用户操作）。

**3. Pages 必须是 Actions 模式，不是分支模式**
`gh api repos/OWNER/REPO/pages` 看 `build_type`，应该是 `workflow` 不是 `legacy`。
是 legacy 的话：`gh api -X PUT repos/OWNER/REPO/pages -f build_type=workflow`。

**4. headless Chrome 截图的最小视口宽度是 500px**
想验证 390px 的手机布局，`--window-size=390` 只会给你一张裁剪图，不是真实布局。
办法：写个 `<iframe width="390">` 的本地 html，在 500px 视口里截它。

**5. 公众号头图是 2.35:1**
`.post-cover` 的 aspect-ratio 别改成 16:9，会把标题两头裁掉。

**6. `html { scroll-behavior: smooth }` 会让「后退恢复滚动位置」失效**
症状是点完外链再回来，页面弹回最顶上。所以全局 smooth 已经去掉，
锚点平滑改由 `Base.astro` 里的 click 委托做。**别为了图省事把它加回 CSS。**
另外站外链接一律 `target="_blank" rel="noopener"` —— 压根不离开本页最省事。

**7. 演示视频缩分辨率会糊，一定要保持原生尺寸**
第一版把所有 gif 都缩到 960 宽 + crf 30，界面文字全糊了。
正确做法见 README「演示视频怎么做」：不缩放、crf 20、preset veryslow。
另外 **别用 gif** —— 同一段画面 mp4 能小 5–25 倍（y-line：11 MB → 406 KB）。

**8. 「全部 Skills」不要指向 open-skills 仓库**
read-anything / watch-anything / mindforge / codex-feishu-bridge 都是各自独立的仓库，
open-skills 只是其中一个（里面装着 deep-clean）。「看全部」要指
`github.com/heyuxuan0209?tab=repositories`。deep-clean 的链接也要直接落到
`open-skills/tree/main/deep-clean`，别丢到仓库根让人自己找。
`skills.js` 里的 `starRepo` 就是为此存在的：链接指子目录，取 star 得回仓库根。

## 不看会做错的约定

**文章的真源是飞书表，不是 `articles.json`。**
`articles.json` 由 `scripts/fetch-feishu.mjs` 覆写，手动往里加条目会在下次同步时被重排。
要固定某篇的标题/日期，写 `title` / `date`（硬覆盖）；
`titleHint` / `dateHint` 是飞书带来的兜底值，会被公众号页面上的真实值覆盖。

**首页只放精选文章，全部在 `/writing` 归档页。**
精选名单在 `src/data/featured-articles.js` 的 `pin`（写 URL，保持顺序），
不足 6 篇用最新的自动补齐。**别把名单塞回 `articles.json`** —— 那个文件会被飞书同步覆写。

**这几个生成物必须提交进 git**，别加进 `.gitignore`：
`src/data/articles.generated.json`、`src/data/github.generated.json`、`public/covers/`。
它们是 CI 抓取失败时的兜底，删了会导致某次网络抖动就让页面内容塌掉。

**同步脚本永远不能让构建失败。**
三个 `scripts/fetch-*.mjs` 都用 try/catch 兜住并退回缓存 —— 保持这个性质。

**飞书凭证不在仓库里。**
本地看 `.env.local`（已 gitignore，`.env.example` 是模板），CI 走 Actions Secrets。
用的是只读专用应用（只有读知识空间 + 读多维表格），不是 knowledge-workbench 那把全权限主应用 ——
别为了省事换回去。

## 演示视频的源素材在哪（不在本仓库）

`public/media/*.mp4` 是压好的成品。要重做得回源头找，**这些路径在本仓库里看不出来**：

| 卡片 | 源素材 |
| --- | --- |
| knowledge-workbench | `~/Documents/项目/writing/events/飞书DemoDay/2026-08-06-第6期/教程视频/成片/单段/demoA·B·C-完整版-v1.mp4`（三段各截 8s 拼成飞轮三步） |
| read-anything | 仓库自带 `assets/demo.gif`（GitHub 上取） |
| watch-anything | 仓库自带 `assets/demo.gif`，本地在 `~/Documents/项目/watch-anything/assets/` |
| y-line | 仓库自带 `assets/y-line-walkthrough.gif` |
| mall / lawyer-ai | 没有现成素材，是用 playwright 跑真交互录的（点「进入商场工作台」/「开始咨询」再录屏） |

同目录的 `教程视频/宣发素材/` 里还有 `两个skill介绍.gif`、`踩坑短视频-成片.mp4` 等，
以后要给别的卡片补演示可以先去那儿翻。

## 相关仓库

`heyuxuan0209/heyuxuan0209` 是 GitHub 个人主页的 profile README。
它每天 6:30 从**本仓库**的 `src/data/articles.generated.json` 拉最新 5 篇文章，
所以改这个文件的结构时，记得那边的 `.github/scripts/update_readme.py` 也要跟着改。

### ⚠️ 已知未解决：那个 README 不在个人主页上显示

2026-08-07 查证：github.com/heyuxuan0209 的 HTML 里没有 `profile-readme` 区块，
但**所有配置都是对的** —— 仓库名与 login 字节级一致、public、非 fork、
默认分支 `main`、`README.md` 在根目录 5.7KB、仓库页面本身渲染正常。
对照 zarazhangrui 同样配置就有这个区块。判断是 GitHub 侧没建立特殊仓库关联。

**别再重复试这些**（都试过，无效）：
- 往仓库推新提交
- 带缓存绕过参数重新抓页面
- 把仓库改名再改回来

**没试的**：改可见性 public → private → public。用户否决了 ——
GitHub 弹窗明确说会移除失去访问权用户的 star，为这个牺牲 star 不划算。

**下一步该做的是提 GitHub 工单**（https://support.github.com/），让他们后台重建索引。
在那之前，README 内容照常自动更新，只是访客得点进仓库才看得到；
用户 bio 里已经挂了个人站链接，那才是主要落点。
