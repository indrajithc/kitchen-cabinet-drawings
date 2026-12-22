// Export the house walls and every electrical point from house/3d.html to house/elec-plan.json (for the 2D plan on house/electrician.html).
// Run with the site served on port 8000:  python3 -m http.server 8000   then   node tools/export-elec-plan.mjs
// Needs google-chrome. Run again after any electrical or wall change in house/3d.html.
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const url = process.argv[2] || 'http://localhost:8000/house/3d.html';
const prof = mkdtempSync(join(tmpdir(), 'elec-'));
const port = 9300 + Math.floor(Math.random() * 500);
const ch = spawn('google-chrome', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--use-gl=swiftshader', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let tabs; for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch {} await sleep(200); }
const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0; const pend = {};
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } };
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.enable'); await send('Page.navigate', { url });
const r = await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true,
  expression: `(async () => { for (let i = 0; i < 120 && !window.__elecPlan; i++) await new Promise(r => setTimeout(r, 250)); return window.__elecPlan ? JSON.stringify(window.__elecPlan()) : null; })()` });
ws.close(); ch.kill(); try { rmSync(prof, { recursive: true, force: true }); } catch {}
const out = r.result?.result?.value;
if (!out) { console.error('No plan data: is the site served on port 8000?'); process.exit(1); }
const d = JSON.parse(out);
writeFileSync(join(root, 'house/elec-plan.json'), JSON.stringify(d));
console.log(`house/elec-plan.json: ${d.walls.length} walls, ${d.el.length} electrical points`);
process.exit(0);
