/**
 * Visual QA for Butter & Bean.
 * Run: node resources/js/templates/butter-bean/qa-screenshots.mjs
 * Requires: playwright-core, local server on PORT (default 3106)
 */
import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, '../../../../storage/app/bb-qa');
const PORT = process.env.BB_PORT || 3106;
const BASE = `http://127.0.0.1:${PORT}/templates/butter-bean?preview=1`;

const WIDTHS = [375, 414, 768, 1024, 1280, 1440, 1920];
const PAGES = [
    { hash: '#/', name: 'home' },
    { hash: '#/menu', name: 'menu' },
    { hash: '#/about', name: 'about' },
    { hash: '#/catering', name: 'catering' },
    { hash: '#/contact', name: 'contact' },
];

fs.mkdirSync(OUT, { recursive: true });

function findChrome() {
    const candidates = [
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/Applications/Chromium.app/Contents/MacOS/Chromium',
        process.env.CHROME_PATH,
    ].filter(Boolean);
    return candidates.find((p) => fs.existsSync(p));
}

async function measure(page) {
    return page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
        const smallText = [];
        const bigSpace = [];
        const walk = (el) => {
            if (!el || el.nodeType !== 1) return;
            const style = getComputedStyle(el);
            if (style.display === 'none' || style.visibility === 'hidden') return;
            const fs = parseFloat(style.fontSize);
            if (el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) {
                if (fs && fs < 14 && !el.closest('.tpl-bb-footer-bottom')) {
                    smallText.push({ tag: el.tagName, fs, text: el.textContent.trim().slice(0, 40) });
                }
            }
            ['paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'marginTop', 'marginBottom', 'gap'].forEach(
                (prop) => {
                    const v = parseFloat(style[prop]);
                    if (v > 200) bigSpace.push({ tag: el.tagName, prop, v, class: el.className?.toString?.().slice(0, 60) });
                },
            );
            el.children && [...el.children].forEach(walk);
        };
        walk(document.querySelector('.tpl-bb') || document.body);

        const imgs = [...document.images].map((img) => ({
            src: img.currentSrc || img.src,
            ok: img.complete && img.naturalWidth > 0,
            alt: img.alt,
        }));

        return {
            overflow,
            scrollW: document.documentElement.scrollWidth,
            innerW: window.innerWidth,
            smallText: smallText.slice(0, 20),
            bigSpace: bigSpace.slice(0, 20),
            failedImgs: imgs.filter((i) => !i.ok),
            missingAlt: imgs.filter((i) => !i.alt && !i.src.includes('data:')),
        };
    });
}

async function main() {
    const executablePath = findChrome();
    if (!executablePath) throw new Error('Chrome not found');

    const browser = await chromium.launch({ executablePath, headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    const report = { rounds: [], consoleErrors: [], failedRequests: [] };

    page.on('console', (msg) => {
        if (msg.type() === 'error') report.consoleErrors.push(msg.text());
    });
    page.on('response', (res) => {
        if (res.status() >= 400) report.failedRequests.push({ url: res.url(), status: res.status() });
    });

    for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: width < 768 ? 812 : 900 });
        for (const p of PAGES) {
            await page.goto(`${BASE}${p.hash}`, { waitUntil: 'networkidle', timeout: 60000 });
            await page.waitForTimeout(500);
            const heroPath = path.join(OUT, `${p.name}-${width}-hero.png`);
            const fullPath = path.join(OUT, `${p.name}-${width}-full.png`);
            await page.screenshot({ path: heroPath, fullPage: false });
            await page.screenshot({ path: fullPath, fullPage: true });
            const m = await measure(page);
            report.rounds.push({ page: p.name, width, ...m });
            console.log(
                `${p.name}@${width}: overflow=${m.overflow} smallText=${m.smallText.length} bigSpace=${m.bigSpace.length} failImg=${m.failedImgs.length}`,
            );
        }
    }

    // Interaction states at 1440
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE}#/menu`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    await page.locator('.tpl-bb-menu-tab').nth(1).click();
    await page.locator('.tpl-bb-menu-row').first().hover();
    await page.screenshot({ path: path.join(OUT, 'menu-hover-float.png') });

    await page.locator('.tpl-bb-photo-card').nth(0).click();
    await page.locator('.tpl-bb-photo-grid').nth(1).locator('.tpl-bb-photo-card').nth(0).click();
    await page.locator('.tpl-bb-photo-grid').nth(2).locator('.tpl-bb-photo-card').nth(0).click();
    await page.screenshot({ path: path.join(OUT, 'builder-partial.png') });
    await page.fill('input[placeholder="Nora V."]', 'Test Guest');
    await page.click('button:has-text("Reserve pickup")');
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT, 'builder-success.png') });

    // Loyalty stamp
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.locator('.tpl-bb-loyalty-card').scrollIntoViewIfNeeded();
    await page.click('button:has-text("Stamp my card")');
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT, 'loyalty-stamp.png') });

    // Mobile menu
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.click('.tpl-bb-menu-toggle');
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(OUT, 'mobile-menu-open.png') });

    // Form errors
    await page.goto(`${BASE}#/contact`, { waitUntil: 'networkidle' });
    await page.click('button:has-text("Send message")');
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(OUT, 'contact-errors.png') });

    // Catering FAQ
    await page.goto(`${BASE}#/catering`, { waitUntil: 'networkidle' });
    await page.locator('.tpl-bb-faq-q').first().click();
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(OUT, 'catering-faq.png') });

    // Programmatic spacing/text audit at 1440 & 1920
    for (const w of [1440, 1920]) {
        await page.setViewportSize({ width: w, height: 900 });
        await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
        const m = await measure(page);
        report[`audit_${w}`] = m;
    }

    fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));
    console.log('Wrote', OUT);
    console.log('Console errors:', report.consoleErrors.length);
    console.log('Failed requests:', report.failedRequests.length);
    await browser.close();
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
