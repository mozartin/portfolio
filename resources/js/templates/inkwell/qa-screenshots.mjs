import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../../../../storage/app/inkwell-qa');
fs.mkdirSync(outDir, { recursive: true });

const BASE = process.env.INK_URL || 'http://127.0.0.1:3112/templates/inkwell?preview=1';
const widths = [375, 414, 768, 1024, 1280, 1440, 1920];
const pages = [
    { hash: '#/', name: 'home' },
    { hash: '#/services', name: 'services' },
    { hash: '#/about', name: 'about' },
    { hash: '#/artists', name: 'artists' },
    { hash: '#/book', name: 'book' },
];

const log = [];

async function measureSpacing(page, label) {
    const issues = await page.evaluate(() => {
        const bad = [];
        const all = document.querySelectorAll('.tpl-ink *');
        all.forEach((el) => {
            const cs = getComputedStyle(el);
            ['paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'marginTop', 'marginBottom', 'gap'].forEach(
                (prop) => {
                    const raw = cs[prop];
                    if (!raw || raw === 'normal') return;
                    const nums = String(raw)
                        .split(' ')
                        .map((v) => parseFloat(v))
                        .filter((n) => !Number.isNaN(n));
                    nums.forEach((n) => {
                        if (n > 200) bad.push(`${el.tagName}.${el.className?.toString?.().slice(0, 40)} ${prop}=${n}`);
                    });
                },
            );
            const fs = parseFloat(cs.fontSize);
            if (fs && fs < 12 && el.textContent?.trim()) {
                bad.push(`TINY ${el.tagName} font=${fs} "${el.textContent.trim().slice(0, 24)}"`);
            }
        });
        return bad.slice(0, 40);
    });
    issues.forEach((i) => log.push(`SPACING ${label}: ${i}`));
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
            await page.goto(`${BASE}${route.hash}`, { waitUntil: 'networkidle', timeout: 90000 });
            await page.waitForTimeout(700);
            await page.evaluate(() => {
                document.querySelectorAll('.tpl-ink-reveal, .tpl-ink-wipe').forEach((el) => el.classList.add('is-in'));
            });
            await page.waitForTimeout(250);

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

            if (width === 1440 || width === 1920) {
                await measureSpacing(page, `${route.name}@${width}`);
            }
        }
    }

    // Mobile menu
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.click('button[aria-label="Open menu"]');
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'mobile-menu-open.png') });

    // Flash / artists interactions
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${BASE}#/artists`, { waitUntil: 'networkidle' });
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-ink-reveal, .tpl-ink-wipe').forEach((el) => el.classList.add('is-in'));
    });
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'artists-flash-default.png'), fullPage: false });

    const chips = page.locator('.tpl-ink-chip');
    if ((await chips.count()) > 2) {
        await chips.nth(2).click();
        await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(outDir, 'artists-filter-fineline.png') });
    }

    const sticker = page.locator('.tpl-ink-sticker').first();
    if (await sticker.count()) {
        await sticker.hover();
        await page.waitForTimeout(600);
        await page.screenshot({ path: path.join(outDir, 'flash-hover-flip.png') });
    }

    // Booking flow
    await page.goto(`${BASE}#/book`, { waitUntil: 'networkidle' });
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-ink-reveal').forEach((el) => el.classList.add('is-in'));
    });
    await page.waitForTimeout(300);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'book-errors.png'), fullPage: true });

    await page.fill('#ink-name', 'Ava Mercer');
    await page.fill('#ink-email', 'ava@example.com');
    await page.fill('#ink-phone', '+447700900123');
    await page.selectOption('#ink-service', 'flash');
    await page.waitForTimeout(200);
    await page.selectOption('#ink-flash', { index: 1 });
    await page.selectOption('#ink-slot', { index: 1 });
    await page.locator('.tpl-ink-place-card').nth(2).click();
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(outDir, 'book-filled.png'), fullPage: true });
    await page.click('button[type="submit"]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, 'book-success.png'), fullPage: false });

    // FAQ open
    await page.goto(`${BASE}#/services`, { waitUntil: 'networkidle' });
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-ink-reveal').forEach((el) => el.classList.add('is-in'));
    });
    const faq = page.locator('.tpl-ink-faq details').first();
    await faq.scrollIntoViewIfNeeded();
    await faq.locator('summary').click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'faq-open.png') });

    // Ink wipe animation frames
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-ink-wipe').forEach((el) => el.classList.remove('is-in'));
        document.querySelectorAll('.tpl-ink-reveal').forEach((el) => el.classList.add('is-in'));
    });
    await page.locator('.tpl-ink-wipe').first().scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(outDir, 'wipe-0ms.png') });
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-ink-wipe').forEach((el) => el.classList.add('is-in'));
    });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'wipe-300ms.png') });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, 'wipe-800ms.png') });

    // Reduced motion
    await context.close();
    const reduced = await browser.newContext({ reducedMotion: 'reduce' });
    const rp = await reduced.newPage();
    await rp.setViewportSize({ width: 1280, height: 900 });
    await rp.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await rp.waitForTimeout(500);
    await rp.screenshot({ path: path.join(outDir, 'reduced-motion-home.png') });
    await reduced.close();

    fs.writeFileSync(path.join(outDir, 'qa-log.json'), JSON.stringify(log, null, 2));
    console.log('QA complete. Issues:', log.length);
    log.slice(0, 80).forEach((l) => console.log(l));
    await browser.close();
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
