import { mkdir, copyFile } from 'node:fs/promises';
await mkdir('dist/.openai', { recursive: true });
await mkdir('dist/server', { recursive: true });
await copyFile('.openai/hosting.json', 'dist/.openai/hosting.json');
await copyFile('worker/index.js', 'dist/server/index.js');
console.log('Sites build prepared.');
