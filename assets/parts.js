/* Parts finder engine for the carpenters (tv/, beds/, wardrobes/ parts.html; the kitchen has its own page).
   The page loads its drawings page (index.html) in a hidden frame and turns that page's data into "part" records,
   so the finder always matches the drawings. Words: English or Malayalam; technical terms stay in English.

   initParts({
     title, lead, ph: { en, ml }          page title, intro, search placeholder
     groups: [{ key, en, ml }]            code button groups, in order
     build(w, find) → { items, sheets }   w = the drawings window (w.eval('NAME') reads a top-level const),
                                          find('Sheet title start') → link to that sheet in index.html
   })
   item = { code, group, title, sub (button note), alias: { to, note }, facts: [[label, html]], view3d (link to the 3D view, piece pinned),
            parts: [{ grp, name, size, eb, refs, join, note }], refs: [{ th, s, n }], links: [{ label, href }], search }
     label / text values may be a string or { en, ml }. html values are the page's own data.
   sheets = { 17: [{ L, W, items: [{ n, x, y, l, w, name, owner, cut, eb }] }], 8: [...] }
     a sheet piece is found by "5-12" (17 mm sheet 5, piece 12) or "8-1-4" (8 mm). */
window.initParts = function (cfg) {
  const L = {
    en: {
      find: 'Find', show3d: 'Show in 3D', loading: 'Loading the drawings…', ready: n => `${n} codes ready. Tap a code below or type one.`,
      fileErr: 'Open this page from the website or a local server (not as a file), so it can read the drawings.',
      none: q => `No part with the code “${q}”. Check the code on the drawing.`, mean: 'Did you mean:',
      many: (q, n) => `${n} parts match “${q}”:`,
      what: 'What it is', where: 'Where it goes', size: 'Size', cut: 'Cut size', edge: 'Edge band', joins: 'How it joins',
      hinges: 'Hinges', hw: 'Hardware on it', sheet: 'Cut from', parts: 'Pieces (tap a piece for how it joins)', note: 'Note',
      related: 'Related', open: 'Open in the drawings', qty: 'Qty', fromTile: 'from tile', notCut: 'Not cut from a sheet',
      sheetRef: (th, s, n) => `${th} mm sheet ${s}, piece #${n}`, sheetFig: (th, s) => `${th} mm sheet ${s} of the cutting layout. Highlighted: this part.`,
      piece: 'Sheet piece', owner: 'Goes to', left: 'left', right: 'right',
      noPiece: (th, s, n, cnt, sheets) => cnt ? `${th} mm sheet ${s} has only ${cnt} pieces (1 – ${cnt}), so there is no piece ${n}.` : `There is no ${th} mm sheet ${s}. The layout has ${sheets} sheets of ${th} mm.`,
      foot: 'All sizes in cm unless marked mm. The finder reads the same data as the drawings page, so it always matches the latest drawings.',
    },
    ml: {
      find: 'തിരയുക', show3d: '3D-ൽ കാണുക', loading: 'Drawings load ചെയ്യുന്നു…', ready: n => `${n} codes തയ്യാർ. താഴെ ഒരു code തൊടുക, അല്ലെങ്കിൽ type ചെയ്യുക.`,
      fileErr: 'ഈ page website-ൽ നിന്നോ local server-ൽ നിന്നോ തുറക്കുക (file ആയി അല്ല), എന്നാലേ drawings വായിക്കാൻ പറ്റൂ.',
      none: q => `“${q}” എന്ന code-ൽ ഒരു part ഇല്ല. Drawing-ലെ code ഒന്നുകൂടി നോക്കുക.`, mean: 'ഇതാണോ ഉദ്ദേശിച്ചത്:',
      many: (q, n) => `“${q}” ഉള്ള ${n} parts:`,
      what: 'ഇത് എന്താണ്', where: 'എവിടെ വരുന്നു', size: 'Size (അളവ്)', cut: 'Cut size (മുറിക്കേണ്ട അളവ്)', edge: 'Edge band', joins: 'എങ്ങനെ ജോയിന്റ് ചെയ്യണം',
      hinges: 'Hinges', hw: 'ഇതിൽ വരുന്ന hardware', sheet: 'ഏത് sheet-ൽ നിന്ന്', parts: 'Pieces (ജോയിന്റ് അറിയാൻ piece തൊടുക)', note: 'Note',
      related: 'ബന്ധപ്പെട്ടവ', open: 'Drawing-ൽ തുറക്കുക', qty: 'എണ്ണം', fromTile: 'tile-ൽ നിന്ന്', notCut: 'Sheet-ൽ നിന്ന് മുറിക്കുന്നതല്ല',
      sheetRef: (th, s, n) => `${th} mm sheet ${s}, piece #${n}`, sheetFig: (th, s) => `Cutting layout-ലെ ${th} mm sheet ${s}. മഞ്ഞ നിറത്തിൽ: ഈ part.`,
      piece: 'Sheet piece', owner: 'ഏതിന്റെ ഭാഗം', left: 'ഇടത് (left)', right: 'വലത് (right)',
      noPiece: (th, s, n, cnt, sheets) => cnt ? `${th} mm sheet ${s}-ൽ ${cnt} pieces മാത്രം (1 – ${cnt}), piece ${n} ഇല്ല.` : `${th} mm sheet ${s} ഇല്ല. Layout-ൽ ${th} mm-ന്റെ ${sheets} sheets ആണ് ഉള്ളത്.`,
      foot: 'എല്ലാ അളവുകളും cm-ൽ (mm എന്ന് എഴുതിയവ ഒഴികെ). Drawings page-ലെ അതേ data ആണ് ഇത് വായിക്കുന്നത്, അതിനാൽ എപ്പോഴും പുതിയ drawing-നോട് ഒത്തുവരും.',
    },
  };
  const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } } };
  // one language choice for every finder page
  let lang = (new URLSearchParams(location.search).get('lang') || store.get('parts:lang') || 'en') === 'ml' ? 'ml' : 'en';
  const t = k => L[lang][k];
  const tr = x => (x && typeof x === 'object' && !Array.isArray(x) ? x[lang] ?? x.en : x);
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lab = k => (typeof k === 'string' && L.en[k] ? t(k) : tr(k));
  let IDX = null, SHEETS = {}, PLACED = [], current = '';

  // ---- Page frame ----
  document.querySelector('main.wrap').innerHTML = `
    <h1 id="pf-title"></h1><p class="lead" id="pf-lead"></p>
    <div class="lang" role="group" aria-label="Language"><button type="button" data-lang="en">English</button><button type="button" data-lang="ml">മലയാളം</button></div>
    <form class="q" role="search"><input id="q" type="search" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Code"><button type="submit" id="pf-find"></button></form>
    <p class="status" id="status"></p><div id="out"></div><div class="groups" id="groups"></div><p class="foot" id="pf-foot"></p>`;
  const fr = document.createElement('iframe');
  Object.assign(fr, { className: 'src', src: 'index.html', title: 'Drawings data', tabIndex: -1 });
  fr.setAttribute('aria-hidden', 'true');
  document.body.appendChild(fr);

  function setLang(l) {
    lang = l; store.set('parts:lang', l);
    document.documentElement.lang = l;
    $('pf-title').textContent = tr(cfg.title); $('pf-lead').textContent = tr(cfg.lead);
    $('pf-find').textContent = t('find'); $('pf-foot').textContent = t('foot'); $('q').placeholder = tr(cfg.ph);
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    if (IDX) { $('status').textContent = t('ready')(IDX.size); renderGroups(); if (current) show(current, false); }
    else $('status').textContent = t('loading');
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  // ---- Bits ----
  const pcode = r => `${r.th === 17 ? '' : r.th + '-'}${r.s}-${r.n}`;
  const chip = (code, sub) => `<a class="chip" href="#${encodeURIComponent(code)}" data-code="${esc(code)}">${esc(code)}${sub ? ` <small>${esc(tr(sub))}</small>` : ''}</a>`;
  const refsHtml = refs => (refs && refs.length ? refs.map(r => `<a href="#${pcode(r)}" data-code="${pcode(r)}">${t('sheetRef')(r.th, r.s, r.n)}${r.tag ? ` (${esc(r.tag)})` : ''}</a>`).join(', ') : t('notCut'));
  const linksHtml = (ls, d3) => ((ls && ls.filter(Boolean).length) || d3 ? `<div class="links">${d3 ? `<a href="${d3}" target="_blank" rel="noopener">${t('show3d')} →</a>` : ''}${(ls || []).filter(Boolean).map(l => `<a href="${l.href}">${t('open')}: ${esc(tr(l.label))} →</a>`).join('')}</div>` : '');   // d3: link to the 3D view with the piece pinned
  const factsHtml = fs => `<dl class="facts">${fs.filter(f => f && f[1] != null && f[1] !== '').map(([k, v]) => `<dt>${esc(lab(k))}</dt><dd>${tr(v)}</dd>`).join('')}</dl>`;
  function sheetSvg(r) {
    const sh = SHEETS[r.th] && SHEETS[r.th][r.s - 1];
    if (!sh) return '';
    const me = sh.items.find(o => o.n === r.n);
    let g = `<rect x="0" y="0" width="${sh.L}" height="${sh.W}" fill="var(--sheet)" stroke="var(--muted)" stroke-width=".6"/>`;
    sh.items.forEach(o => {
      const hit = o === me;
      g += `<rect x="${o.x}" y="${o.y}" width="${o.l}" height="${o.w}" fill="${hit ? 'var(--hit)' : 'var(--cabfill)'}" stroke="${hit ? 'var(--hitline)' : 'var(--cab)'}" stroke-width="${hit ? 1.4 : .4}"/>`;
      const fs = Math.min(7, o.w * .7, o.l * .35);
      if (fs >= 2.5) g += `<text x="${o.x + o.l / 2}" y="${o.y + o.w / 2 + fs * .35}" font-size="${fs}" text-anchor="middle" ${hit ? 'font-weight="700"' : 'fill-opacity=".55"'}>${o.n}</text>`;
    });
    return `<figure><svg viewBox="-4 -4 ${sh.L + 8} ${sh.W + 8}" role="img" aria-label="sheet">${g}</svg><figcaption>${esc(t('sheetFig')(r.th, r.s))}</figcaption></figure>`;
  }

  // ---- Cards ----
  function renderItem(e, words, aliasOf) {
    const parts = (e.parts || []).map(p => {
      if (p.grp) return `<div class="grp">${esc(tr(p.grp))}</div>`;
      const hit = words && words.every(w => tr(p.name).toLowerCase().includes(w) || String(p.name.en || p.name).toLowerCase().includes(w));
      return `<details${hit ? ' class="hit" open' : ''}><summary><span class="n">${esc(tr(p.name))}</span><span class="sz">${esc(p.size || '')}</span>
        <span class="sub">${p.eb ? `${t('edge')}: ${esc(p.eb)} · ` : ''}${t('sheet')}: ${refsHtml(p.refs)}</span></summary>
        <div class="body">${p.join ? `<p class="joint"><b>${t('joins')}:</b> ${esc(tr(p.join))}</p>` : ''}${p.note ? `<p class="muted">${t('note')}: ${esc(p.note)}</p>` : ''}${p.view3d ? `<p><a href="${p.view3d}" target="_blank" rel="noopener">${t('show3d')} →</a></p>` : ''}</div></details>`;
    }).join('');
    const r = e.refs && e.refs[0];
    return `<article class="card"><h2><span class="code">${esc(e.code)}</span>${esc(tr(e.title))}</h2>
      ${aliasOf ? `<p class="alias">${esc(tr(aliasOf.alias.note))}</p>` : ''}
      ${factsHtml([...(e.facts || []), e.refs ? ['sheet', refsHtml(e.refs)] : null])}
      ${e.fig || r ? `<div class="figs">${e.fig ? tr(e.fig) : ''}${r ? sheetSvg(r) : ''}</div>` : ''}
      ${parts ? `<h3 class="sub">${t('parts')}</h3><div class="pieces">${parts}</div>` : ''}
      ${linksHtml(e.links, e.view3d)}</article>`;
  }
  function renderPiece(o, th, s) {
    const ow = IDX.get(o.owner);
    let join = null;
    if (ow && ow.parts) { const p = ow.parts.find(p => p.name && (p.name.en || p.name) === o.name); if (p && p.join) join = tr(p.join); }
    if (!join && ow && ow.join) join = tr(ow.join);
    return `<article class="card"><h2><span class="code">${pcode({ th, s, n: o.n })}</span>${esc(o.name)}</h2>
      ${factsHtml([
        ['piece', esc(t('sheetRef')(th, s, o.n))],
        ['cut', `<span class="big">${esc(o.cut)}</span> · ${th} mm`],
        ['edge', o.eb ? esc(o.eb) : null],
        ['owner', o.owner ? chip(o.owner, o.ownerSub) + (o.tag ? ` <span class="muted">${esc(o.tag)}</span>` : '') : null],
        ['joins', join ? esc(join) : null],
      ])}
      <div class="figs">${sheetSvg({ th, s, n: o.n })}</div>${linksHtml([IDX.sheetLink], o.view3d)}</article>`;
  }
  function renderGroups() {
    const g = {};
    IDX.forEach(e => { if (!e.hidden) (g[e.group] = g[e.group] || []).push(chip(e.code, e.sub)); });
    $('groups').innerHTML = cfg.groups.filter(x => g[x.key]).map(x => `<h3>${esc(tr(x))}</h3><div class="chips">${g[x.key].join('')}</div>`).join('');
  }

  // ---- Search ----
  function show(raw, push = true) {
    const q = String(raw || '').trim().toUpperCase().replace(/\s+/g, ' ');
    current = q; const out = $('out');
    if (!q) { out.innerHTML = ''; return; }
    if (push) history.replaceState(null, '', `#${encodeURIComponent(q)}`);
    const fin = html => { out.innerHTML = html; $('q').value = q; };
    const m = q.match(/^(?:(8|12|17)\s*(?:MM)?\s*[-\/ ]\s*)?(\d{1,2})\s*[-\/#. ]\s*#?(\d{1,3})$/);
    if (m && Object.keys(SHEETS).length) {
      const th = m[1] ? +m[1] : 17, s = +m[2], n = +m[3], sh = SHEETS[th] && SHEETS[th][s - 1], o = sh && sh.items.find(x => x.n === n);
      return fin(o ? renderPiece(o, th, s) : `<p class="err">${esc(t('noPiece')(th, s, n, sh ? sh.items.length : 0, (SHEETS[th] || []).length))}</p>`);
    }
    const one = e => (e.alias ? renderItem(IDX.get(e.alias.to), null, e) : renderItem(e));
    const code = q.replace(/\s/g, '');
    if (IDX.has(code)) return fin(one(IDX.get(code)));
    const [first, ...rest] = q.split(' ');
    const e = IDX.get(first);
    if (e && rest.length) {
      const target = e.alias ? IDX.get(e.alias.to) : e;
      fin(renderItem(target, rest.map(w => w.toLowerCase()), e.alias ? e : null));
      const h = out.querySelector('details.hit'); if (h) h.scrollIntoView({ block: 'center' });
      return;
    }
    const words = q.toLowerCase().split(' ');
    const hits = [...IDX.values()].filter(x => {
      const text = [x.code, x.title && x.title.en || x.title, x.title && x.title.ml, x.search, x.alias && x.alias.note.en].filter(Boolean).join(' ').toLowerCase().replace(/×/g, 'x');
      return words.every(w => text.includes(w.replace(/×/g, 'x')));
    });
    if (hits.length === 1) return fin(one(hits[0]));
    if (hits.length) return fin(`<p>${esc(t('many')(q, hits.length))}</p><div class="chips">${hits.slice(0, 40).map(h => chip(h.code, h.sub || h.title)).join('')}</div>`);
    const near = [...IDX.keys()].filter(k => k[0] === code[0]).slice(0, 20);
    fin(`<p class="err">${esc(t('none')(q))}</p>${near.length ? `<p>${t('mean')}</p><div class="chips">${near.map(k => chip(k)).join('')}</div>` : ''}`);
  }
  document.addEventListener('click', ev => {
    const a = ev.target.closest('[data-code]');
    if (!a) return;
    ev.preventDefault(); show(a.dataset.code); window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.querySelector('form.q').addEventListener('submit', ev => { ev.preventDefault(); show($('q').value); $('q').blur(); });
  addEventListener('hashchange', () => { const h = decodeURIComponent(location.hash.slice(1)); if (h && h.toUpperCase() !== current) show(h, false); });

  // ---- Start: read the drawings page ----
  setLang(lang);
  function start() {
    try {
      const w = fr.contentWindow, D = fr.contentDocument;
      if (!w || !D || D.readyState !== 'complete' || !D.querySelector('.toc')) return false;   // wait for the page script to finish (it adds the section menu last)
      const find = (start, label) => {
        const s = [...D.querySelectorAll('section.sheet')].find(s => (s.querySelector('h2') || {}).textContent?.trim().startsWith(start));
        return s && s.id ? { href: `index.html#${s.id}`, label: label || start } : null;
      };
      const data = cfg.build(w, find);
      IDX = new Map(); data.items.forEach(i => IDX.set(i.code.toUpperCase(), i));
      SHEETS = data.sheets || {};
      IDX.sheetLink = find('Sheet cutting layout') || find('Cut list');
      setLang(lang);
      const h = decodeURIComponent(location.hash.slice(1)); if (h) show(h, false);
      return true;
    } catch (err) { $('status').innerHTML = `<span class="err">${esc(t('fileErr'))}</span>`; console.error(err); return true; }
  }
  fr.addEventListener('load', () => { let n = 0; const tick = () => { if (!start() && n++ < 80) setTimeout(tick, 100); }; tick(); });

  // helpers for the build functions
  return null;
};
// Shared helpers for build functions
window.partsKit = {
  // sheet layout from a page NEST ({17: [...], 8: [...]}) after the page has numbered its pieces (it.n, it.x, it.yy)
  sheetsFromNest(NEST, SHEET, map) {
    const out = {};
    Object.keys(NEST).forEach(th => {
      out[th] = NEST[th].map(s => {
        const items = [];
        s.strips.forEach(st => st.segs.forEach(sg => sg.items.forEach(it => items.push({ n: it.n, x: it.x, y: it.yy, l: it.l, w: it.w, ...map(it.p, it) }))));
        return { L: SHEET.L, W: SHEET.W, items };
      });
    });
    return out;
  },
  refsWhere(sheets, test) {
    const r = [];
    Object.keys(sheets).forEach(th => sheets[th].forEach((s, si) => s.items.forEach(o => { if (test(o)) r.push({ th: +th, s: si + 1, n: o.n, tag: o.tag }); })));
    return r;
  },
  // hinge centres from the shutter top: 9 from each end, the rest evenly between
  hingeYs(h, n, end = 9) { return n < 2 ? [] : Array.from({ length: n }, (_, k) => end + k * (h - 2 * end) / (n - 1)); },
  hw(w, id = 'hwKey') {
    const rows = (w.HW_KEYS && w.HW_KEYS[id]) || [];
    return rows.map(h => ({
      code: `H${h.n}`, group: 'hw', title: h.name, sub: String(h.name).split(/[,(+]/)[0].trim(),
      facts: [['qty', `<span class="big">${h.qty}</span>`], ['where', h.where]],
      links: [h.fix ? { href: `index.html${h.fix}`, label: h.fixT } : null],
    }));
  },
};
