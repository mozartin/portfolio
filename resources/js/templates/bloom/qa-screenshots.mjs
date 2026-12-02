import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../../../../storage/app/bloom-qa');
fs.mkdirSync(outDir, { recursive: true });

const BASE = process.env.BLOOM_URL || 'http://portfolio.test/templates/bloom?preview=1';
const widths = [375, 414, 768, 1024, 1280, 1440, 1920];
const pages = [
    { hash: '#/', name: 'home' },
    { hash: '#/services', name: 'services' },
    { hash: '#/about', name: 'about' },
    { hash: '#/builder', name: 'builder' },
    { hash: '#/book', name: 'book' },
];

const log = [];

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
    page.on('requestfailed', (req) => log.push(`REQ FAIL: ${req.url()} ${req.failure()?.errorText}`));

    for (const width of widths) {
        await page.setViewportSize({ width, height: width < 768 ? 812 : 900 });
        for (const route of pages) {
            await page.goto(`${BASE}${route.hash}`, { waitUntil: 'networkidle', timeout: 60000 });
            await page.waitForTimeout(500);
            const overflow = await page.evaluate(
                () => document.documentElement.scrollWidth > window.innerWidth + 1,
            );
            if (overflow) log.push(`OVERFLOW ${route.name}@${width}`);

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

    // Interaction states at 1280
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
    await page.setViewportSize({ width: 375, height: 812 });
    await page.reload({ waitUntil: 'networkidle' });
    await page.click('button[aria-label="Open menu"]');
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'mobile-menu-open.png') });

    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${BASE}#/builder`, { waitUntil: 'networkidle' });
    await page.locator('.tpl-bloom-seg').nth(0).getByRole('button', { name: 'Coffin', exact: true }).click();
    await page.locator('.tpl-bloom-seg').nth(1).getByRole('button', { name: 'Long', exact: true }).click();
    await page.getByRole('option', { name: 'Cream', exact: true }).click();
    await page.locator('.tpl-bloom-seg').nth(2).getByRole('button', { name: 'Chrome', exact: true }).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'builder-state-chrome.png') });

    await page.locator('.tpl-bloom-seg').nth(2).getByRole('button', { name: 'Cat-eye', exact: true }).click();
    await page.locator('.tpl-bloom-art-drag').getByRole('button', { name: 'Hearts', exact: true }).click();
    await page.getByRole('option', { name: 'Raspberry', exact: true }).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'builder-state-cateye-hearts.png') });

    await page.locator('.tpl-bloom-art-drag').getByRole('button', { name: 'Marble', exact: true }).click();
    await page.locator('.tpl-bloom-seg').nth(2).getByRole('button', { name: 'Matte', exact: true }).click();
    await page.getByRole('option', { name: 'Deep plum', exact: true }).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'builder-state-marble-matte.png') });

    await page.getByRole('button', { name: 'Book this exact set' }).click();
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(outDir, 'book-with-design.png'), fullPage: true });

    // Form error
    await page.getByRole('button', { name: /Request booking/i }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'book-form-errors.png') });

    // Form success
    await page.fill('#bloom-name', 'Clara Vermeer');
    await page.fill('#bloom-email', 'clara@example.com');
    await page.fill('#bloom-phone', '+31612345678');
    await page.selectOption('#bloom-service', 'custom');
    await page.getByRole('button', { name: 'Thu 13:00' }).click();
    await page.getByRole('button', { name: /Request booking/i }).click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, 'book-form-success.png') });

    // FAQ open
    await page.goto(`${BASE}#/services`, { waitUntil: 'networkidle' });
    await page.locator('details').first().click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(outDir, 'services-faq-open.png') });

    // Templates gallery
    await page.goto('http://portfolio.test/templates', { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    await page.screenshot({ path: path.join(outDir, 'templates-gallery.png'), fullPage: true });

    fs.writeFileSync(path.join(outDir, 'qa-log.json'), JSON.stringify(log, null, 2));
    console.log('QA complete. Issues:', log.length);
    console.log(log.join('\n') || 'none');
    await browser.close();
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
