import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';

const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];
const base = (process.env.BASE_PATH || (repo && !repo.endsWith('.github.io') ? `/${repo}` : '/')).replace(/\/$/, '');
async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(entries.map(e => e.isDirectory() ? htmlFiles(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : []));
  return nested.flat();
}
const files = await htmlFiles('dist');
const errors = [];
for (const file of files) {
  const html = await readFile(file, 'utf8');
  const route = relative('dist', file).replace(/index\.html$/, '');
  const page = new URL(`${base}/${route}`, 'https://local.example');
  for (const match of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = new URL(match[1].replace(/&amp;/g, '&'), page);
    if (url.origin !== page.origin) continue;
    if (base && !url.pathname.startsWith(`${base}/`)) { errors.push(`${file}: outside base: ${url.pathname}`); continue; }
    let target = join('dist', decodeURIComponent(url.pathname.slice(base.length)));
    try {
      if ((await stat(target)).isDirectory()) target = join(target, 'index.html');
      await stat(target);
      if (url.hash && target.endsWith('.html')) {
        const content = await readFile(target, 'utf8');
        const id = decodeURIComponent(url.hash.slice(1));
        if (!content.includes(`id="${id}"`)) errors.push(`${file}: missing anchor ${url.pathname}#${id}`);
      }
    } catch { errors.push(`${file}: missing ${url.pathname}`); }
  }
}
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`Checked internal links in ${files.length} HTML files.`);
