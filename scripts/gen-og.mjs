import sharp from 'sharp';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
 <defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#0d0d12"/><stop offset="1" stop-color="#08080a"/>
  </linearGradient>
  <radialGradient id="glow" cx="0.15" cy="0.05" r="0.8">
    <stop offset="0" stop-color="#e8b567" stop-opacity="0.28"/><stop offset="1" stop-color="#e8b567" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#ffffff"/><stop offset="0.55" stop-color="#f3d5a0"/><stop offset="1" stop-color="#b98a3d"/>
  </linearGradient>
 </defs>
 <rect width="1200" height="630" fill="url(#bg)"/>
 <rect width="1200" height="630" fill="url(#glow)"/>
 <rect x="80" y="88" width="64" height="64" rx="18" fill="#e8b567"/>
 <text x="112" y="136" text-anchor="middle" font-size="38" font-weight="800" font-family="PingFang SC, Hiragino Sans GB, sans-serif" fill="#08080a">杰</text>
 <text x="164" y="132" font-size="26" font-weight="600" font-family="PingFang SC, sans-serif" fill="#a5a29c">杰西卡 · Jessica</text>
 <text x="80" y="300" font-size="80" font-weight="800" font-family="PingFang SC, Hiragino Sans GB, sans-serif" fill="url(#gold)">AI 产品人</text>
 <text x="80" y="392" font-size="46" font-weight="700" font-family="PingFang SC, sans-serif" fill="#f2f0ec">做每天真的在用的 AI 产品</text>
 <text x="80" y="464" font-size="27" font-family="PingFang SC, sans-serif" fill="#a5a29c">AI 吃掉一切不产生理解的杂活；判断、观点、表达，留给人。</text>
 <rect x="80" y="516" width="220" height="52" rx="26" fill="none" stroke="#e8b567" stroke-opacity="0.5"/>
 <text x="190" y="550" text-anchor="middle" font-size="22" font-weight="600" font-family="SF Mono, monospace" fill="#f3d5a0">build in public</text>
 <text x="330" y="550" font-size="22" font-family="SF Mono, monospace" fill="#6f6c67">heyuxuan0209.github.io</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile('public/og.png');
console.log('og.png ok');
