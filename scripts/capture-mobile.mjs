import { spawn } from 'node:child_process';
import { writeFile } from 'node:fs/promises';

const browserPath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const port = 9229;
const browser = spawn(browserPath, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${port}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
let socket;

try {
  let tab;
  for (let attempt = 0; attempt < 40; attempt++) {
    try {
      const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      tab = tabs.find((entry) => entry.type === 'page');
      if (tab) break;
    } catch { /* Browser is starting. */ }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  if (!tab) throw new Error('Could not connect to the browser');
  socket = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject, { once: true }); });
  let id = 0;
  const pending = new Map();
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    if (!message.id || !pending.has(message.id)) return;
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    message.error ? reject(new Error(message.error.message)) : resolve(message.result);
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const commandId = ++id;
    pending.set(commandId, { resolve, reject });
    socket.send(JSON.stringify({ id: commandId, method, params }));
  });
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await send('Emulation.setTouchEmulationEnabled', { enabled: true });
  await send('Page.enable');
  await send('Page.navigate', { url: 'http://127.0.0.1:5173/' });
  await new Promise((resolve) => setTimeout(resolve, 1500));
  const result = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  await writeFile('artifacts/dkr-mobile-preview.png', Buffer.from(result.data, 'base64'));
  await send('Runtime.evaluate', { expression: 'window.scrollTo(0, 850)' });
  await new Promise((resolve) => setTimeout(resolve, 700));
  const collaborations = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  await writeFile('artifacts/dkr-mobile-collaborations.png', Buffer.from(collaborations.data, 'base64'));
  await send('Runtime.evaluate', { expression: 'window.scrollTo(0, 1250)' });
  await new Promise((resolve) => setTimeout(resolve, 700));
  const growth = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  await writeFile('artifacts/dkr-mobile-growth.png', Buffer.from(growth.data, 'base64'));
  console.log('Saved three phone preview screenshots to artifacts/');
} finally {
  socket?.close();
  browser.kill();
}
