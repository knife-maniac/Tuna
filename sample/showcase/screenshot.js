import { chromium } from 'playwright';


const MOCKUP_URL = 'http://localhost:8080/mockup.html';
const OUTPUT_PATH = process.argv[2] || 'screenshot.png';


// Takes the README screenshot, with a transparent background. Needs `npm run mockup` to be running.
// The mockup comes from the dev server's origin: with a 2x scale, Chromium renders cross-origin iframes at half size
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 800 }, deviceScaleFactor: 2 });
await page.goto(MOCKUP_URL, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.locator('#devices').screenshot({ path: OUTPUT_PATH, omitBackground: true });
await browser.close();
