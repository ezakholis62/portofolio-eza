// Screenshot helper for visual QA (dev only).
// Usage: node scripts/shoot.mjs
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const BASE = process.env.BASE || 'http://localhost:3000/';
const OUT = 'shots';

const targets = [
  { name: 'hero-light', theme: 'light', width: 1440, height: 950 },
  { name: 'hero-dark', theme: 'dark', width: 1440, height: 950 },
  { name: 'about-light', theme: 'light', width: 1440, height: 950, section: 'about' },
  { name: 'skills-dark', theme: 'dark', width: 1440, height: 950, section: 'skills' },
  { name: 'projects-dark', theme: 'dark', width: 1440, height: 950, section: 'projects' },
  { name: 'certs-light', theme: 'light', width: 1440, height: 950, section: 'certificates' },
  { name: 'contact-dark', theme: 'dark', width: 1440, height: 950, section: 'contact' },
  { name: 'footer-light', theme: 'light', width: 1440, height: 950, section: 'footer' },
  { name: 'mobile-home', theme: 'dark', width: 390, height: 844, section: 'home' },
  { name: 'mobile-menu', theme: 'light', width: 390, height: 844, section: 'home', action: 'menu' },
];

await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME, headless: true });

for (const target of targets) {
  const context = await browser.newContext({
    viewport: { width: target.width, height: target.height },
    deviceScaleFactor: 1,
    colorScheme: target.theme,
  });
  const page = await context.newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2200);

  if (target.action === 'menu') {
    await page.click('.menu-btn');
    await page.waitForTimeout(900);
  } else if (target.section && target.section !== 'home') {
    if (target.section === 'footer') {
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    } else {
      await page.evaluate((id) => {
        const el = document.getElementById(id);
        if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'instant' });
      }, target.section);
    }
    await page.waitForTimeout(1800);
  }

  await page.screenshot({ path: `${OUT}/${target.name}.png` });
  console.log('shot', target.name);
  await context.close();
}

await browser.close();
