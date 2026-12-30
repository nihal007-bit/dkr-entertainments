import { readFile, writeFile } from 'node:fs/promises';
const file = new URL('../index.html', import.meta.url);
let html = await readFile(file, 'utf8');
html = html.replace('Discover our work <span aria-hidden="true">↗</span>', 'Discover our work');
const icon = (path) => `<svg class="direction-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${path}" /></svg>`;
html = html.replaceAll('↗', icon('M6 18 18 6M6 6h12v12')).replaceAll('↙', icon('M18 6 6 18M6 6v12h12'));
await writeFile(file, html);
