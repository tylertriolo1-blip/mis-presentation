import { chromium } from 'playwright';
import { createServer } from 'http';
import { readFileSync } from 'fs';
import { join } from 'path';

const PORT = 8000;
const DIR = '/workspaces/codespaces-blank';

const server = createServer((req, res) => {
  const url = req.url === '/' ? '/index.html' : req.url;
  try {
    const file = readFileSync(join(DIR, url));
    const ext = url.split('.').pop();
    const types = { html: 'text/html', css: 'text/css', js: 'text/javascript', png: 'image/png' };
    res.writeHead(200, { 'Content-Type': types[ext] || 'text/plain' });
    res.end(file);
  } catch {
    res.writeHead(404); res.end('Not found');
  }
});

server.listen(PORT, async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`http://localhost:${PORT}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: join(DIR, 'output.png'), fullPage: true });
  console.log('Screenshot saved to output.png');
  await browser.close();
  server.close();
});
