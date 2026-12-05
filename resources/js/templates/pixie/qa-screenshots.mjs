import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../../../../storage/app/pixie-qa');
fs.mkdirSync(outDir, { recursive: true });

const BASE = process.env.PIX_URL || 'http://127.0.0.1:3113/templates/pixie?preview=1';
const widths = [375, 414, 768, 1024, 1280, 1440, 1920];
const pages = [
    { hash: '#/', name: 'home' },
    { hash: '#/programs', name: 'programs' },
    { hash: '#/about', name: 'about' },
    { hash: '#/ages', name: 'ages' },
    { hash: '#/book', name: 'book' },
];

const log = [];

async function forceReveal(page) {
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-pix-reveal').forEach((el) => el.classList.add('is-in'));
    });
}

async function measureSpacing(page, label) {
    const issues = await page.evaluate(() => {
        const bad = [];
        const root = document.querySelector('.tpl-pix');
        if (!root) return ['NO ROOT'];
        root.querySelectorAll('*').forEach((el) => {
            const cs = getComputedStyle(el);
            ['paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'marginTop', 'marginBottom', 'gap'].forEach(
                (prop) => {
                    const raw = cs[prop];
                    if (!raw || raw === 'normal') return;
                    String(raw)
                        .split(' ')
                        .map((v) => parseFloat(v))
                        .filter((n) => !Number.isNaN(n))
                        .forEach((n) => {
                            if (n > 200) {
                                bad.push(
                                    `${el.tagName}.${String(el.className).slice(0, 40)} ${prop}=${n}`,
                                );
                            }
                        });
                },
            );
            const fs = parseFloat(cs.fontSize);
            if (fs && fs < 12 && el.textContent?.trim() && el.offsetParent !== null) {
                bad.push(`TINY ${el.tagName} font=${fs} "${el.textContent.trim().slice(0, 24)}"`);
            }
            if (fs && fs < 14 && fs >= 12 && el.textContent?.trim() && el.offsetParent !== null) {
                const tag = el.tagName.toLowerCase();
                if (!['small', 'sup', 'sub'].includes(tag)) {
                    // allow intentional xs labels
                }
            }
        });
        return bad.slice(0, 50);
    });
    issues.forEach((i) => log.push(`SPACING ${label}: ${i}`));
    return issues;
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
            await page.waitForTimeout(600);
            await forceReveal(page);
            await page.waitForTimeout(200);

            const overflow = await page.evaluate(
                () => document.documentElement.scrollWidth > window.innerWidth + 1,
            );
            if (overflow) {
                const sw = await page.evaluate(() => document.documentElement.scrollWidth);
                log.push(`OVERFLOW ${route.name}@${width}: scrollWidth=${sw}`);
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

    // Interactions @ 1440
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await forceReveal(page);

    // Age filter states
    await page.getByRole('tab', { name: 'Ages 2–4' }).click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, 'sig-age-2-4.png') });
    await page.getByRole('tab', { name: 'Ages 12+' }).click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, 'sig-age-12.png') });
    await page.getByRole('tab', { name: 'All ages' }).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'sig-age-all.png') });

    // Star hunt progress
    const stars = page.locator('.tpl-pix-hidden-star:not(.is-found)');
    const count = await stars.count();
    for (let i = 0; i < Math.min(count, 3); i++) {
        await stars.nth(0).click({ force: true });
        await page.waitForTimeout(250);
    }
    await page.locator('.tpl-pix-star-meter').scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(outDir, 'sig-stars-partial.png') });

    // Collect remaining
    let guard = 0;
    while ((await page.locator('.tpl-pix-hidden-star:not(.is-found)').count()) > 0 && guard < 10) {
        await page.locator('.tpl-pix-hidden-star:not(.is-found)').first().click({ force: true });
        await page.waitForTimeout(200);
        guard++;
    }
    await page.locator('.tpl-pix-star-meter').scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(outDir, 'sig-stars-complete.png') });

    // Mobile menu
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.locator('.tpl-pix-menu-toggle').click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'mobile-menu-open.png') });

    // FAQ + booking
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await forceReveal(page);
    await page.getByRole('button', { name: 'What languages do you teach?' }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'faq-open.png') });

    await page.goto(`${BASE}#/book`, { waitUntil: 'networkidle' });
    await forceReveal(page);
    await page.getByRole('button', { name: 'Request free trial' }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'book-errors.png') });

    await page.fill('#pix-parent', 'Marta Klein');
    await page.fill('#pix-email', 'marta@example.com');
    await page.fill('#pix-phone', '+31612345678');
    await page.fill('#pix-child', 'Lina');
    await page.fill('#pix-coupon', 'PIXIE-STAR-TRIAL');
    await page.getByRole('button', { name: 'Request free trial' }).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'book-success.png') });

    // Hover card
    await page.goto(`${BASE}#/programs`, { waitUntil: 'networkidle' });
    await forceReveal(page);
    const card = page.locator('.tpl-pix-program-card').first();
    await card.hover();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'program-hover.png') });

    // Thumb hero
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    await page.screenshot({
        path: path.join(outDir, 'thumb-hero.png'),
        clip: { x: 0, y: 0, width: 1440, height: 900 },
    });

    // Reduced motion
    await context.close();
    const rm = await browser.newContext({ reducedMotion: 'reduce' });
    const rp = await rm.newPage();
    await rp.setViewportSize({ width: 1280, height: 800 });
    await rp.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await rp.waitForTimeout(400);
    await rp.screenshot({ path: path.join(outDir, 'reduced-motion-home.png') });
    await rm.close();

    fs.writeFileSync(path.join(outDir, 'qa-log.json'), JSON.stringify(log, null, 2));
    console.log('QA done. Issues:', log.length);
    log.slice(0, 80).forEach((l) => console.log(l));
    await browser.close();
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
