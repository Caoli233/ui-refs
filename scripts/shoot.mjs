import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const sites = [
  ['shadcn', 'https://ui.shadcn.com'],
  ['mui', 'https://mui.com/material-ui/'],
  ['reactbits', 'https://reactbits.dev'],
  ['daisyui', 'https://daisyui.com'],
  ['chakra', 'https://www.chakra-ui.com'],
  ['heroui', 'https://www.heroui.com'],
  ['lucide', 'https://lucide.dev'],
  ['aceternity', 'https://ui.aceternity.com'],
];

mkdirSync('screenshots', { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1800, height: 931 } });
for (const [name, url] of sites) {
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  } catch (e) {
    console.log('goto warn', name, e.message);
  }
  await page.waitForTimeout(5000);
  await page.screenshot({ path: `screenshots/${name}.png` });
  console.log('shot', name);
  await page.close();
}
await browser.close();
