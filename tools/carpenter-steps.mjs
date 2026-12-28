// Step pictures for the carpenter guide (beds/carpenter.html): renders beds/3d.html in headless Chrome, one picture per fitting step.
// Needs the site on http://localhost:8000 (python3 -m http.server 8000 from the repo root).  Run: node tools/carpenter-steps.mjs
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BASE = process.env.BASE || 'http://localhost:8000';
const OUT = new URL('../beds/img/carpenter/', import.meta.url).pathname;
const W = 1200, H = 820;
mkdirSync(OUT, { recursive: true });

// GF-M: King frame, bx = (360 − 183.88) / 2 = 88.06; tables 12 out from the frame edges
const BX = 88.06, FW = 183.88, LT = BX - 12 - 20;   // centre of the left table
const CAM = {
  wall: { pos: [180, 85, 225], tgt: [180, 72, 0] },
  table: { pos: [LT + 45, 95, 85], tgt: [LT + 6, 48, 6] },
  lifted: { pos: [430, 190, 330], tgt: [180, 60, 90] },
  corner: { pos: [470, 210, 470], tgt: [180, 45, 140] },
  foot: { pos: [380, 95, 360], tgt: [190, 30, 200] },
};
const WALL = ['P1', 'P2', 'P3'], TABLE = ['T1', 'T2', 'T5'], BRACKET = ['T3', 'T4'], COVER = ['S1', 'S2'];
const STEPS = [
  { f: 'step1', show: ['P1'], tag: ['P1'], cam: 'wall' },
  { f: 'step2', show: WALL, tag: ['P2', 'P3'], cam: 'wall' },
  { f: 'step3', show: [...WALL, ...BRACKET], tag: BRACKET, cam: 'table' },
  { f: 'step4', show: [...WALL, ...BRACKET, ...TABLE], tag: TABLE, cam: 'table' },
  { f: 'step5', show: 'bed', hide: ['S2'], tag: ['S1'], cam: 'lifted', lift: 45 },
  { f: 'step6', show: 'bed', tag: ['S2'], cam: 'foot' },
  { f: 'done', show: 'bed', tag: [], cam: 'corner', matt: true },
];

const prof = mkdtempSync(join(tmpdir(), 'carp-'));
const port = 9300 + Math.floor(Math.random() * 500);
const ch = spawn('google-chrome', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--use-gl=swiftshader', '--enable-unsafe-swiftshader', `--window-size=${W},${H}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let tabs; for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch {} await sleep(200); }
const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0; const pend = {}, exc = [];
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } if (d.method === 'Runtime.exceptionThrown') exc.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text); };
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
await send('Runtime.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });

for (const s of STEPS) {
  await send('Page.navigate', { url: `${BASE}/beds/3d.html?room=GF-M&labels=1&fullscreen=1&lift=${s.lift || 0}` });
  await sleep(3000);
  const js = `(() => {
    const st = document.createElement('style'); st.textContent = '#stage > :not(canvas){display:none!important}'; document.head.appendChild(st);
    const press = (id, on) => { const b = document.getElementById(id); if ((b.getAttribute('aria-pressed') === 'true') !== on) b.click(); };
    press('t-dims', false); press('t-matt', ${!!s.matt}); press('t-wall', true); press('t-skirt', true); press('t-ply', true);
    const show = ${JSON.stringify(s.show)}, hide = ${JSON.stringify(s.hide || [])}, tag = ${JSON.stringify(s.tag)};
    const { scene, camera, controls } = PAGE3D;
    scene.traverse(o => { const c = o.userData.code; if (!o.isMesh || !c || o.userData.sticker) return;
      o.visible = (show === 'bed' || show.includes(c)) && !hide.includes(c);
      o.children.forEach(k => { if (k.userData.sticker) k.visible = tag.includes(c); }); });
    camera.position.set(...${JSON.stringify(CAM[s.cam].pos)}); controls.target.set(...${JSON.stringify(CAM[s.cam].tgt)}); controls.update();
    return 1; })()`;
  const r = await send('Runtime.evaluate', { expression: js, returnByValue: true });
  if (r.result?.exceptionDetails) exc.push(r.result.exceptionDetails.text);
  await sleep(1200);
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 });
  writeFileSync(OUT + s.f + '.jpg', Buffer.from(shot.result.data, 'base64'));
  console.log('wrote', s.f);
}
console.log('exceptions:', exc.length, JSON.stringify(exc.slice(0, 3)));
ws.close(); ch.kill(); rmSync(prof, { recursive: true, force: true });
process.exit(0);
