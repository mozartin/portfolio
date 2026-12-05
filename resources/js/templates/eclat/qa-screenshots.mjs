import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../../../../storage/app/eclat-qa');
fs.mkdirSync(outDir, { recursive: true });

const BASE = process.env.ECLAT_URL || 'http://127.0.0.1:3114/templates/eclat?preview=1';
const widths = [375, 414, 768, 1024, 1280, 1440, 1920];
const pages = [
    { hash: '#/', name: 'home' },
    { hash: '#/treatments', name: 'treatments' },
    { hash: '#/about', name: 'about' },
    { hash: '#/skin-ritual', name: 'skin-ritual' },
    { hash: '#/book', name: 'book' },
];

const log = [];

async function measureSpacing(page) {
    return page.evaluate(() => {
        const tooBig = [];
        const tooSmall = [];
        const all = document.querySelectorAll('.tpl-eclat *');
        for (const el of all) {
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
                const raw = cs[prop];
                if (!raw || raw === 'normal') continue;
                const nums = String(raw)
                    .split(' ')
                    .map((v) => parseFloat(v))
                    .filter((n) => !Number.isNaN(n));
                for (const n of nums) {
                    if (n > 200) {
                        tooBig.push({
                            tag: el.tagName.toLowerCase(),
                            class: el.className?.toString?.().slice(0, 80),
                            prop,
                            value: n,
                        });
                    }
                }
            }
            const fsSize = parseFloat(cs.fontSize);
            if (fsSize && fsSize < 14 && el.textContent?.trim()) {
                const legal = el.closest('.tpl-eclat-footer-bottom');
                if (!legal || fsSize < 12) {
                    tooSmall.push({
                        tag: el.tagName.toLowerCase(),
                        class: el.className?.toString?.().slice(0, 80),
                        fontSize: fsSize,
                        text: el.textContent.trim().slice(0, 40),
                    });
                }
            }
        }
        return {
            overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            tooBig: tooBig.slice(0, 20),
            tooSmall: tooSmall.slice(0, 20),
        };
    });
}

async function forceReveal(page) {
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-eclat-reveal').forEach((el) => el.classList.add('is-in'));
    });
}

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
            await page.waitForTimeout(800);
            await forceReveal(page);
            await page.waitForTimeout(200);

            const metrics = await measureSpacing(page);
            if (metrics.overflow) {
                log.push(`OVERFLOW ${route.name}@${width} scrollWidth=${metrics.scrollWidth}`);
            }
            if (metrics.tooBig.length && (width === 1440 || width === 1920)) {
                log.push(`SPACING>200 ${route.name}@${width}: ${JSON.stringify(metrics.tooBig.slice(0, 5))}`);
            }
            if (metrics.tooSmall.length && (width === 1440 || width === 1920)) {
                log.push(`FONT<14 ${route.name}@${width}: ${JSON.stringify(metrics.tooSmall.slice(0, 5))}`);
            }

            await page.screenshot({
                path: path.join(outDir, `${route.name}-${width}-hero.png`),
                fullPage: false,
            });
            if ([375, 768, 1280, 1440, 1920].includes(width)) {
                await page.screenshot({
                    path: path.join(outDir, `${route.name}-${width}-full.png`),
                    fullPage: true,
                });
            }
        }
    }

    // Mobile menu
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.click('button[aria-label="Open menu"]');
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(outDir, 'mobile-menu-open.png') });
    await page.locator('button[aria-label="Close menu"]').click({ force: true });

    // Skin ritual quiz states
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${BASE}#/skin-ritual`, { waitUntil: 'networkidle' });
    await forceReveal(page);
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'quiz-step1.png'), fullPage: false });

    await page.locator('.tpl-eclat-quiz-option').nth(2).click();
    await page.locator('button:has-text("Continue")').click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'quiz-step2.png'), fullPage: false });

    await page.locator('.tpl-eclat-quiz-option').first().click();
    await page.locator('button:has-text("Continue")').click();
    await page.locator('.tpl-eclat-quiz-option').nth(1).click();
    await page.locator('button:has-text("Continue")').click();
    await page.locator('.tpl-eclat-quiz-option').first().click();
    await page.locator('button:has-text("Reveal ritual")').click();
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(outDir, 'quiz-result-card.png'), fullPage: true });

    // Before/after
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await forceReveal(page);
    const compare = page.locator('.tpl-eclat-compare').first();
    await compare.scrollIntoViewIfNeeded();
    const box = await compare.boundingBox();
    if (box) {
        await page.mouse.move(box.x + box.width * 0.25, box.y + box.height * 0.5);
        await page.mouse.down();
        await page.waitForTimeout(80);
        await compare.screenshot({ path: path.join(outDir, 'compare-25.png') });
        await page.mouse.move(box.x + box.width * 0.75, box.y + box.height * 0.5);
        await page.waitForTimeout(80);
        await compare.screenshot({ path: path.join(outDir, 'compare-75.png') });
        await page.mouse.up();
    }

    // Booking error + success
    await page.goto(`${BASE}#/book`, { waitUntil: 'networkidle' });
    await forceReveal(page);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'book-errors.png'), fullPage: false });

    await page.fill('#eclat-name', 'Camille Renard');
    await page.fill('#eclat-email', 'camille@example.com');
    await page.fill('#eclat-phone', '+31612345678');
    await page.selectOption('#eclat-service', 'glow');
    await page.selectOption('#eclat-slot', 'Tue · 10:30');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, 'book-success.png'), fullPage: false });

    // Treatments open
    await page.goto(`${BASE}#/treatments`, { waitUntil: 'networkidle' });
    await forceReveal(page);
    await page.locator('.tpl-eclat-treatment-head').nth(2).click();
    await page.waitForTimeout(300);
    await page.locator('.tpl-eclat-faq summary').first().click();
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(outDir, 'treatments-open.png'), fullPage: false });

    // Hero animation frames
    await page.goto(`${BASE}#/`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(50);
    await page.screenshot({ path: path.join(outDir, 'hero-anim-0.png'), fullPage: false });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'hero-anim-300.png'), fullPage: false });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, 'hero-anim-800.png'), fullPage: false });

    // Thumb crop of hero
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1200);
    await page.screenshot({
        path: path.resolve(__dirname, '../../../../public/images/templates/eclat/thumb.jpg'),
        fullPage: false,
        type: 'jpeg',
        quality: 84,
    });

    fs.writeFileSync(path.join(outDir, 'qa-log.json'), JSON.stringify(log, null, 2));
    console.log('QA complete. Issues:', log.length);
    console.log(log.join('\n') || 'No issues logged.');
    await browser.close();
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
