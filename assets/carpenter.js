/* Carpenter guide filler: loads a drawing page (kitchen/index.html, tv/index.html) in a hidden frame and copies its drawings and tables
   into the guide, so the guide always shows the same sizes as the drawings. No numbers are typed twice.
   Slots in the guide page:
     data-svg="id"            first <svg> inside #id, or a selector starting with # . [ (data-cap: also its figure caption)
     data-figs="selector"     every <figure> matching the selector, drawing + caption
     data-table="selector"    a table (data-drop="where,bought": drop the columns whose heading contains these words)
     data-sheets="selector"   every .nsheet (sheet cutting layout): title, drawing, cutting order, piece table without "Where"
     data-text="selector"     the text of an element (data-drop-words="click|tap": leave out sentences with these words); data-count="selector": how many match
     data-html="selector"     a copy of an element (lists, notes)
   data-from="page.html" on a slot: fill it from that page instead (its own hidden frame).
   window.CARP_EXTRA(win, doc), if the guide defines it, runs last with the drawing page's window (for drawings made from its data).
   SVG styles come from the drawing page's CSS, so they are copied onto each element (light theme).
   Usage: <script src="../assets/carpenter.js" data-src="index.html"></script> at the end of the body (data-wait="selector": wait until the drawing page has it). Sets <html data-ready="1"> when done. */
(function () {
  const me = document.currentScript, src = me.dataset.src;
  const PROPS = ['fill', 'fill-opacity', 'fill-rule', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-opacity', 'stroke-linecap', 'stroke-linejoin', 'opacity',
    'font-family', 'font-size', 'font-weight', 'font-style', 'text-anchor', 'dominant-baseline', 'letter-spacing', 'visibility', 'display', 'paint-order', 'text-transform'];
  function cloneSvg(s) {
    const c = s.cloneNode(true), win = s.ownerDocument.defaultView, a = [s, ...s.querySelectorAll('*')], b = [c, ...c.querySelectorAll('*')];
    a.forEach((e, i) => { const cs = win.getComputedStyle(e); b[i].setAttribute('style', PROPS.map(p => `${p}:${cs.getPropertyValue(p)}`).join(';')); b[i].removeAttribute('class'); });
    c.removeAttribute('width'); c.removeAttribute('height'); c.style.width = '100%'; c.style.height = 'auto'; c.style.display = 'block';
    c.querySelectorAll('a').forEach(x => x.replaceWith(...x.childNodes));
    return c;
  }
  const words = el => (el.dataset.drop || '').split(',').map(w => w.trim().toLowerCase()).filter(Boolean);
  function cloneTable(t, drop) {
    const c = t.cloneNode(true);
    c.querySelectorAll('button, input, .noprint, .pc, .in3d, summary').forEach(x => x.remove());   // .pc = price columns: never in a guide; .in3d = screen links
    c.querySelectorAll('details').forEach(x => x.replaceWith(...x.childNodes));   // printed: show the list inside
    c.querySelectorAll('a').forEach(x => x.replaceWith(...x.childNodes));
    const head = c.tHead ? c.tHead.rows[0] : c.rows[0];
    if (head && drop.length) {
      const cols = [...head.cells].map((h, i) => drop.some(w => h.textContent.toLowerCase().includes(w)) ? i : -1).filter(i => i >= 0), n = head.cells.length;
      [...c.rows].forEach(r => {
        if (r.cells.length === n) cols.slice().reverse().forEach(i => r.cells[i].remove());
        else if (r.cells.length === 1) r.cells[0].colSpan = Math.max(1, n - cols.length);
      });
    }
    c.removeAttribute('id');
    return c;
  }
  function figure(f) {
    const out = document.createElement('figure'), s = f.querySelector('svg'), cap = f.querySelector('figcaption');
    if (s) out.appendChild(cloneSvg(s));
    if (cap) { const k = document.createElement('figcaption'); k.innerHTML = cap.innerHTML; k.querySelectorAll('a').forEach(x => x.replaceWith(...x.childNodes)); out.appendChild(k); }
    return out;
  }
  function fill(d, from) {
    const $$ = sel => [...document.querySelectorAll(sel)].filter(h => (h.dataset.from || src) === from);   // data-from="page.html": a slot filled from another page
    const q = sel => d.querySelector(sel), qa = sel => [...d.querySelectorAll(sel)];
    $$('[data-svg]').forEach(h => {
      const box = q(/^[#.\[]/.test(h.dataset.svg) ? h.dataset.svg : '#' + h.dataset.svg), s = box && (box.tagName.toLowerCase() === 'svg' ? box : box.querySelector('svg'));
      h.textContent = ''; if (!s) { h.textContent = 'missing drawing ' + h.dataset.svg; return; }
      if ('cap' in h.dataset) { const f = box.closest('figure'); h.appendChild(f ? figure(f) : cloneSvg(s)); } else h.appendChild(cloneSvg(s));
    });
    $$('[data-figs]').forEach(h => { h.textContent = ''; qa(h.dataset.figs).forEach(f => h.appendChild(figure(f))); });
    $$('[data-table]').forEach(h => { const t = q(h.dataset.table); h.textContent = ''; if (t) h.appendChild(cloneTable(t.tagName === 'TABLE' ? t : t.querySelector('table'), words(h))); else h.textContent = 'missing table ' + h.dataset.table; });
    $$('[data-sheets]').forEach(h => {
      h.textContent = '';
      qa(h.dataset.sheets).forEach(n => {
        const o = document.createElement('div'); o.className = 'nsheet';
        const t = n.querySelector('h3'), s = n.querySelector('svg'), ol = n.querySelector('ol'), tb = n.querySelector('table');
        if (t) { const k = document.createElement('h3'); k.textContent = t.textContent; o.appendChild(k); }
        if (s) o.appendChild(cloneSvg(s));
        if (ol) { const k = ol.cloneNode(true); k.removeAttribute('class'); o.appendChild(k); }
        if (tb) o.appendChild(cloneTable(tb, ['where']));
        h.appendChild(o);
      });
    });
    $$('[data-text]').forEach(h => { const e = q(h.dataset.text); let t = e ? e.textContent.trim() : '';
      if (h.dataset.dropWords) { const re = new RegExp(h.dataset.dropWords, 'i'); t = t.split(/(?<=\.)\s+/).filter(x => !re.test(x)).join(' '); }
      h.textContent = t; });
    $$('[data-html]').forEach(h => { const e = q(h.dataset.html); h.textContent = ''; if (e) { const c = e.cloneNode(true); c.querySelectorAll('a').forEach(x => x.replaceWith(...x.childNodes)); c.removeAttribute('id'); h.appendChild(c); } });
    $$('[data-count]').forEach(h => { h.textContent = String(qa(h.dataset.count).length); });
  }
  const froms = [src, ...[...document.querySelectorAll('[data-from]')].map(h => h.dataset.from)].filter((x, i, l) => l.indexOf(x) === i);
  let left = froms.length;
  froms.forEach(from => {
    const f = document.createElement('iframe'); f.className = 'carp-src'; f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1; f.src = from;
    f.addEventListener('load', () => {
      const d = f.contentDocument; d.documentElement.setAttribute('data-theme', 'light');
      const go = () => { try { fill(d, from); if (from === src && window.CARP_EXTRA) window.CARP_EXTRA(f.contentWindow, d); } catch (e) { console.error(e); } f.remove(); if (!--left) document.documentElement.dataset.ready = '1'; };
      const wait = from === src && me.dataset.wait, t0 = Date.now();   // data-wait="selector": the drawing page draws late (after a fetch); wait for it (max 15 s)
      const tick = () => (!wait || d.querySelector(wait) || Date.now() - t0 > 15000) ? setTimeout(go, 400) : setTimeout(tick, 150);
      tick();
    });
    document.body.appendChild(f);
  });
})();
