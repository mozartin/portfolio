import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../../../../storage/app/clara-qa');
fs.mkdirSync(outDir, { recursive: true });

const BASE = process.env.CLARA_URL || 'http://127.0.0.1:3105/templates/clara?preview=1';
const widths = [375, 414, 768, 1024, 1280, 1440, 1920];
const pages = [
    { hash: '#/', name: 'home' },
    { hash: '#/treatments', name: 'treatments' },
    { hash: '#/about', name: 'about' },
    { hash: '#/smile-studio', name: 'smile-studio' },
    { hash: '#/book', name: 'book' },
];

const log = [];

async function measureSpacing(page) {
    return page.evaluate(() => {
        const tooBig = [];
        const tooSmall = [];
        const all = document.querySelectorAll('.tpl-clara *');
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
                        tooBig.push({
                            tag: el.tagName.toLowerCase(),
                            class: el.className?.toString?.().slice(0, 80),
                            prop,
                            value: n,
                        });
                    }
                }
            }
            const fs = parseFloat(cs.fontSize);
            if (fs && fs < 14 && el.textContent?.trim()) {
                const legal = el.closest('.tpl-clara-footer-bottom');
                if (!legal || fs < 12) {
                    tooSmall.push({
                        tag: el.tagName.toLowerCase(),
                        class: el.className?.toString?.().slice(0, 80),
                        fontSize: fs,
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
            await page.waitForTimeout(700);
            await page.evaluate(() => {
                document.querySelectorAll('.tpl-clara-reveal').forEach((el) => el.classList.add('is-in'));
                document.querySelectorAll('.tpl-clara-counter-value').forEach((el) => {
                    const label = el.parentElement?.querySelector('.tpl-clara-counter-label')?.textContent || '';
                    if (label.includes('Patients')) el.textContent = '4,200+';
                    if (label.includes('Years')) el.textContent = '12';
                    if (label.includes('rating')) el.textContent = '4.9';
                });
            });
            await page.waitForTimeout(200);

            const metrics = await measureSpacing(page);
            if (metrics.overflow) {
                log.push(`OVERFLOW ${route.name}@${width} scrollWidth=${metrics.scrollWidth}`);
            }
            if (metrics.tooBig.length && (width === 1440 || width === 1920)) {
                log.push(`SPACING>${200} ${route.name}@${width}: ${JSON.stringify(metrics.tooBig.slice(0, 5))}`);
            }
            if (metrics.tooSmall.length && (width === 1440 || width === 1920)) {
                log.push(`FONT<14 ${route.name}@${width}: ${JSON.stringify(metrics.tooSmall.slice(0, 5))}`);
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
    await page.locator('button[aria-label="Close menu"]').click({ force: true });
    await page.waitForTimeout(200);

    // Smile Studio interactions
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${BASE}#/smile-studio`, { waitUntil: 'networkidle' });
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-clara-reveal').forEach((el) => el.classList.add('is-in'));
    });
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'studio-default.png'), fullPage: true });

    const swatches = page.locator('.tpl-clara-swatch');
    const swatchCount = await swatches.count();
    for (let i = 0; i < Math.min(swatchCount, 4); i += 1) {
        await swatches.nth(i).click();
        await page.waitForTimeout(500);
        await page.locator('.tpl-clara-shade').screenshot({
            path: path.join(outDir, `shade-state-${i}.png`),
        });
    }

    const chips = page.locator('.tpl-clara-chip');
    const chipCount = await chips.count();
    for (let i = 0; i < Math.min(chipCount, 4); i += 1) {
        await chips.nth(i).click();
        await page.waitForTimeout(300);
        await page.locator('.tpl-clara-finder').screenshot({
            path: path.join(outDir, `finder-state-${i}.png`),
        });
    }

    // Before/after drag states
    const compare = page.locator('.tpl-clara-compare');
    const box = await compare.boundingBox();
    if (box) {
        await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.5);
        await page.mouse.down();
        await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.5);
        await page.waitForTimeout(100);
        await compare.screenshot({ path: path.join(outDir, 'compare-30.png') });
        await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * 0.5);
        await page.waitForTimeout(100);
        await compare.screenshot({ path: path.join(outDir, 'compare-70.png') });
        await page.mouse.up();
    }

    // Booking form error + success
    await page.goto(`${BASE}#/book`, { waitUntil: 'networkidle' });
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-clara-reveal').forEach((el) => el.classList.add('is-in'));
    });
    await page.click('button[type="submit"]');
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'book-errors.png'), fullPage: false });

    await page.fill('#clara-name', 'Anna de Vries');
    await page.fill('#clara-email', 'anna@example.com');
    await page.fill('#clara-phone', '+31612345678');
    await page.selectOption('#clara-service', 'whitening');
    await page.locator('.tpl-clara-slot').first().click();
    await page.click('button[type="submit"]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, 'book-success.png'), fullPage: false });

    // Treatments accordion
    await page.goto(`${BASE}#/treatments`, { waitUntil: 'networkidle' });
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-clara-reveal').forEach((el) => el.classList.add('is-in'));
    });
    await page.locator('.tpl-clara-treatment-head').nth(2).click();
    await page.waitForTimeout(300);
    await page.locator('.tpl-clara-faq summary').first().click();
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(outDir, 'treatments-open.png'), fullPage: false });

    // Hover button
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.locator('.tpl-clara-btn-primary').first().hover();
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(outDir, 'home-btn-hover.png'), fullPage: false });

    fs.writeFileSync(path.join(outDir, 'qa-log.json'), JSON.stringify(log, null, 2));
    console.log('QA complete. Issues:', log.length);
    console.log(log.join('\n') || 'No issues logged.');
    await browser.close();
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
