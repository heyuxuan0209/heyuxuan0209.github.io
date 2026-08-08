// Hero 里的数字名片 —— 除了「周更」以外全部自动算出来，不用手改。
//   公开项目   = projects.js + skills.js 的条目数（作品和 skill 都是公开在做的东西）
//   GitHub Star = build 时从 GitHub API 拉的实时总和（scripts/fetch-github.mjs）
//   在线 Demo   = projects.js 里带 links.demo 的条目数
import { projects } from './projects.js';
import { skills } from './skills.js';
import { cadence } from './site.js';
import github from './github.generated.json';

const demoCount = projects.filter((p) => p.links?.demo).length;
const stars = github?.totalStars ?? 0;

export const repoStars = github?.repos ?? {};

export const stats = [
  { value: String(projects.length + skills.length), label: '公开项目' },
  ...(stars > 0 ? [{ value: String(stars), label: 'GitHub Star' }] : []),
  { value: String(demoCount), label: '在线 Demo' },
  cadence,
];
