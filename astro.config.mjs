// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages 用户站点：仓库名 = <user>.github.io，因此 base 为根路径 '/'。
// 以后绑自有域名时：把 site 改成 'https://你的域名'，并在 public/ 下加 CNAME 文件即可。
export default defineConfig({
  site: 'https://heyuxuan0209.github.io',
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'auto',
  },
});
