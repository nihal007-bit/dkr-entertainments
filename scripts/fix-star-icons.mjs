import { readFile, writeFile } from 'node:fs/promises';
const file = new URL('../index.html', import.meta.url);
const html = await readFile(file, 'utf8');
const star = '<svg class="starburst-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true" focusable="false"><path d="M16 2v28M2 16h28M6 6l20 20M6 26 26 6" /></svg>';
await writeFile(file, html.replaceAll('✳', star));
