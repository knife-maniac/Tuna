import { chromium } from 'playwright';

import path from 'path';


const DEV_SERVER_URL = 'http://localhost:8080';
const MOCKUP_PATH = path.join(import.meta.dirname, 'mockup.html');
const OUTPUT_PATH = process.argv[2] || 'screenshot.png';


// Takes the README screenshot, with a transparent background. Needs `npm run dev -- sample/showcase` to be running.
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 800 }, deviceScaleFactor: 2 });
// The mockup is served from the dev server's origin: with a 2x scale, Chromium renders cross-origin iframes at half size
await page.route(`${DEV_SERVER_URL}/mockup.html`, route => route.fulfill({ path: MOCKUP_PATH }));
await page.goto(`${DEV_SERVER_URL}/mockup.html`, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.locator('#devices').screenshot({ path: OUTPUT_PATH, omitBackground: true });
await browser.close();
