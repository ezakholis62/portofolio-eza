// Verify theme toggle + persistence, language switch, nav scrolling and
// reduced-motion safety. Usage: node scripts/verify.mjs
import { chromium } from 'playwright-core';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const BASE = process.env.BASE || 'http://localhost:3000/';

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 950 }, colorScheme: 'dark' });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));

await page.goto(BASE, { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);

const initialTheme = await page.getAttribute('html', 'data-theme');
await page.locator('.nav-actions .icon-btn').first().click();
await page.waitForTimeout(600);
const toggledTheme = await page.getAttribute('html', 'data-theme');
const storedTheme = await page.evaluate(() => localStorage.getItem('site-theme'));

await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(1200);
const themeAfterReload = await page.getAttribute('html', 'data-theme');

await page.evaluate(() => document.querySelector('.lang-toggle').click());
await page.waitForTimeout(500);
const storedLang = await page.evaluate(() => localStorage.getItem('site-lang'));
const enHeading = await page.textContent('.hero-headline');
const enNav = await page.textContent('.nav-links a:nth-child(2)');

// nav links (desktop) scroll to the right section
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(400);
await page.evaluate(() => {
  document.querySelectorAll('.nav-links a')[3].click();
});
await page.waitForTimeout(1600);
const scrolledToProjects = await page.evaluate(() => {
  const el = document.getElementById('projects');
  return Math.abs(el.getBoundingClientRect().top) < 140;
});

// back-to-top button
await page.locator('.to-top').click();
await page.waitForTimeout(1800);
const backAtTop = await page.evaluate(() => window.scrollY < 60);

// form validation state
await page.evaluate(() => {
  const el = document.getElementById('contact');
  window.scrollTo({ top: el.offsetTop - 60, behavior: 'instant' });
});
await page.waitForTimeout(500);
await page.locator('.form-card button[type=submit]').click();
await page.waitForTimeout(500);
const validationMsg = await page.textContent('.form-msg').catch(() => null);

console.log(
  JSON.stringify(
    {
      initialTheme,
      toggledTheme,
      storedTheme,
      themeAfterReload,
      storedLang,
      enHeading,
      enNav,
      scrolledToProjects,
      backAtTop,
      validationMsg,
      errors,
    },
    null,
    1,
  ),
);

// reduced motion pass: content must still be visible
const rm = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
const rmPage = await rm.newPage();
await rmPage.goto(BASE, { waitUntil: 'networkidle' });
await rmPage.waitForTimeout(1200);
const heroVisible = await rmPage.evaluate(() => {
  const el = document.querySelector('.hero-headline');
  if (!el) return null;
  const style = getComputedStyle(el);
  return { opacity: style.opacity, height: el.getBoundingClientRect().height };
});
console.log('reducedMotionHero', JSON.stringify(heroVisible));

await browser.close();
