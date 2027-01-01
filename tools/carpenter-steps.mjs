// Step pictures for the carpenter guides (beds/, kitchen/, tv/ carpenter.html): renders each project's 3D page in headless Chrome,
// shows only the pieces of each fitting step, puts labels on the pieces that step adds, and saves one picture per step to <project>/img/carpenter/.
// Needs the site on http://localhost:8000 (python3 -m http.server 8000 from the repo root).
// Then prints each guide to <project>/carpenter-guide.pdf (A4 landscape), after the guide has copied its drawings from the drawing page.
// Also the bed frame welder guide (welder: beds/img/welder/, beds/welder.html, beds/welder-guide.pdf).
// Run: node tools/carpenter-steps.mjs [beds|kitchen|tv|welder ...] [--no-pics] [--no-pdf]   (no project = all three).
// Re-run after any change to a drawing page or a 3D model. The kitchen and TV guides copy their drawings live, so they need http (not file://).
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BASE = process.env.BASE || 'http://localhost:8000';
const W = 1200, H = 820;
const hex = 'Array.isArray(o.material) ? "" : o.material.color.getHexString()';

// ---- Beds (GF-M, King): classify = piece code; untagged meshes (room, mattress) stay as the page shows them ----
const BX = 88.06, LT = BX - 12 - 20;   // GF-M frame left edge; centre of the left table
const BEDS = {
  dir: 'beds', url: s => `/beds/3d.html?room=GF-M&labels=1&fullscreen=1&lift=${s.lift || 0}`,
  scene: 'PAGE3D', setup: s => `press('t-dims', false); press('t-matt', ${!!s.matt}); press('t-wall', true); press('t-skirt', true); press('t-ply', true);`,
  classify: 'o.userData.code || null',
  cam: {
    wall: { pos: [180, 85, 225], tgt: [180, 72, 0] }, table: { pos: [LT + 45, 95, 85], tgt: [LT + 6, 48, 6] },
    lifted: { pos: [430, 190, 330], tgt: [180, 60, 90] }, corner: { pos: [470, 210, 470], tgt: [180, 45, 140] }, foot: { pos: [380, 95, 360], tgt: [190, 30, 200] },
  },
  steps: [
    { f: 'step1', show: ['P1'], tag: 'c === "P1"', cam: 'wall' },
    { f: 'step2', show: ['P1', 'P2', 'P3'], tag: '["P2", "P3"].includes(c)', cam: 'wall' },
    { f: 'step3', show: ['P1', 'P2', 'P3', 'T3', 'T4'], tag: '["T3", "T4"].includes(c)', cam: 'table' },
    { f: 'step4', show: ['P1', 'P2', 'P3', 'T3', 'T4', 'T1', 'T2', 'T5'], tag: '["T1", "T2", "T5"].includes(c)', cam: 'table' },
    { f: 'step5', show: 'all', hide: ['S2'], tag: 'c === "S1"', cam: 'lifted', lift: 45 },
    { f: 'step6', show: 'all', tag: 'c === "S2"', cam: 'foot' },
    { f: 'done', show: 'all', tag: 'false', cam: 'corner', matt: true },
  ],
};

// ---- Kitchen: categories from the piece names (kitchen/3d.html); untagged: slab + sink / hob / hood by colour, the rest is the room ----
const FRONT = '/Shutter|Drawer front|Pull-out front|Fixed panel|Filler|filler|Shelf front edge|Basket|Drawer box/';
const KITCHEN = {
  dir: 'kitchen', url: s => `/kitchen/3d.html?labels=1&fullscreen=1&view=corner&fridge=${s.f === 'done'}`,   // fridge hidden in the steps (it hides wall B and is not carpenter work), shown in the finished picture
  scene: 'KITCHEN3D', setup: s => s.open ? "document.getElementById('o-doors').click(); document.getElementById('o-drawers').click();" : '',
  classify: `(() => { const c = o.userData.code, p = o.userData.piece || '', h = ${hex};
    if (!c) return ['e6e4de', '525558', '7b8083'].includes(h) ? 'slab' : ['657077', '010202', '778189'].includes(h) ? 'appl' : null;
    if (/^Base frame/.test(p)) return 'frame';
    if (/^SK-/.test(c)) return 'skirt';
    if (/^F-[BC]$/.test(c)) return 'topfill';
    if (${FRONT}.test(p)) return 'front';
    return new THREE.Box3().setFromObject(o).min.y > 100 ? 'upper' : 'base'; })()`,
  cam: { corner: { pos: [-150, 250, -150], tgt: [230, 95, 170] }, low: { pos: [-110, 170, -110], tgt: [230, 40, 170] }, island: { pos: [345, 175, 20], tgt: [150, 45, 200] },
    grip: { pos: [262, 92, 150], tgt: [255, 72, 250] }, under: { pos: [262, 135, 150], tgt: [262, 168, 262] } },   // grip: eye just above the counter, in front of wall C; under: looking up at the upper shutter bottoms
  steps: [
    { f: 'step1', show: ['frame', 'skirt'], tag: 'k === "skirt" || (k === "frame" && /back rail/.test(p))', cam: 'low' },
    { f: 'step2', show: ['frame', 'skirt', 'base'], tag: 'k === "base" && /^Side L/.test(p)', cam: 'low' },
    { f: 'step3', show: ['frame', 'skirt', 'base', 'slab', 'appl'], tag: 'false', cam: 'corner' },
    { f: 'step4', show: ['frame', 'skirt', 'base', 'slab', 'appl', 'upper'], tag: 'k === "upper" && /^Side L/.test(p)', cam: 'corner' },
    { f: 'step5', show: ['frame', 'skirt', 'base', 'slab', 'appl', 'upper', 'front'], tag: 'k === "front" && /Shutter|Drawer front|Pull-out front|Fixed panel/.test(p)', cam: 'corner' },
    { f: 'step6', show: 'all', tag: 'k === "topfill"', cam: 'corner' },
    { f: 'done', show: 'all', tag: 'false', cam: 'corner' },
    // doors off / on, and how the handle-free fronts open (not steps: pictures for the "idea" pages)
    { f: 'off-corner', show: ['frame', 'skirt', 'base', 'slab', 'appl', 'upper', 'topfill'], tag: 'false', cam: 'corner' },
    { f: 'on-corner', show: 'all', tag: 'false', cam: 'corner' },
    { f: 'off-island', show: ['frame', 'skirt', 'base', 'slab', 'appl', 'upper', 'topfill'], tag: 'false', cam: 'island' },
    { f: 'on-island', show: 'all', tag: 'false', cam: 'island' },
    { f: 'open', show: 'all', tag: 'false', cam: 'corner', open: true },
    { f: 'grip', show: 'all', tag: 'false', cam: 'grip', open: false },
    { f: 'grip-open', show: 'all', tag: 'false', cam: 'grip', open: true },
    { f: 'under', show: 'all', tag: 'false', cam: 'under' },
  ],
};

// ---- TV unit: box boards T1–T4, cleats T5, hardware H*; untagged: wall + floor stay, the TV and cables only in the last picture ----
const TV = {
  dir: 'tv', url: () => '/tv/3d.html?labels=1&fullscreen=1&view=corner',
  scene: 'PAGE3D', setup: s => `press('t-dims', false); press('t-cable', ${s.f === 'done'});`,
  classify: `o.userData.code || (['afa490', 'dadeda'].includes(${hex}) ? null : 'tv')`,
  cam: { under: { pos: [320, 16, 230], tgt: [175, 30, 10] } },   // box 240 long from x 55, bottom at 30: look up at the foot light
  steps: [
    { f: 'step1', show: ['T5', 'H6'], tag: '["T5", "H6"].includes(c)' },
    { f: 'step2', show: ['T5', 'H6', 'T2', 'T3', 'T4'], tag: '["T2", "T3", "T4"].includes(c)' },
    { f: 'step3', show: ['T5', 'H6', 'T2', 'T3', 'T4', 'T1', 'H3'], tag: '["T1", "H3"].includes(c)' },
    { f: 'step4', show: ['T5', 'H6', 'T2', 'T3', 'T4', 'T1', 'H3', 'H2'], tag: 'c === "H2"' },
    { f: 'step5', show: ['T5', 'H6', 'T2', 'T3', 'T4', 'T1', 'H3', 'H2', 'H7'], tag: 'c === "H7"', cam: 'under' },
    { f: 'done', show: 'all', tag: 'false' },
  ],
};

// ---- Bed frame, welder guide (beds/welder.html): steel parts only, built up step by step ----
const STEEL = ['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'W1', 'W2', 'H1', 'H3'];
const WELDER = {
  dir: 'beds', img: 'welder', page: 'welder.html', pdf: 'welder-guide.pdf',
  url: s => `/beds/3d.html?room=GF-M&labels=1&fullscreen=1&lift=${s.lift || 0}`,
  scene: 'PAGE3D', setup: s => `press('t-dims', false); press('t-matt', ${!!s.matt}); press('t-wall', ${!!s.all}); press('t-skirt', ${!!s.all}); press('t-ply', ${!!s.all});`,
  classify: 'o.userData.code || null',
  cam: {
    corner: { pos: [470, 210, 470], tgt: [180, 35, 110] }, foot: { pos: [400, 150, 380], tgt: [200, 25, 160] },
    under: { pos: [300, 6, 330], tgt: [200, 30, 140] }, hinge: { pos: [40, 62, 70], tgt: [95, 33, 4] },
    lifted: { pos: [430, 190, 330], tgt: [180, 60, 90] }, bed: { pos: [470, 210, 470], tgt: [180, 45, 140] },
  },
  steps: [
    { f: 'step1', show: ['F1', 'F2'], tag: '["F1", "F2"].includes(c)', cam: 'corner' },
    { f: 'step2', show: ['F1', 'F2', 'F3', 'F4'], tag: '["F3", "F4"].includes(c)', cam: 'corner' },
    { f: 'step3', show: ['F1', 'F2', 'F3', 'F4', 'F8'], tag: 'c === "F8"', cam: 'lifted', lift: 45 },
    { f: 'step4', show: ['F1', 'F2', 'F3', 'F4', 'F8', 'F5', 'H3'], tag: 'c === "F5"', cam: 'lifted', lift: 45 },
    { f: 'step5', show: ['F1', 'F2', 'F3', 'F4', 'F8', 'F5', 'H3', 'F7', 'H1'], hide: ['W1', 'W2'], tag: '["F7", "H1"].includes(c)', cam: 'hinge' },
    { f: 'step6', show: STEEL, tag: '["W1", "W2"].includes(c)', cam: 'hinge' },
    { f: 'step7', show: STEEL, tag: 'c === "F6"', cam: 'lifted', lift: 45 },
    { f: 'done', show: STEEL, tag: 'false', cam: 'corner' },
    { f: 'bed', show: 'all', tag: 'false', cam: 'bed', matt: true, all: true },
  ],
};

const PROJECTS = { beds: BEDS, kitchen: KITCHEN, tv: TV, welder: WELDER };
const args = process.argv.slice(2), flags = args.filter(a => a.startsWith('--')), names = args.filter(a => !a.startsWith('--'));
const pick = names.length ? names : ['beds', 'kitchen', 'tv'];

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

for (const name of pick) {
  const P = PROJECTS[name]; if (!P) { console.log('unknown project', name); continue; }
  const out = new URL(`../${P.dir}/img/${P.img || 'carpenter'}/`, import.meta.url).pathname; mkdirSync(out, { recursive: true });
  for (const s of flags.includes('--no-pics') ? [] : P.steps) {
    await send('Page.navigate', { url: BASE + P.url(s) });
    await sleep(3500);
    const cam = s.cam && P.cam[s.cam];
    const js = `(() => {
      const st = document.createElement('style'); st.textContent = '#stage > :not(canvas){display:none!important}'; document.head.appendChild(st);
      const press = (id, on) => { const b = document.getElementById(id); if (b && (b.getAttribute('aria-pressed') === 'true') !== on) b.click(); };
      ${P.setup(s)}
      const show = ${JSON.stringify(s.show)}, hide = ${JSON.stringify(s.hide || [])};
      const { scene, camera, controls } = window.${P.scene};
      const list = []; scene.traverse(o => { if (o.isMesh && !o.userData.sticker) list.push(o); });
      list.forEach(o => { const k = ${P.classify}; if (k == null) return;
        const c = o.userData.code, p = o.userData.piece || '';
        o.visible = (show === 'all' || show.includes(k)) && !hide.includes(k);
        const t = ${s.tag};
        o.children.forEach(x => { if (x.userData.sticker) x.visible = !!t; }); });
      ${cam ? `camera.position.set(...${JSON.stringify(cam.pos)}); controls.target.set(...${JSON.stringify(cam.tgt)}); controls.update();` : ''}
      return 1; })()`;
    const r = await send('Runtime.evaluate', { expression: js, returnByValue: true });
    if (r.result?.exceptionDetails) exc.push(name + ' ' + s.f + ': ' + (r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text));
    await sleep(s.open ? 2500 : 1500);
    const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 });
    writeFileSync(out + s.f + '.jpg', Buffer.from(shot.result.data, 'base64'));
    console.log('wrote', P.dir + '/img/' + (P.img || 'carpenter') + '/' + s.f + '.jpg');
  }
}
// ---- guide PDFs ----
for (const name of flags.includes('--no-pdf') ? [] : pick) {
  const P = PROJECTS[name]; if (!P) continue;
  await send('Page.navigate', { url: `${BASE}/${P.dir}/${P.page || 'carpenter.html'}` });
  for (let i = 0; i < 60; i++) {   // the kitchen and TV guides set <html data-ready> after copying their drawings
    await sleep(500);
    const r = await send('Runtime.evaluate', { expression: 'document.readyState === "complete" && (!document.querySelector("script[data-src]") || document.documentElement.dataset.ready === "1")', returnByValue: true });
    if (r.result?.result?.value) break;
  }
  await sleep(1500);   // fonts and pictures
  const pdf = await send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true, displayHeaderFooter: false });
  const file = new URL(`../${P.dir}/${P.pdf || 'carpenter-guide.pdf'}`, import.meta.url).pathname;
  writeFileSync(file, Buffer.from(pdf.result.data, 'base64'));
  console.log('wrote', P.dir + '/' + (P.pdf || 'carpenter-guide.pdf'));
}
console.log('exceptions:', exc.length, JSON.stringify(exc.slice(0, 3)));
ws.close(); ch.kill(); rmSync(prof, { recursive: true, force: true });
process.exit(0);
