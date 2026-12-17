// 把 daisyUI 的主題轉成 shadcn 變數，輸出 src/settings/themes.css 與 themes.json
// 用法：
//   mkdir -p /tmp/daisy && cd /tmp/daisy && npm pack daisyui@<版本> && tar xzf daisyui-*.tgz
//   node scripts/daisy-themes.js /tmp/daisy/package/theme src/settings <版本>
// 對應規則見 src/settings/README.md 的「主題」一節
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [, , themeDir, outDir, version] = process.argv;
const files = readdirSync(themeDir)
  .filter((f) => f.endsWith('.css'))
  .sort();

const mix = (a, pct, b) => `color-mix(in oklab, ${a} ${pct}%, ${b})`;
const list = [];
const blocks = [];

for (const file of files) {
  const name = file.replace(/\.css$/, '');
  const css = readFileSync(join(themeDir, file), 'utf8');
  const v = {};
  for (const m of css.matchAll(/^\s*(--[\w-]+|color-scheme):\s*([^;]+);/gm)) v[m[1]] = m[2].trim();
  const c = (k) => v[`--color-${k}`];
  const scheme = v['color-scheme'];
  if (!scheme || !c('base-100')) throw new Error(`parse failed: ${file}`);
  list.push({ name, scheme });

  const base = c('base-100');
  const content = c('base-content');
  const border = mix(content, 15, base);
  const vars = {
    'color-scheme': scheme,
    '--radius': v['--radius-box'],
    '--background': base,
    '--foreground': content,
    '--card': base,
    '--card-foreground': content,
    '--popover': base,
    '--popover-foreground': content,
    '--primary': c('primary'),
    '--primary-foreground': c('primary-content'),
    '--secondary': c('secondary'),
    '--secondary-foreground': c('secondary-content'),
    '--muted': c('base-200'),
    '--muted-foreground': mix(content, 65, base),
    '--accent': mix(content, 10, base),
    '--accent-foreground': content,
    '--destructive': c('error'),
    '--destructive-foreground': c('error-content'),
    '--success': c('success'),
    '--success-foreground': c('success-content'),
    '--warning': c('warning'),
    '--warning-foreground': c('warning-content'),
    '--info': c('info'),
    '--info-foreground': c('info-content'),
    '--border': border,
    '--input': mix(content, 22, base),
    '--ring': c('primary'),
    '--sidebar': c('base-200'),
    '--sidebar-foreground': content,
    '--sidebar-primary': c('primary'),
    '--sidebar-primary-foreground': c('primary-content'),
    '--sidebar-accent': mix(content, 10, c('base-200')),
    '--sidebar-accent-foreground': content,
    '--sidebar-border': border,
    '--sidebar-ring': c('primary'),
  };
  blocks.push(
    `[data-theme='${name}'] {\n${Object.entries(vars)
      .map(([k, val]) => `  ${k}: ${val};`)
      .join('\n')}\n}`,
  );
}

const header = `/*
 * 由 daisyUI ${version} 的 35 套主題轉換成 shadcn 變數（自動產生，不要手改）。
 * daisyUI © Pouya Saadeghi，MIT License：https://github.com/saadeghi/daisyui
 * 對應規則見 src/settings/README.md 的「主題」一節。
 * 必須在 tailwind.config.css 之後載入（global.css），才能蓋過 :root / .dark。
 */
`;
writeFileSync(join(outDir, 'themes.css'), `${header}\n${blocks.join('\n\n')}\n`);
writeFileSync(join(outDir, 'themes.json'), `${JSON.stringify(list, null, 2)}\n`);
console.log(`${list.length} themes`);
