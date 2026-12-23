// Hero 里的数字名片 —— 自动计算公开项目、GitHub Star、在线 Demo，合并行业线指标
import { projects } from './projects.js';
import { skills } from './skills.js';
import github from './github.generated.json';

const demoCount = projects.filter((p) => p.links?.demo).length;
const stars = github?.totalStars ?? 0;

export const repoStars = github?.repos ?? {};

export const stats = [
  { value: '3', label: '行业线' },
  { value: String(projects.length + skills.length), label: '公开项目' },
  ...(stars > 0 ? [{ value: String(stars), label: 'GitHub Star' }] : []),
  { value: String(demoCount), label: '在线 Demo' },
];
