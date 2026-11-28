// Interaction QA: modal, search, form submit, language + theme toggles.
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const BASE = process.env.BASE || 'http://localhost:3000/';

await mkdir('shots', { recursive: true });
const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 950 }, colorScheme: 'dark' });
const page = await context.newPage();

const errors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
});
page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));

await page.goto(BASE, { waitUntil: 'networkidle' });
await page.waitForTimeout(2200);
await page.screenshot({ path: 'shots/qa-1-hero-dark.png' });

// scroll depth check
const metrics = await page.evaluate(() => ({
  scrollHeight: document.documentElement.scrollHeight,
  hasLenis: document.documentElement.className.includes('lenis'),
  sections: [...document.querySelectorAll('main section')].map((s) => s.id),
  photoFallback: Boolean(document.querySelector('.photo-fallback')),
}));
console.log('metrics', JSON.stringify(metrics));

// project modal
await page.evaluate(() => {
  const el = document.getElementById('projects');
  window.scrollTo({ top: el.offsetTop - 60, behavior: 'instant' });
});
await page.waitForTimeout(900);
await page.click('.project-card');
await page.waitForTimeout(800);
await page.screenshot({ path: 'shots/qa-2-modal.png' });
const modalInfo = await page.evaluate(() => {
  const panel = document.querySelector('.modal-panel');
  const content = document.querySelector('.modal-content');
  return panel && content
    ? { panelW: panel.clientWidth, panelH: panel.clientHeight, contentScroll: content.scrollHeight }
    : null;
});
console.log('modal', JSON.stringify(modalInfo));
await page.keyboard.press('Escape');
await page.waitForTimeout(500);

// search palette
await page.keyboard.press('Control+k');
await page.waitForTimeout(500);
await page.keyboard.type('kas');
await page.waitForTimeout(600);
await page.screenshot({ path: 'shots/qa-3-search.png' });
const results = await page.$$eval('.search-item', (els) => els.map((e) => e.textContent));
console.log('searchResults', JSON.stringify(results.slice(0, 6)));
await page.keyboard.press('Escape');
await page.waitForTimeout(400);

// language + theme toggles
await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
await page.waitForTimeout(700);
await page.evaluate(() => document.querySelector('.lang-toggle')?.click());
await page.waitForTimeout(900);
const langText = await page.textContent('.nav-links a:nth-child(2)');
console.log('langAfterToggle', langText);
await page.screenshot({ path: 'shots/qa-4-hero-en-light.png' });

await page.evaluate(() => document.querySelector('.lang-toggle')?.click());
await page.waitForTimeout(700);

// contact form
await page.evaluate(() => {
  const el = document.getElementById('contact');
  window.scrollTo({ top: el.offsetTop - 60, behavior: 'instant' });
});
await page.waitForTimeout(800);
await page.fill('#guest-name', 'Bu Sari');
await page.fill('#guest-email', 'sari@example.com');
await page.fill('#guest-message', 'Situsnya rapi, sukses terus proyeknya!');
await page.click('.form-card button[type=submit]');
await page.waitForTimeout(1400);
await page.screenshot({ path: 'shots/qa-5-form.png' });
const formMsg = await page.textContent('.form-msg').catch(() => null);
console.log('formMessage', formMsg);

// theme toggle
await page.evaluate(() => {
  const buttons = [...document.querySelectorAll('.nav-actions .icon-btn')];
  buttons[buttons.length - 1]?.click();
});
await page.waitForTimeout(900);
const themeNow = await page.getAttribute('html', 'data-theme');
console.log('themeAfterToggle', themeNow);
await page.screenshot({ path: 'shots/qa-6-contact-light.png' });

// mobile menu
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: 'dark' });
const mp = await mobile.newPage();
await mp.goto(BASE, { waitUntil: 'networkidle' });
await mp.waitForTimeout(1600);
await mp.click('.menu-btn');
await mp.waitForTimeout(900);
await mp.screenshot({ path: 'shots/qa-7-mobile-menu.png' });

console.log('errors', JSON.stringify(errors.slice(0, 12)));
await browser.close();
