import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../../../../storage/app/meridian-qa');
fs.mkdirSync(outDir, { recursive: true });

const BASE = process.env.MERIDIAN_URL || 'http://127.0.0.1:3110/templates/meridian?preview=1';
const widths = [375, 414, 768, 1024, 1280, 1440, 1920];
const pages = [
    { hash: '#/', name: 'home' },
    { hash: '#/how-we-work', name: 'how-we-work' },
    { hash: '#/about', name: 'about' },
    { hash: '#/practice', name: 'practice' },
    { hash: '#/consult', name: 'consult' },
];

const log = [];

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

async function measureSpacing(page) {
    return page.evaluate(() => {
        const tooBig = [];
        const tooSmall = [];
        const all = document.querySelectorAll('.tpl-meridian *');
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
                const legal = el.closest('.tpl-meridian-footer-bottom');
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
            tooBig: tooBig.slice(0, 25),
            tooSmall: tooSmall.slice(0, 25),
        };
    });
}

async function main() {
    const browser = await chromium.launch({ channel: 'chrome', headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    const report = { rounds: [], consoleErrors: [], failedRequests: [], interactions: [] };

    page.on('console', (msg) => {
        if (msg.type() === 'error') report.consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => report.consoleErrors.push(err.message));
    page.on('requestfailed', (req) => {
        const url = req.url();
        if (url.includes('favicon') || url.includes('chrome-extension') || url.includes('fonts.gstatic')) return;
        report.failedRequests.push({ url, error: req.failure()?.errorText });
    });

    // Round 1: all pages × widths — hero + full
    for (const width of widths) {
        await page.setViewportSize({ width, height: width < 768 ? 812 : 900 });
        for (const route of pages) {
            await page.goto(`${BASE}${route.hash}`, { waitUntil: 'networkidle', timeout: 60000 });
            await page.waitForTimeout(600);
            await forceVisible(page);
            await page.screenshot({
                path: path.join(outDir, `r1-hero-${route.name}-${width}.png`),
                fullPage: false,
            });
            await page.screenshot({
                path: path.join(outDir, `r1-full-${route.name}-${width}.png`),
                fullPage: true,
            });
            const m = await measureSpacing(page);
            report.rounds.push({ round: 1, page: route.name, width, ...m });
            if (m.overflow || m.tooBig.length || m.tooSmall.length) {
                log.push(`R1 ${route.name}@${width}: overflow=${m.overflow} big=${m.tooBig.length} small=${m.tooSmall.length}`);
            }
        }
    }

    // Interactions @ 1280
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await forceVisible(page);

    // Folder tabs
    await page.click('role=tab[name="Commercial"]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, 'r2-folder-commercial.png') });
    await page.click('role=tab[name="Employment"]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, 'r2-folder-employment.png') });

    // Mobile menu @ 375
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.click('button[aria-label="Open menu"]');
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'r2-mobile-menu.png') });
    await page.click('button[aria-label="Close menu"]');

    // Practice stamps
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE}#/practice`, { waitUntil: 'networkidle' });
    await forceVisible(page);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.45));
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(outDir, 'r2-stamps.png'), fullPage: false });

    // Triage steps
    await page.goto(`${BASE}#/consult?triage=1`, { waitUntil: 'networkidle' });
    await forceVisible(page);
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, 'r2-triage-1.png') });
    await page.click('text=An active or looming dispute');
    await page.click('text=Continue');
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'r2-triage-2.png') });
    await page.click('text=Over €500,000 or mission-critical IP / control');
    await page.click('text=Continue');
    await page.click('text=This week — deadlines or pressure');
    await page.click('text=Continue');
    await page.click('text=Yes — seeking a second opinion');
    await page.click('text=See next step');
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'r2-triage-outcome.png') });
    report.interactions.push('triage completed to outcome');

    // Form error + success
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.35));
    await page.waitForTimeout(300);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'r2-form-error.png'), fullPage: false });

    await page.fill('#meridian-name', 'Helena de Vries');
    await page.fill('#meridian-email', 'helena@example.com');
    await page.fill('#meridian-phone', '+31 20 555 0100');
    await page.selectOption('#meridian-topic', 'commercial');
    await page.click('button.tpl-meridian-slot >> nth=0');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, 'r2-form-success.png'), fullPage: false });
    report.interactions.push('booking error+success');

    // FAQ open
    await page.goto(`${BASE}#/consult`, { waitUntil: 'networkidle' });
    await forceVisible(page);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(300);
    await page.locator('details').first().click();
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(outDir, 'r2-faq-open.png'), fullPage: false });

    // Round 3: audit 1440 + 1920
    for (const w of [1440, 1920]) {
        await page.setViewportSize({ width: w, height: 900 });
        for (const route of pages) {
            await page.goto(`${BASE}${route.hash}`, { waitUntil: 'networkidle' });
            await forceVisible(page);
            const m = await measureSpacing(page);
            report.rounds.push({ round: 3, page: route.name, width: w, ...m });
            log.push(
                `R3 ${route.name}@${w}: overflow=${m.overflow} big=${JSON.stringify(m.tooBig.slice(0, 3))} small=${m.tooSmall.length}`,
            );
        }
    }

    // Round 4: reduced motion + overflow check 375
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 375, height: 812 });
    for (const route of pages) {
        await page.goto(`${BASE}${route.hash}`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(400);
        const m = await measureSpacing(page);
        report.rounds.push({ round: 4, page: route.name, width: 375, reducedMotion: true, ...m });
        await page.screenshot({
            path: path.join(outDir, `r4-reduced-${route.name}.png`),
            fullPage: false,
        });
    }

    // Hero thumb at 1280
    await page.emulateMedia({ reducedMotion: null });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    await page.screenshot({
        path: path.join(outDir, 'thumb-hero.png'),
        fullPage: false,
    });

    fs.writeFileSync(path.join(outDir, 'qa-log.json'), JSON.stringify({ report, log }, null, 2));
    console.log('QA complete. Log lines:', log.length);
    console.log('Console errors:', report.consoleErrors.length);
    console.log('Failed requests:', report.failedRequests.length);
    console.log(log.slice(0, 40).join('\n'));
    await browser.close();
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
