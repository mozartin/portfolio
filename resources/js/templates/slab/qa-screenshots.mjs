import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../../../../storage/app/slab-qa');
fs.mkdirSync(outDir, { recursive: true });

const BASE = process.env.SLAB_URL || 'http://127.0.0.1:3111/templates/slab?preview=1';
const widths = [375, 414, 768, 1024, 1280, 1440, 1920];
const pages = [
    { hash: '#/', name: 'home' },
    { hash: '#/services', name: 'services' },
    { hash: '#/studio', name: 'studio' },
    { hash: '#/projects', name: 'projects' },
    { hash: '#/projects/canal-house', name: 'case-canal' },
    { hash: '#/projects/atelier-loft', name: 'case-atelier' },
    { hash: '#/projects/harbour-flat', name: 'case-harbour' },
    { hash: '#/brief', name: 'brief' },
];

const log = [];

async function measureSpacing(page) {
    return page.evaluate(() => {
        const tooBig = [];
        const tooSmall = [];
        const all = document.querySelectorAll('.tpl-slab *');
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
                const legal = el.closest('.tpl-slab-footer-bottom');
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
            tooBig: tooBig.slice(0, 30),
            tooSmall: tooSmall.slice(0, 30),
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
                document.querySelectorAll('.tpl-slab-reveal').forEach((el) => el.classList.add('is-in'));
            });

            const heroPath = path.join(outDir, `${route.name}-${width}-hero.png`);
            await page.screenshot({ path: heroPath, fullPage: false });

            if ([375, 768, 1280, 1440, 1920].includes(width)) {
                const fullPath = path.join(outDir, `${route.name}-${width}-full.png`);
                await page.screenshot({ path: fullPath, fullPage: true });
            }

            if ([1440, 1920, 375].includes(width)) {
                const metrics = await measureSpacing(page);
                log.push({ route: route.name, width, metrics });
                if (metrics.overflow) {
                    log.push(`OVERFLOW ${route.name}@${width}: ${metrics.scrollWidth}>${metrics.innerWidth}`);
                }
                if (metrics.tooBig.length) {
                    log.push(`TOO BIG ${route.name}@${width}: ${JSON.stringify(metrics.tooBig.slice(0, 5))}`);
                }
                if (metrics.tooSmall.length) {
                    log.push(`TOO SMALL ${route.name}@${width}: ${JSON.stringify(metrics.tooSmall.slice(0, 5))}`);
                }
            }
        }
    }

    // Interaction captures at 1280
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-slab-reveal').forEach((el) => el.classList.add('is-in'));
        document.getElementById('showcase')?.scrollIntoView();
    });
    await page.waitForTimeout(400);
    const pin = page.locator('.tpl-slab-pin').first();
    await pin.hover();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'interact-hotspot-hover.png') });
    await pin.click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'interact-hotspot-open.png') });

    await page.goto(`${BASE}#/projects`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-slab-reveal').forEach((el) => el.classList.add('is-in'));
    });
    const row = page.locator('.tpl-slab-index-row').first();
    await row.hover({ position: { x: 200, y: 20 } });
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'interact-index-float.png') });

    await page.goto(`${BASE}#/projects/canal-house`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-slab-reveal').forEach((el) => el.classList.add('is-in'));
        document.querySelector('.tpl-slab-compare')?.scrollIntoView({ block: 'center' });
    });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'interact-before-after.png') });
    const swatch = page.locator('.tpl-slab-swatch').nth(2);
    await swatch.scrollIntoViewIfNeeded();
    await swatch.hover();
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(outDir, 'interact-materials.png') });

    await page.goto(`${BASE}#/brief`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    await page.locator('button[type="submit"]').click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'interact-form-error.png') });

    await page.fill('input[name="name"]', 'Iris Client');
    await page.fill('input[name="email"]', 'iris@example.com');
    await page.selectOption('select[name="type"]', 'apartment');
    await page.selectOption('select[name="area"]', '80-150');
    await page.selectOption('select[name="budget"]', '100-250');
    await page.locator('input[name="timeline"][value="3-months"]').check();
    await page.fill(
        'textarea[name="message"]',
        'Canal-side apartment needing a full gut renovation with oak joinery and concrete party wall.',
    );
    await page.locator('button[type="submit"]').click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'interact-form-success.png') });

    // Mobile menu
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    await page.locator('.tpl-slab-menu-toggle').click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, 'interact-mobile-menu.png') });

    // Hero thumbnail candidate
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-slab-reveal').forEach((el) => el.classList.add('is-in'));
    });
    await page.screenshot({
        path: path.join(outDir, 'thumb-hero.png'),
        clip: { x: 0, y: 0, width: 1440, height: 900 },
    });

    fs.writeFileSync(path.join(outDir, 'qa-log.json'), JSON.stringify(log, null, 2));
    console.log('Done. Log entries:', log.length);
    console.log(log.filter((x) => typeof x === 'string').join('\n'));
    await browser.close();
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
