import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../../../../storage/app/lumen-qa');
fs.mkdirSync(outDir, { recursive: true });

const BASE = process.env.LUMEN_URL || 'http://127.0.0.1:3107/templates/lumen?preview=1';
const widths = [375, 414, 768, 1024, 1280, 1440, 1920];
const pages = [
    { hash: '#/', name: 'home' },
    { hash: '#/packages', name: 'packages' },
    { hash: '#/about', name: 'about' },
    { hash: '#/series', name: 'series' },
    { hash: '#/inquiry', name: 'inquiry' },
];

const log = [];

async function measureSpacing(page, label) {
    const issues = await page.evaluate(() => {
        const bad = [];
        const all = document.querySelectorAll('.tpl-lumen *');
        for (const el of all) {
            const cs = getComputedStyle(el);
            for (const prop of ['paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'marginTop', 'marginBottom', 'marginLeft', 'marginRight', 'gap', 'rowGap', 'columnGap']) {
                const raw = cs[prop];
                if (!raw || raw === 'normal') continue;
                const nums = String(raw)
                    .split(' ')
                    .map((v) => parseFloat(v))
                    .filter((n) => !Number.isNaN(n));
                for (const n of nums) {
                    if (n > 200) {
                        bad.push(`${el.tagName}.${el.className}`.slice(0, 80) + ` ${prop}=${n}`);
                    }
                }
            }
        }
        const tiny = [];
        document.querySelectorAll('.tpl-lumen p, .tpl-lumen a, .tpl-lumen span, .tpl-lumen li, .tpl-lumen button, .tpl-lumen label, .tpl-lumen h1, .tpl-lumen h2, .tpl-lumen h3, .tpl-lumen input, .tpl-lumen select, .tpl-lumen textarea, .tpl-lumen dd, .tpl-lumen dt').forEach((el) => {
            const size = parseFloat(getComputedStyle(el).fontSize);
            if (size && size < 14 && !el.closest('.tpl-lumen-footer-bottom') && !el.classList.contains('tpl-lumen-sheet-index') && !el.closest('.tpl-lumen-cursor')) {
                tiny.push(`${el.tagName} ${size}px "${(el.textContent || '').trim().slice(0, 40)}"`);
            }
        });
        const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
        return { bad: bad.slice(0, 20), tiny: tiny.slice(0, 20), overflow, scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth };
    });
    if (issues.bad.length) log.push(`SPACING>${label}: ${issues.bad.join(' | ')}`);
    if (issues.tiny.length) log.push(`TINY>${label}: ${issues.tiny.join(' | ')}`);
    if (issues.overflow) log.push(`OVERFLOW ${label} scrollWidth=${issues.scrollWidth} inner=${issues.innerWidth}`);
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
        if (url.includes('favicon') || url.includes('chrome-extension') || url.includes('fonts.gstatic')) return;
        log.push(`REQ FAIL: ${url} ${req.failure()?.errorText}`);
    });

    for (const width of widths) {
        await page.setViewportSize({ width, height: width < 768 ? 812 : 900 });
        for (const route of pages) {
            await page.goto(`${BASE}${route.hash}`, { waitUntil: 'networkidle', timeout: 60000 });
            await page.waitForSelector('.tpl-lumen', { timeout: 20000 });
            await page.waitForTimeout(700);
            await measureSpacing(page, `${route.name}@${width}`);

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
    await page.waitForSelector('.tpl-lumen');

    // Darkroom mid-develop: force undevelop then develop
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-lumen-darkroom').forEach((el, i) => {
            if (i === 0) el.classList.remove('is-developed');
        });
    });
    await page.screenshot({ path: path.join(outDir, 'darkroom-latent.png') });
    await page.waitForTimeout(300);
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-lumen-darkroom').forEach((el) => el.classList.add('is-developed'));
    });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, 'darkroom-developed.png') });

    // Film strip drag
    const strip = page.locator('.tpl-lumen-film-track-wrap');
    const box = await strip.boundingBox();
    if (box) {
        await page.mouse.move(box.x + box.width * 0.7, box.y + box.height / 2);
        await page.mouse.down();
        await page.mouse.move(box.x + box.width * 0.3, box.y + box.height / 2, { steps: 12 });
        await page.screenshot({ path: path.join(outDir, 'filmstrip-dragging.png') });
        await page.mouse.up();
        await page.waitForTimeout(400);
        await page.screenshot({ path: path.join(outDir, 'filmstrip-inertia.png') });
    }

    // Open film lightbox
    await page.locator('.tpl-lumen-film-frame').first().click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'lightbox-open.png') });
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'lightbox-next.png') });
    await page.keyboard.press('Escape');

    // Mobile menu
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.tpl-lumen');
    await page.click('button[aria-label="Open menu"]');
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'mobile-menu-open.png') });
    await page.click('button[aria-label="Close menu"]');

    // FAQ
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${BASE}#/packages`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.tpl-lumen');
    const faq = page.locator('.tpl-lumen-faq-item').first();
    await faq.locator('summary').click();
    await page.waitForTimeout(300);
    await faq.screenshot({ path: path.join(outDir, 'faq-open.png') });

    // Form error + success
    await page.goto(`${BASE}#/inquiry`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.tpl-lumen');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'form-errors.png') });

    await page.fill('#lumen-name', 'Maya Ortega');
    await page.fill('#lumen-email', 'maya@example.com');
    await page.fill('#lumen-date', '2026-09-12');
    await page.selectOption('#lumen-type', 'wedding');
    await page.fill('#lumen-location', 'Cotswolds');
    await page.selectOption('#lumen-budget', '2-4k');
    await page.fill('#lumen-message', 'Looking for full-day coverage with an editorial feel for about 80 guests.');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'form-success.png') });

    // Series contact sheet
    await page.goto(`${BASE}#/series?series=portraits`, { waitUntil: 'networkidle' });
    await page.waitForSelector('.tpl-lumen-sheet');
    await page.locator('.tpl-lumen-sheet-cell').nth(1).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'series-lightbox.png') });
    await page.keyboard.press('Escape');

    // Reduced motion
    await context.close();
    const reduced = await browser.newContext({ reducedMotion: 'reduce' });
    const rpage = await reduced.newPage();
    await rpage.setViewportSize({ width: 1280, height: 900 });
    await rpage.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await rpage.waitForSelector('.tpl-lumen');
    await rpage.waitForTimeout(400);
    await rpage.screenshot({ path: path.join(outDir, 'reduced-motion-home.png') });
    await reduced.close();

    await browser.close();

    fs.writeFileSync(path.join(outDir, 'qa-log.json'), JSON.stringify({ log, count: log.length }, null, 2));
    console.log(`Wrote screenshots to ${outDir}`);
    console.log(`Issues: ${log.length}`);
    log.forEach((line) => console.log(line));
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
