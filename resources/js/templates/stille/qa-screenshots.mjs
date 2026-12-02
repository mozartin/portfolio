import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../../../../storage/app/stille-qa');
fs.mkdirSync(outDir, { recursive: true });

const BASE = process.env.STILLE_URL || 'http://127.0.0.1:3102/templates/stille?preview=1';
const widths = [375, 414, 768, 1024, 1280, 1440, 1920];
const pages = [
    { hash: '#/', name: 'home' },
    { hash: '#/services', name: 'services' },
    { hash: '#/about', name: 'about' },
    { hash: '#/how-therapy-works', name: 'how' },
    { hash: '#/book', name: 'book' },
];

const log = [];

async function main() {
    const browser = await chromium.launch({ channel: 'chrome', headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    page.on('console', (msg) => {
        if (msg.type() === 'error') log.push(`CONSOLE ERROR: ${msg.text()}`);
    });
    page.on('pageerror', (err) => log.push(`PAGE ERROR: ${err.message}`));
    page.on('requestfailed', (req) => {
        const url = req.url();
        if (url.includes('favicon') || url.includes('chrome-extension')) return;
        log.push(`REQ FAIL: ${url} ${req.failure()?.errorText}`);
    });

    for (const width of widths) {
        await page.setViewportSize({ width, height: width < 768 ? 812 : 900 });
        for (const route of pages) {
            await page.goto(`${BASE}${route.hash}`, { waitUntil: 'networkidle', timeout: 60000 });
            await page.waitForSelector('.tpl-stille', { timeout: 20000 });
            await page.waitForTimeout(600);
            const overflow = await page.evaluate(
                () => document.documentElement.scrollWidth > window.innerWidth + 1,
            );
            if (overflow) {
                const sw = await page.evaluate(() => document.documentElement.scrollWidth);
                log.push(`OVERFLOW ${route.name}@${width} scrollWidth=${sw}`);
            }

            await page.screenshot({
                path: path.join(outDir, `${route.name}-${width}-hero.png`),
                fullPage: false,
            });
            await page.screenshot({
                path: path.join(outDir, `${route.name}-${width}-full.png`),
                fullPage: true,
            });
        }
    }

    // Interactions @ 1280
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.tpl-stille');

    // Breathing states
    await page.getByRole('button', { name: 'Take 60 seconds' }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'breath-300ms.png') });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, 'breath-800ms.png') });
    await page.waitForTimeout(3500);
    await page.screenshot({ path: path.join(outDir, 'breath-hold-phase.png') });
    await page.getByRole('button', { name: 'End early' }).click();

    // Weather states
    for (const label of ['Stormy', 'Foggy', 'Sunny']) {
        await page.getByRole('option', { name: label }).click();
        await page.waitForTimeout(400);
        await page.screenshot({ path: path.join(outDir, `weather-${label.toLowerCase()}.png`) });
    }

    // Mobile menu
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.tpl-stille');
    await page.click('button[aria-label="Open menu"]');
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'mobile-menu-open.png') });
    await page.click('button[aria-label="Close menu"]');

    // FAQ open
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${BASE}#/how-therapy-works`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.tpl-stille');
    const faq = page.locator('.tpl-stille-faq-item').first();
    await faq.locator('summary').click();
    await page.waitForTimeout(300);
    await faq.screenshot({ path: path.join(outDir, 'faq-open.png') });

    // Booking flow
    await page.goto(`${BASE}#/book`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.tpl-stille');
    await page.getByRole('button', { name: /Request/i }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'book-form-errors.png'), fullPage: true });

    // Pick date (next weekday)
    const dayBtn = page.locator('.tpl-stille-cal-day:not(:disabled):not(.is-empty)').first();
    await dayBtn.click();
    await page.getByRole('option', { name: '10:10' }).click();
    await page.fill('#stille-name', 'Mara Lind');
    await page.fill('#stille-email', 'mara@example.com');
    await page.fill('#stille-phone', '+31612345678');
    await page.fill('#stille-notes', 'Anxiety and sleep.');
    await page.screenshot({ path: path.join(outDir, 'book-filled.png'), fullPage: true });
    await page.getByRole('button', { name: /Request/i }).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'book-success.png') });

    // Button hover
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.tpl-stille');
    const cta = page.locator('.tpl-stille-btn-primary').first();
    await cta.hover();
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(outDir, 'btn-hover.png') });

    // Reduced motion
    await context.close();
    const reduced = await browser.newContext({
        reducedMotion: 'reduce',
        viewport: { width: 1280, height: 900 },
    });
    const rp = await reduced.newPage();
    await rp.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await rp.waitForSelector('.tpl-stille');
    await rp.waitForTimeout(400);
    const invisible = await rp.evaluate(() => {
        return [...document.querySelectorAll('.tpl-stille-reveal')].filter(
            (el) => getComputedStyle(el).opacity === '0',
        ).length;
    });
    if (invisible > 0) log.push(`REDUCED MOTION: ${invisible} reveals still opacity 0`);
    await rp.screenshot({ path: path.join(outDir, 'reduced-motion-home.png'), fullPage: true });
    await reduced.close();

    fs.writeFileSync(path.join(outDir, 'qa-log.json'), JSON.stringify(log, null, 2));
    console.log('QA complete. Issues:', log.length);
    console.log(log.join('\n') || 'none');
    await browser.close();
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
