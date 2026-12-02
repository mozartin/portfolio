import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../../../../storage/app/brass-blade-qa');
fs.mkdirSync(outDir, { recursive: true });

const BASE = process.env.BRASS_URL || 'http://127.0.0.1:3103/templates/brass-blade?preview=1';
const widths = [375, 414, 768, 1024, 1280, 1440, 1920];
const pages = [
    { hash: '#/', name: 'home' },
    { hash: '#/services', name: 'services' },
    { hash: '#/about', name: 'about' },
    { hash: '#/styles', name: 'styles' },
    { hash: '#/book', name: 'book' },
];

const log = [];

async function main() {
    const browser = await chromium.launch({
        channel: 'chrome',
        headless: true,
    });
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
            await page.waitForTimeout(600);
            await page.evaluate(() => {
                document.querySelectorAll('.tpl-brass-reveal').forEach((el) => el.classList.add('is-in'));
            });
            await page.waitForTimeout(200);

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

    // Mobile menu
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.click('button[aria-label="Open menu"]');
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'mobile-menu-open.png') });
    await page.click('button[aria-label="Close menu"]');
    await page.waitForTimeout(200);

    // Face picker states
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);
    await page.evaluate(() => {
        document.body.style.overflow = '';
        document.querySelectorAll('.tpl-brass-reveal').forEach((el) => el.classList.add('is-in'));
        document.getElementById('find-cut')?.scrollIntoView({ block: 'start' });
    });
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'picker-oval.png') });

    await page.locator('.tpl-brass-face').nth(1).click({ force: true });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'picker-square.png') });

    await page.locator('.tpl-brass-face').nth(3).click({ force: true });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'picker-heart.png') });

    // Before/after mid drag
    await page.evaluate(() => {
        const compare = document.querySelector('.tpl-brass-compare');
        if (compare) {
            compare.style.setProperty('--split', '28%');
            compare.scrollIntoView({ block: 'center' });
        }
    });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'compare-28.png') });
    await page.evaluate(() => {
        document.querySelector('.tpl-brass-compare')?.style.setProperty('--split', '72%');
    });
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(outDir, 'compare-72.png') });

    // Booking flow
    await page.goto(`${BASE}#/book`, { waitUntil: 'networkidle' });
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-brass-reveal').forEach((el) => el.classList.add('is-in'));
    });
    await page.getByRole('button', { name: /Confirm booking/i }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'book-form-errors.png') });

    await page.fill('#brass-name', 'James Whitaker');
    await page.fill('#brass-email', 'james@example.com');
    await page.fill('#brass-phone', '+447700900123');
    await page.selectOption('#brass-service', 'skin-fade');
    await page.selectOption('#brass-barber', 'marcus');
    await page.getByRole('button', { name: 'Fri 17:30' }).click();
    await page.screenshot({ path: path.join(outDir, 'book-form-filled.png') });
    await page.getByRole('button', { name: /Confirm booking/i }).click();
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(outDir, 'book-ticket.png'), fullPage: true });

    // FAQ + filters
    await page.goto(`${BASE}#/services`, { waitUntil: 'networkidle' });
    await page.locator('details').first().click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'services-faq-open.png') });

    await page.goto(`${BASE}#/styles`, { waitUntil: 'networkidle' });
    await page.getByRole('tab', { name: 'Fade' }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'styles-filter-fade.png'), fullPage: true });

    // Hover button
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.hover('.tpl-brass-btn-primary');
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'btn-hover.png') });

    // Reduced motion visibility
    await context.close();
    const reduced = await browser.newContext({
        reducedMotion: 'reduce',
        viewport: { width: 1280, height: 900 },
    });
    const rpage = await reduced.newPage();
    await rpage.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await rpage.waitForTimeout(400);
    const invisible = await rpage.evaluate(() => {
        const els = [...document.querySelectorAll('.tpl-brass-reveal')];
        return els.filter((el) => getComputedStyle(el).opacity === '0').length;
    });
    if (invisible > 0) log.push(`REDUCED MOTION: ${invisible} reveals still opacity 0`);
    await rpage.screenshot({ path: path.join(outDir, 'reduced-motion-home.png'), fullPage: true });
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
