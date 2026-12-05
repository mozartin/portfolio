import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../../../../storage/app/meridian-qa');
const BASE = process.env.MERIDIAN_URL || 'http://127.0.0.1:3110/templates/meridian?preview=1';
const thumbDir = path.resolve(__dirname, '../../../../public/images/templates/meridian');

async function forceVisible(page) {
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-meridian-reveal').forEach((el) => el.classList.add('is-in'));
        document.querySelectorAll('.tpl-meridian-redact-bar').forEach((el) => el.classList.add('is-revealed'));
        document.querySelectorAll('.tpl-meridian-stamp').forEach((el) => el.classList.add('is-in'));
        document.querySelectorAll('.tpl-meridian-counter-value').forEach((el) => {
            const label = el.parentElement?.querySelector('.tpl-meridian-counter-label')?.textContent || '';
            if (label.includes('Matters')) el.textContent = '340+';
            if (label.includes('Resolved')) el.textContent = '78%';
            if (label.includes('Years')) el.textContent = '18';
            if (label.includes('recoveries')) el.textContent = '€92M';
        });
    });
}

async function measure(page) {
    return page.evaluate(() => {
        const tooBig = [];
        const tooSmall = [];
        document.querySelectorAll('.tpl-meridian *').forEach((el) => {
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
                const n = parseFloat(cs[prop]);
                if (!Number.isNaN(n) && n > 200) {
                    tooBig.push({
                        class: String(el.className).slice(0, 60),
                        prop,
                        value: n,
                    });
                }
            }
            const fs = parseFloat(cs.fontSize);
            if (fs && fs < 14 && el.textContent?.trim()) {
                if (!el.closest('.tpl-meridian-footer-bottom') || fs < 12) {
                    tooSmall.push({
                        class: String(el.className).slice(0, 60),
                        fontSize: fs,
                        text: el.textContent.trim().slice(0, 30),
                    });
                }
            }
        });
        return {
            overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
            tooBig: tooBig.slice(0, 15),
            tooSmall: tooSmall.slice(0, 15),
            ghost: (() => {
                const a = document.querySelector('.tpl-meridian-btn-ghost');
                return a ? getComputedStyle(a).color : null;
            })(),
        };
    });
}

const report = { issues: [], notes: [] };

async function main() {
    const browser = await chromium.launch({ channel: 'chrome', headless: true });
    const page = await browser.newPage();
    const consoleErrors = [];
    page.on('console', (m) => {
        if (m.type() === 'error') consoleErrors.push(m.text());
    });
    page.on('pageerror', (e) => consoleErrors.push(e.message));

    // Round 2 focused visuals
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE}#/practice`, { waitUntil: 'networkidle' });
    await forceVisible(page);
    await page.locator('.tpl-meridian-results-grid').scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(outDir, 'r2b-stamps.png') });

    await page.goto(`${BASE}#/consult`, { waitUntil: 'networkidle' });
    await forceVisible(page);
    // triage to outcome
    await page.locator('#triage').scrollIntoViewIfNeeded();
    await page.click('text=An active or looming dispute');
    await page.click('text=Continue');
    await page.click('text=Over €500,000 or mission-critical IP / control');
    await page.click('text=Continue');
    await page.click('text=This week — deadlines or pressure');
    await page.click('text=Continue');
    await page.click('text=Yes — seeking a second opinion');
    await page.click('text=See next step');
    await page.waitForTimeout(400);
    await page.locator('.tpl-meridian-outcome').screenshot({
        path: path.join(outDir, 'r2b-outcome-card.png'),
    });

    // form success
    await page.locator('.tpl-meridian-form, .tpl-meridian-success').first().scrollIntoViewIfNeeded();
    await page.fill('#meridian-name', 'Helena de Vries');
    await page.fill('#meridian-email', 'helena@example.com');
    await page.fill('#meridian-phone', '+31 20 555 0100');
    await page.selectOption('#meridian-topic', 'commercial');
    await page.click('button.tpl-meridian-slot >> nth=1');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(400);
    await page.locator('.tpl-meridian-success').screenshot({
        path: path.join(outDir, 'r2b-form-success.png'),
    });

    // folders states
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await forceVisible(page);
    await page.locator('.tpl-meridian-folders').scrollIntoViewIfNeeded();
    await page.click('role=tab[name="Shareholder"]');
    await page.waitForTimeout(350);
    await page.locator('.tpl-meridian-folders').screenshot({
        path: path.join(outDir, 'r2b-folder-shareholder.png'),
    });
    await page.click('role=tab[name="Regulatory"]');
    await page.waitForTimeout(350);
    await page.locator('.tpl-meridian-folders').screenshot({
        path: path.join(outDir, 'r2b-folder-regulatory.png'),
    });
    await page.click('role=tab[name="Advisory"]');
    await page.waitForTimeout(350);
    await page.locator('.tpl-meridian-folders').screenshot({
        path: path.join(outDir, 'r2b-folder-advisory.png'),
    });

    // redacted before/after
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.locator('.tpl-meridian-redact-block').scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.locator('.tpl-meridian-redact-block').screenshot({
        path: path.join(outDir, 'r2b-redact-closed.png'),
    });
    await page.evaluate(() => {
        document.querySelectorAll('.tpl-meridian-redact-bar').forEach((el) => el.classList.add('is-revealed'));
    });
    await page.waitForTimeout(700);
    await page.locator('.tpl-meridian-redact-block').screenshot({
        path: path.join(outDir, 'r2b-redact-open.png'),
    });

    // Round 3 metrics
    for (const w of [375, 1440, 1920]) {
        await page.setViewportSize({ width: w, height: w < 768 ? 812 : 900 });
        for (const hash of ['#/', '#/how-we-work', '#/about', '#/practice', '#/consult']) {
            await page.goto(`${BASE}${hash}`, { waitUntil: 'networkidle' });
            await forceVisible(page);
            const m = await measure(page);
            if (m.overflow || m.tooBig.length || m.tooSmall.length) {
                report.issues.push({ w, hash, ...m });
            }
            if (hash === '#/' && w === 1440) report.notes.push({ ghost: m.ghost });
        }
    }

    // Animation frames — folder switch
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`${BASE}#/practice`, { waitUntil: 'networkidle' });
    await forceVisible(page);
    await page.locator('.tpl-meridian-folders').scrollIntoViewIfNeeded();
    await page.click('role=tab[name="Commercial"]');
    await page.screenshot({ path: path.join(outDir, 'r3-anim-folder-0ms.png') });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'r3-anim-folder-300ms.png') });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, 'r3-anim-folder-800ms.png') });

    // Hero thumb without chrome if possible
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(900);
    // hide sticky chrome from TemplateShow if present
    await page.evaluate(() => {
        document.querySelectorAll('body > div > div.sticky').forEach((el) => {
            el.style.display = 'none';
        });
        // also hide any top bar that isn't our header
        document.querySelectorAll('body > div').forEach((el) => {
            if (el.querySelector?.('a')?.textContent?.includes('All templates')) {
                const bar = el.querySelector('.sticky, [class*="sticky"]') || el.firstElementChild;
                if (bar && bar.textContent.includes('All templates')) bar.style.display = 'none';
            }
        });
        const bars = [...document.querySelectorAll('div')].filter(
            (d) => d.children.length <= 3 && d.textContent.includes('All templates') && d.textContent.includes('Meridian') && d.offsetHeight < 60,
        );
        bars.forEach((b) => {
            b.style.display = 'none';
        });
    });
    await page.waitForTimeout(200);
    const thumbPath = path.join(thumbDir, 'thumb.jpg');
    await page.locator('.tpl-meridian-hero').screenshot({ path: path.join(outDir, 'thumb-hero-crop.png') });
    // also full viewport for gallery feel
    await page.screenshot({ path: thumbPath, type: 'jpeg', quality: 88 });

    // Final round 4 heroes
    for (const w of [375, 768, 1280, 1920]) {
        await page.setViewportSize({ width: w, height: w < 768 ? 812 : 900 });
        for (const [hash, name] of [
            ['#/', 'home'],
            ['#/practice', 'practice'],
            ['#/consult', 'consult'],
            ['#/about', 'about'],
            ['#/how-we-work', 'work'],
        ]) {
            await page.goto(`${BASE}${hash}`, { waitUntil: 'networkidle' });
            await forceVisible(page);
            await page.screenshot({
                path: path.join(outDir, `r4-hero-${name}-${w}.png`),
            });
        }
    }

    fs.writeFileSync(
        path.join(outDir, 'qa-round2.json'),
        JSON.stringify({ report, consoleErrors }, null, 2),
    );
    console.log('Issues:', report.issues.length);
    console.log(JSON.stringify(report.issues.slice(0, 8), null, 2));
    console.log('Ghost color note:', report.notes);
    console.log('Console:', consoleErrors.length, consoleErrors.slice(0, 2));
    await browser.close();
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
