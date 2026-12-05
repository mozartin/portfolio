import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, '../../../../storage/app/skela-qa');
const BASE = process.env.SKELA_URL || 'http://127.0.0.1:3117/templates/skela?preview=1';
const WIDTHS = [375, 414, 768, 1024, 1280, 1440, 1920];
const PAGES = [
    ['home', '#/'],
    ['diensten', '#/diensten'],
    ['kozijnen', '#/diensten/aluminium-kozijnen'],
    ['vliesgevels', '#/diensten/aluminium-vliesgevels'],
    ['hsb', '#/diensten/hsb-elementen'],
    ['glasdaken', '#/diensten/glasdaken'],
    ['projecten', '#/projecten'],
    ['project', '#/projecten/vliesgevel-utiliteit'],
    ['over-ons', '#/over-ons'],
    ['contact', '#/contact'],
    ['offerte', '#/offerte'],
];

fs.mkdirSync(OUT, { recursive: true });

function chromePath() {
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
        const small = [];
        const big = [];
        document.querySelectorAll('.tpl-skela *').forEach((el) => {
            const s = getComputedStyle(el);
            const fs = parseFloat(s.fontSize);
            const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
            if (hasText && fs < 12.5 && s.display !== 'none' && s.visibility !== 'hidden') {
                small.push({ cls: String(el.className).slice(0, 48), fs });
            }
            ['paddingTop', 'paddingBottom', 'marginTop', 'marginBottom', 'gap'].forEach((prop) => {
                const v = parseFloat(s[prop]);
                if (v > 200) big.push({ cls: String(el.className).slice(0, 48), prop, v });
            });
        });
        const broken = [...document.images]
            .filter((img) => img.getBoundingClientRect().top < window.innerHeight * 2)
            .filter((img) => img.complete && img.naturalWidth === 0)
            .map((img) => img.src);
        return { overflow, small: small.slice(0, 15), big: big.slice(0, 15), broken };
    });
}

const browser = await chromium.launch({
    executablePath: chromePath(),
    headless: true,
});
const context = await browser.newContext();
const page = await context.newPage();
const log = [];

for (const [name, hash] of PAGES) {
    for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: width < 768 ? 812 : 900 });
        await page.goto(`${BASE}${hash}`, { waitUntil: 'networkidle', timeout: 60000 });
        await page.waitForTimeout(700);
        const hero = path.join(OUT, `${name}-${width}-hero.png`);
        await page.screenshot({ path: hero, fullPage: false });
        if ([375, 768, 1440, 1920].includes(width)) {
            await page.screenshot({
                path: path.join(OUT, `${name}-${width}-full.png`),
                fullPage: true,
            });
        }
        const metrics = await measure(page);
        log.push({ name, width, ...metrics });
        console.log(name, width, metrics.overflow ? 'OVERFLOW' : 'ok', metrics.broken.length, 'broken');
    }
}

// interactions @1440
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
await page.waitForTimeout(1200);
await page.screenshot({ path: path.join(OUT, 'interact-hero-done.png') });

await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
await page.setViewportSize({ width: 375, height: 812 });
await page.click('.tpl-skela-menu-toggle');
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(OUT, 'interact-mobile-menu.png') });

await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(`${BASE}#/offerte`, { waitUntil: 'networkidle' });
await page.click('button.tpl-skela-btn-primary');
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(OUT, 'interact-form-error.png') });
await page.click('text=Aluminium kozijnen');
await page.click('button.tpl-skela-btn-primary');
await page.click('text=Nieuwbouw');
await page.click('button.tpl-skela-btn-primary');
await page.fill('#skela-size', '120 kozijnen');
await page.click('button.tpl-skela-btn-primary');
await page.fill('#skela-planning', 'Q3 2026');
await page.click('button.tpl-skela-btn-primary');
await page.fill('#skela-name', 'Test Aanvrager');
await page.fill('#skela-email', 'test@example.com');
await page.click('button.tpl-skela-btn-primary');
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(OUT, 'interact-form-success.png') });

await page.goto(`${BASE}#/projecten`, { waitUntil: 'networkidle' });
const row = page.locator('.tpl-skela-project-row').first();
const box = await row.boundingBox();
if (box) {
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(OUT, 'interact-project-float.png') });
}

fs.writeFileSync(path.join(OUT, 'qa-log.json'), JSON.stringify(log, null, 2));
await browser.close();
console.log('QA done →', OUT);
