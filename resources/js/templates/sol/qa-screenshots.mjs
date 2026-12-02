import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../../../../storage/app/sol-qa');
fs.mkdirSync(outDir, { recursive: true });

const BASE = process.env.SOL_URL || 'http://127.0.0.1:3104/templates/sol?preview=1';
const widths = [375, 414, 768, 1024, 1280, 1440, 1920];
const pages = [
    { hash: '#/', name: 'home' },
    { hash: '#/pricing', name: 'pricing' },
    { hash: '#/teachers', name: 'teachers' },
    { hash: '#/schedule', name: 'schedule' },
    { hash: '#/book', name: 'book' },
];

const log = [];

async function measureSpacing(page) {
    return page.evaluate(() => {
        const badPad = [];
        const smallText = [];
        const walk = (el) => {
            if (!(el instanceof Element)) return;
            const cs = getComputedStyle(el);
            for (const prop of [
                'paddingTop',
                'paddingBottom',
                'paddingLeft',
                'paddingRight',
                'marginTop',
                'marginBottom',
                'marginLeft',
                'marginRight',
                'gap',
                'rowGap',
                'columnGap',
            ]) {
                const v = parseFloat(cs[prop]);
                if (!Number.isNaN(v) && v > 200) {
                    badPad.push({
                        el: el.className?.toString?.().slice(0, 80) || el.tagName,
                        prop,
                        v,
                    });
                }
            }
            const fs = parseFloat(cs.fontSize);
            if (
                el.childNodes.length &&
                [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) &&
                fs < 14 &&
                fs > 0
            ) {
                const text = el.textContent.trim().slice(0, 40);
                smallText.push({
                    el: el.className?.toString?.().slice(0, 60) || el.tagName,
                    fs,
                    text,
                });
            }
            for (const child of el.children) walk(child);
        };
        const root = document.querySelector('.tpl-sol');
        if (root) walk(root);
        return {
            overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            badPad: badPad.slice(0, 40),
            smallText: smallText.filter((t) => t.fs < 12).slice(0, 40),
            under14: smallText.filter((t) => t.fs < 14).slice(0, 40),
        };
    });
}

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
        if (url.includes('favicon') || url.includes('chrome-extension') || url.includes('fonts.gstatic'))
            return;
        log.push(`REQ FAIL: ${url} ${req.failure()?.errorText}`);
    });

    for (const width of widths) {
        await page.setViewportSize({ width, height: width < 768 ? 812 : 900 });
        for (const route of pages) {
            await page.goto(`${BASE}${route.hash}`, { waitUntil: 'networkidle', timeout: 60000 });
            await page.waitForSelector('.tpl-sol', { timeout: 20000 });
            await page.waitForTimeout(700);

            const metrics = await measureSpacing(page);
            if (metrics.overflow) {
                log.push(
                    `OVERFLOW ${route.name}@${width} scrollWidth=${metrics.scrollWidth} inner=${metrics.innerWidth}`,
                );
            }
            if (metrics.badPad.length) {
                log.push(`PAD>200 ${route.name}@${width}: ${JSON.stringify(metrics.badPad.slice(0, 5))}`);
            }
            if (width >= 1440 && metrics.under14.length) {
                log.push(`TEXT<14 ${route.name}@${width}: ${JSON.stringify(metrics.under14.slice(0, 8))}`);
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
    await page.waitForSelector('.tpl-sol');

    // Sun path states via scroll
    for (const [label, yRatio] of [
        ['sun-0', 0],
        ['sun-mid', 0.45],
        ['sun-end', 0.95],
    ]) {
        await page.evaluate((r) => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            window.scrollTo(0, max * r);
        }, yRatio);
        await page.waitForTimeout(500);
        await page.screenshot({ path: path.join(outDir, `${label}.png`) });
    }

    // Mobile menu
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.tpl-sol');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'mobile-menu.png') });

    // Schedule interactions
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${BASE}#/schedule`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.tpl-sol-timetable');
    await page.getByRole('tab', { name: 'Wed' }).click();
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(outDir, 'schedule-wed.png') });
    await page.selectOption('#sol-filter-type', 'Pilates');
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(outDir, 'schedule-pilates.png') });
    const reserve = page.getByRole('button', { name: 'Reserve spot' }).first();
    if (await reserve.count()) {
        await reserve.click();
        await page.waitForTimeout(600);
        await page.screenshot({ path: path.join(outDir, 'schedule-reserved-nav.png'), fullPage: false });
    }

    // Booking form error + success
    await page.goto(`${BASE}#/book`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.tpl-sol-form');
    await page.getByRole('button', { name: 'Confirm reservation' }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'book-error.png') });
    await page.fill('#sol-book-name', 'Inês Costa');
    await page.fill('#sol-book-email', 'ines@example.com');
    await page.fill('#sol-book-phone', '+351 910 000 111');
    await page.getByRole('button', { name: 'Confirm reservation' }).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'book-success.png') });

    // FAQ open
    await page.goto(`${BASE}#/pricing`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.tpl-sol-faq');
    await page.locator('.tpl-sol-faq details').nth(1).locator('summary').click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'faq-open.png'), fullPage: false });

    // Newsletter error
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(400);
    await page.fill('#sol-newsletter-email', 'not-an-email');
    await page.getByRole('button', { name: 'Subscribe' }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'newsletter-error.png'), fullPage: false });

    fs.writeFileSync(path.join(outDir, 'log.txt'), log.join('\n') || 'No issues logged.');
    console.log('QA complete. Issues:', log.length);
    console.log(log.join('\n') || 'clean');
    await browser.close();
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
