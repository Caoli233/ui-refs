import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

mkdirSync('screenshots/liquid-glass', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1800, height: 931 } });
try {
  await page.goto('https://liquid-glass.maxrovensky.com', { waitUntil: 'load', timeout: 60000 });
} catch (e) {
  console.log('goto warn', e.message);
}
await page.waitForTimeout(5000);
await page.screenshot({ path: 'screenshots/liquid-glass/lg-react.png' });
console.log('shot lg-react');
await browser.close();
