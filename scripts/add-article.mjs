#!/usr/bin/env node
/**
 * 加一篇公众号文章，一条命令搞定：
 *
 *   npm run add -- https://mp.weixin.qq.com/s/xxxx
 *
 * 做三件事：写进 articles.json 最前面 → 立刻抓一次 og → 告诉你抓到了什么。
 * 重复添加同一个链接会被拒绝。
 */

import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src/data/articles.json');

const url = process.argv[2]?.trim();

if (!url) {
  console.error('用法：npm run add -- <公众号文章链接>');
  process.exit(1);
}
if (!/^https:\/\/mp\.weixin\.qq\.com\/s/.test(url)) {
  console.error('看起来不像公众号文章链接（应该以 https://mp.weixin.qq.com/s 开头）：\n  ' + url);
  process.exit(1);
}

const list = JSON.parse(await fs.readFile(SRC, 'utf8'));
if (list.some((a) => a.url === url)) {
  console.error('这篇已经在列表里了，没有重复添加。');
  process.exit(1);
}

list.unshift({ url });
await fs.writeFile(SRC, JSON.stringify(list, null, 2) + '\n');
console.log(`已加入 articles.json（当前 ${list.length} 篇），开始抓取…\n`);

const child = spawn(process.execPath, [path.join(ROOT, 'scripts/fetch-articles.mjs')], {
  stdio: 'inherit',
});
child.on('exit', (code) => {
  if (code === 0) console.log('\n完成。确认无误后 git commit + push 即可上线。');
  process.exit(code ?? 0);
});
