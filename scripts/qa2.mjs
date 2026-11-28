// QA for the revised content: Scratch iframe, certificate image + lightbox.
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const BASE = process.env.BASE || 'http://localhost:3000/';
await mkdir('shots', { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 950 }, colorScheme: 'dark' });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

await page.goto(BASE, { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
await page.screenshot({ path: 'shots/r-hero-dark.png' });

const hero = await page.evaluate(() => ({
  name: document.querySelector('.hero-name')?.textContent,
  monogram: document.querySelector('.photo-monogram')?.textContent,
  socials: [...document.querySelectorAll('.hero-socials a')].map((a) => a.textContent.trim()),
  stats: [...document.querySelectorAll('.hero-stat b')].map((b) => b.textContent),
}));
console.log('hero', JSON.stringify(hero));

await page.evaluate(() => {
  const el = document.getElementById('projects');
  window.scrollTo({ top: el.offsetTop - 60, behavior: 'instant' });
});
await page.waitForTimeout(1200);
await page.screenshot({ path: 'shots/r-projects.png' });

const cards = await page.$$eval('.project-card', (els) =>
  els.map((e) => ({ name: e.querySelector('.project-name')?.textContent, tech: e.querySelectorAll('.project-tech span').length })),
);
console.log('cards', JSON.stringify(cards));

await page.locator('.project-card').first().click();
await page.waitForTimeout(3500);
const frameInfo = await page.evaluate(() => {
  const frame = document.querySelector('.embed-frame');
  const iframe = document.querySelector('.embed-frame iframe');
  return frame && iframe
    ? { frameW: Math.round(frame.clientWidth), frameH: Math.round(frame.clientHeight), src: iframe.getAttribute('src') }
    : null;
});
console.log('embedFrame', JSON.stringify(frameInfo));
await page.screenshot({ path: 'shots/r-modal-scratch.png' });
await page.keyboard.press('Escape');
await page.waitForTimeout(500);

// light theme + certificates
await page.evaluate(() => document.querySelector('.lang-toggle'));
await page.evaluate(() => {
  const el = document.getElementById('certificates');
  window.scrollTo({ top: el.offsetTop - 60, behavior: 'instant' });
});
await page.waitForTimeout(1000);
const certInfo = await page.evaluate(() => {
  const img = document.querySelector('.cert-figure img');
  return img ? { w: img.naturalWidth, h: img.naturalHeight, complete: img.complete, cardW: Math.round(document.querySelector('.cert-card').clientWidth) } : null;
});
console.log('cert', JSON.stringify(certInfo));
await page.screenshot({ path: 'shots/r-cert.png' });

await page.locator('.cert-figure').click();
await page.waitForTimeout(800);
await page.screenshot({ path: 'shots/r-lightbox.png' });
await page.keyboard.press('Escape');
await page.waitForTimeout(400);

// contact section (no Instagram row)
await page.evaluate(() => {
  const el = document.getElementById('contact');
  window.scrollTo({ top: el.offsetTop - 60, behavior: 'instant' });
});
await page.waitForTimeout(800);
const lines = await page.$$eval('.contact-line .meta .v', (els) => els.map((e) => e.textContent));
console.log('contactRows', JSON.stringify(lines));
await page.screenshot({ path: 'shots/r-contact.png' });

// light theme hero
const light = await browser.newContext({ viewport: { width: 1440, height: 950 }, colorScheme: 'light' });
const lp = await light.newPage();
await lp.goto(BASE, { waitUntil: 'networkidle' });
await lp.waitForTimeout(1600);
await lp.screenshot({ path: 'shots/r-hero-light.png' });

// mobile
const mob = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: 'dark' });
const mp = await mob.newPage();
await mp.goto(BASE, { waitUntil: 'networkidle' });
await mp.waitForTimeout(1600);
await mp.evaluate(() => {
  const el = document.getElementById('projects');
  window.scrollTo({ top: el.offsetTop - 20, behavior: 'instant' });
});
await mp.waitForTimeout(900);
await mp.screenshot({ path: 'shots/r-mobile-projects.png' });
const overflow = await mp.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
console.log('mobileHorizontalOverflow', overflow);

console.log('errors', JSON.stringify(errors.slice(0, 8)));
await browser.close();
