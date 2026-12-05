/**
 * Visual QA for Wagz.
 * Run: node resources/js/templates/wagz/qa-screenshots.mjs
 * Requires: playwright-core, local server on PORT (default 3115)
 */
import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../../../../storage/app/wagz-qa');
fs.mkdirSync(outDir, { recursive: true });

const BASE = process.env.WAGZ_URL || 'http://127.0.0.1:3115/templates/wagz?preview=1';
const widths = [375, 414, 768, 1024, 1280, 1440, 1920];
const pages = [
    { hash: '#/', name: 'home' },
    { hash: '#/services', name: 'services' },
    { hash: '#/about', name: 'about' },
    { hash: '#/packages', name: 'packages' },
    { hash: '#/book', name: 'book' },
];

const log = [];

async function measureSpacing(page) {
    return page.evaluate(() => {
        const tooBig = [];
        const tooSmall = [];
        const all = document.querySelectorAll('.tpl-wagz *');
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
                const legal = el.closest('.tpl-wagz-footer-bottom');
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
    page.on('response', (res) => {
        if (res.status() >= 400) log.push(`HTTP ${res.status()}: ${res.url()}`);
    });

    for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        for (const route of pages) {
            const url = `${BASE}${route.hash}`;
            await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
            await page.waitForTimeout(900);
            await page.evaluate(() => {
                document.querySelectorAll('.tpl-wagz-reveal').forEach((el) => el.classList.add('is-in'));
            });

            const heroPath = path.join(outDir, `${route.name}-${width}-hero.png`);
            await page.screenshot({ path: heroPath, fullPage: false });

            const fullPath = path.join(outDir, `${route.name}-${width}-full.png`);
            await page.screenshot({ path: fullPath, fullPage: true });

            const metrics = await measureSpacing(page);
            log.push(
                `[${route.name} @ ${width}] overflow=${metrics.overflow} sw=${metrics.scrollWidth} iw=${metrics.innerWidth} tooBig=${metrics.tooBig.length} tooSmall=${metrics.tooSmall.length}`,
            );
            if (metrics.tooBig.length) log.push(JSON.stringify(metrics.tooBig.slice(0, 5)));
            if (metrics.tooSmall.length) log.push(JSON.stringify(metrics.tooSmall.slice(0, 5)));
            fs.writeFileSync(path.join(outDir, 'qa-log.txt'), log.join('\n'));
        }
    }

    // Interaction captures at 1440
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);

    // Pop a bubble
    const bubble = page.locator('.tpl-wagz-bubble').first();
    if (await bubble.count()) {
        await bubble.click({ force: true });
        await page.waitForTimeout(200);
        await page.screenshot({ path: path.join(outDir, 'interact-bubble-pop.png') });
    }

    // Mobile menu at 375
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    await page.locator('.tpl-wagz-menu-toggle').click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'interact-mobile-menu.png') });

    // Calculator states
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE}#/packages`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, 'calc-state-1-default.png'), fullPage: true });

    await page.locator('.tpl-wagz-calc-pet').nth(1).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'calc-state-2-cat.png'), fullPage: true });

    await page.locator('.tpl-wagz-calc-pet').nth(0).click();
    await page.getByRole('radio', { name: /Giant/i }).click();
    await page.getByRole('radio', { name: /Double coat/i }).click();
    await page.getByRole('radio', { name: /Spa Day/i }).click();
    await page.locator('.tpl-wagz-calc-addon', { hasText: 'De-shedding' }).click();
    await page.locator('.tpl-wagz-calc-addon', { hasText: 'Nail trim' }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'calc-state-3-loaded.png'), fullPage: true });

    // Form error + success
    await page.goto(`${BASE}#/book`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    await page.getByRole('button', { name: /Request appointment/i }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'form-error.png'), fullPage: true });

    await page.fill('input[name="owner"]', 'Mara Test');
    await page.fill('input[name="email"]', 'mara@example.com');
    await page.fill('input[name="phone"]', '+31 6 1234 5678');
    await page.fill('input[name="petName"]', 'Bean');
    await page.fill('input[name="breed"]', 'Cavapoo');
    await page.selectOption('select[name="size"]', 'Small');
    await page.locator('input[name="temperament"][value="curious"]').check({ force: true });
    await page.selectOption('select[name="package"]', 'full');
    await page.fill('input[name="preferred"]', '2026-12-20');
    await page.getByRole('button', { name: /Request appointment/i }).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'form-success.png'), fullPage: true });

    // FAQ open
    await page.goto(`${BASE}#/services`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    await page.locator('.tpl-wagz-faq-item button').first().click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'faq-open.png'), fullPage: false });

    fs.writeFileSync(path.join(outDir, 'qa-log.txt'), log.join('\n'));
    console.log(log.join('\n'));
    await browser.close();
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
