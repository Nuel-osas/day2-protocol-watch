// Protocol Watch in headless Chrome, checked against Sui GraphQL read directly by this script.
//
// Checked:
//   1. Each network card shows the protocol version GraphQL reports right now.
//   2. The feature table shows the same on/off as GraphQL for every watched flag.
//   3. The "differ" count equals compareNetworks on the configs this script reads.
//   4. Mainnet's upgrade to 144 lists the publish charge as switched on.
//   5. The calculator: 2 modules and 2 dependencies show the charge computed from the live rates
//      (1.04 SUI), and a 0.5 SUI budget is flagged as lost.
//   6. The inspector, on our real testnet publish, splits computation_cost into the charge and
//      ordinary computation, and on the 0.5 SUI publish says the budget ran out.
//   7. No sideways scroll at phone width.
//
// Usage: pnpm e2e (against pnpm dev) or APP_URL=https://day2-protocol-watch.vercel.app pnpm e2e
import { mkdirSync, writeFileSync } from 'node:fs';
import puppeteer, { type Page } from 'puppeteer-core';
import { chargeFor, formatSui, ratesFrom } from '../src/lib/charge.ts';
import { NETWORKS } from '../src/lib/networks.ts';
import { compareNetworks, fetchAll } from '../src/lib/protocol.ts';
import { WATCHED } from '../src/lib/notes.ts';

const APP = process.env.APP_URL ?? 'http://localhost:5295';
const SHOTS = new URL('./.shots/', import.meta.url).pathname;
mkdirSync(SHOTS, { recursive: true });

let failed = 0;
const results: Record<string, unknown> = { app: APP, at: new Date().toISOString() };
const check = (ok: boolean, label: string, detail = '') => {
	console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? `  ${detail}` : ''}`);
	if (!ok) failed++;
	results[label] = detail ? { ok, detail } : ok;
};

const configs = await fetchAll();

const browser = await puppeteer.launch({
	executablePath: process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
	headless: true,
});
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 });
await page.goto(APP, { waitUntil: 'networkidle0' });
await page.waitForSelector('[data-testid="version-mainnet"]', { timeout: 30_000 });

const text = (p: Page, sel: string) => p.$eval(sel, (e) => (e.textContent ?? '').trim());

// 1
for (const n of NETWORKS) {
	const v = await text(page, `[data-testid="version-${n}"]`);
	check(v === String(configs[n].version), `${n} card shows protocol ${configs[n].version}`, `page: ${v}`);
}

// 2
let flagsOk = true;
const wrong: string[] = [];
for (const { key } of WATCHED) {
	const chips = await page.$$eval(`#networks table.matrix tr[data-key="${key}"] td .chip`, (els) => els.map((e) => (e.textContent ?? '').trim()));
	const want = NETWORKS.map((n) => (configs[n].flags[key] === undefined ? 'not in this version' : configs[n].flags[key] ? 'on' : 'off'));
	if (JSON.stringify(chips) !== JSON.stringify(want)) { flagsOk = false; wrong.push(`${key}: page ${chips} want ${want}`); }
}
check(flagsOk, `feature table matches GraphQL for ${WATCHED.length} flags`, wrong.join('; '));

// 3
const differ = compareNetworks(configs).length;
const differText = await text(page, '[data-testid="differ-count"]');
check(differText.startsWith(`${differ} keys differ`), `differ count is ${differ}`, differText);

// 4
// Picks the 144 step by its button, so the check holds after mainnet's next upgrade too.
await page.waitForSelector('[data-testid="step-mainnet-144"]', { timeout: 30_000 });
await page.click('[data-testid="step-mainnet-144"]');
const charged = await page
	.waitForFunction(() => document.querySelector('[data-testid="changes"] [data-key="package_publish_charge"]') !== null, { timeout: 30_000 })
	.then(() => true, () => false);
const changeKeys = await page.$$eval('[data-testid="changes"] [data-key]', (els) => els.map((e) => e.getAttribute('data-key')));
check(charged, 'mainnet upgrade to 144 lists package_publish_charge', `${changeKeys.length} changes`);
await page.screenshot({ path: SHOTS + 'desktop.png', fullPage: true });

// 5
const rates = ratesFrom(configs.mainnet);
if (!rates.ok) throw new Error(rates.reason);
const want = formatSui(chargeFor(rates.rates, { modules: 2, dependencies: 2 }));
const shown = await text(page, '[data-testid="charge"]');
check(shown === want, 'calculator: 2 modules, 2 deps', `page ${shown}, live rates ${want}`);
const v = await text(page, '[data-testid="verdict"]');
check(v.includes('below the charge'), 'calculator: 0.5 SUI budget is flagged as lost', v.slice(0, 60));
await page.$eval('#publish', (e) => e.scrollIntoView());
const calc = await page.$('#publish');
await calc?.screenshot({ path: SHOTS + 'publish.png' });

// 6
await page.click('[data-testid="inspect"]');
await page.waitForSelector('[data-testid="inspection"]', { timeout: 30_000 });
const comp = await text(page, '[data-testid="computation"]');
const ch = await text(page, '[data-testid="inspected-charge"]');
check(comp === '1.041 SUI' && ch === '1.04 SUI', 'inspector: real publish = 1.04 SUI charge inside 1.041 SUI computation', `${ch} / ${comp}`);
await page.$eval('#publish', (e) => e.scrollIntoView());
await calc?.screenshot({ path: SHOTS + 'inspector.png' });
const [trapButton] = await page.$$('xpath/.//button[contains(., "publish, 0.5 SUI budget")]');
await trapButton.click();
await page.waitForFunction(() => (document.querySelector('[data-testid="inspection"]')?.textContent ?? '').includes('was below the charge'), { timeout: 30_000 });
check(true, 'inspector: the 0.5 SUI publish shows the budget ran out before the first command');

// 7
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await new Promise((r) => setTimeout(r, 400));
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
check(overflow <= 0, 'no sideways scroll at 390px', `overflow ${overflow}px`);
await page.screenshot({ path: SHOTS + 'phone.png', fullPage: false });

await browser.close();
results.failed = failed;
mkdirSync(new URL('./.out/', import.meta.url), { recursive: true });
writeFileSync(new URL('./.out/e2e.json', import.meta.url), JSON.stringify(results, null, 2));
console.log(failed ? `\n${failed} FAILED` : '\nPASS: all checks');
process.exit(failed ? 1 : 0);
