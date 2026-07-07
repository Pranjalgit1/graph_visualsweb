import { chromium } from 'playwright';

const appUrl = process.env.QA_URL ?? 'http://localhost:5175';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
const errors = [];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function parseStepText(text) {
  const match = text?.match(/Step:\s+(\d+)\s*\/\s*(\d+)/);
  return match ? { current: Number(match[1]), total: Number(match[2]) } : null;
}

page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text());
});
page.on('pageerror', (err) => errors.push(String(err)));

await page.goto(appUrl);
await page.waitForSelector('text=Graph Algorithm Visualizer');
await page.screenshot({ path: 'qa-1-input-screen.png' });

// Load a sample graph
await page.selectOption('select', { label: "Complete K5 (5 nodes) — Kruskal / Prim's / TSP" });
await page.waitForSelector('td:text("0")');
await page.screenshot({ path: 'qa-2-sample-loaded.png' });

// Visualize
await page.click('button:has-text("Visualize Graph")');
await page.waitForSelector('text=Current Graph');
assert(await page.locator('button:has-text("Topo Sort")').isDisabled(), 'Topo Sort should be disabled for undirected graphs');
await page.screenshot({ path: 'qa-3-visualization.png' });

// Select BFS and play
await page.click('button:has-text("BFS")');
await page.click('button:has-text("Play")');
await page.waitForTimeout(4000);
const bfsStep = parseStepText(await page.locator('text=/Step:\\s+\\d+\\s*\\/\\s*40/').textContent());
assert(bfsStep && bfsStep.current > 0, 'BFS playback did not advance');
await page.screenshot({ path: 'qa-4-bfs-running.png' });

// Capture the running state after additional playback time
await page.waitForTimeout(3000);
await page.screenshot({ path: 'qa-5-bfs-complete.png' });

// Test Kruskal (MST) on undirected complete graph
await page.click('button:has-text("Reset")');
await page.click('button:has-text("Kruskal")');
await page.click('button:has-text("Play")');
await page.waitForFunction(() => document.body.innerText.includes('Step: 8 / 8'), null, { timeout: 8000 });
assert((await page.locator('text=Total runtime:').count()) > 0, 'Runtime should show after Kruskal completes');
await page.screenshot({ path: 'qa-6-kruskal-complete.png' });

assert(errors.length === 0, `Console/page errors found: ${errors.join('\n')}`);
console.log('ERRORS:', JSON.stringify(errors, null, 2));
console.log('DONE');

await browser.close();
