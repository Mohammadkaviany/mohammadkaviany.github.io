import { mkdir, copyFile } from 'node:fs/promises';
// GitHub Pages serves 404.html for missing URLs; also expose /404/ explicitly.
await mkdir('dist/404', { recursive: true });
await copyFile('dist/404.html', 'dist/404/index.html');
