/* Shared helpers for the "Hardware locations" and "Fixing details" sheets.
   hwTag(svg, label, [px, py], [tx, ty], r, fs): leader line from a point to a numbered circle.
   hwKey(tableId, rows): key table (rows are also kept in window.HW_KEYS[tableId] for parts.html). row = { n, mark (inner SVG for a 16 × 12 box), name, qty, where, fix (href), fixT (label) } */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (tag, a, p, t) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (t != null) e.textContent = t; if (p) p.appendChild(e); return e; };
  window.hwTag = function (s, label, p, q, r = 6, fs) {
    mk('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: 'var(--ink)', 'stroke-width': r / 15 }, s);
    mk('circle', { cx: q[0], cy: q[1], r, fill: 'var(--sheet)', stroke: 'var(--ink)', 'stroke-width': r / 7.5 }, s);
    const f = fs || r * 0.85;
    mk('text', { x: q[0], y: q[1] + f * 0.36, 'text-anchor': 'middle', style: `font-size:${f}px;font-family:var(--sans);font-weight:600;fill:var(--ink)` }, s, label);
  };
  window.hwKey = function (id, rows) {
    (window.HW_KEYS = window.HW_KEYS || {})[id] = rows;   // read by the Parts finder pages
    document.getElementById(id).innerHTML = '<thead><tr><th>No.</th><th>Mark</th><th>Item</th><th>Qty</th><th>Where exactly</th><th>How to fix</th></tr></thead><tbody>' +
      rows.map(h => `<tr><td class="code">H${h.n}</td><td><svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">${h.mark || ''}</svg></td><td>${h.name}</td><td class="num">${h.qty}</td><td>${h.where}</td><td>${h.fix ? `<a href="${h.fix}">${h.fixT}</a>` : h.fixT || ''}</td></tr>`).join('') + '</tbody>';
  };
})();
