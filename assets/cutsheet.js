// Cutting sheets for tile / stone workers: one SVG per tile or slab, with every piece, its size,
// the cut-outs (sink, hob, basin hole) with their distances from the piece edges, the edges to mitre 45°,
// and which edge goes to the wall / the front. Used by misc/index.html (basin boxes) and kitchen/index.html (slab).
// cutSheets(el, { L, W, s, what, pieces }, sheets)
//   pieces: true → draw only the cut pieces (no sheet outline / offcut, no sheet size), for tiles whose size is not fixed yet
//   L × W: sheet size in cm (drawn with L across); s: px per cm; what: 'Tile' or 'Slab'
//   sheets: [{ name, pieces: [{ x, y, w, h, t, m: 'tlbr' (mitred edges), e: { t: 'wall', b: 'front', ... },
//            holes: [{ x, y, w, h, t, outer: [ox, oy, ow, oh] (basin / sink rim, dashed), bowl: [bx, by, bw, bh] (bowl edge, dotted: the stone/tile overhangs it), r }] }] }]
window.cutSheets = function (el, o, sheets) {
  const s = o.s, P = 34, f = n => Math.round(n * 10) / 10;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  let h = '';
  sheets.forEach((sh, i) => {
    const L = o.pieces ? Math.max(...sh.pieces.map(p => p.x + p.w)) : o.L, Wd = o.pieces ? Math.max(...sh.pieces.map(p => p.y + p.h)) : o.W;
    const vw = L * s + 2 * P, vh = Wd * s + 2 * P + 10, X = x => P + x * s, Y = y => P + 6 + y * s;
    let g = o.pieces ? '' : `<rect x="${X(0)}" y="${Y(0)}" width="${o.L * s}" height="${o.W * s}" fill="var(--wallfill, #eef1f1)" stroke="var(--muted)" stroke-dasharray="4 3"/>`;
    g += `<text x="${X(0)}" y="${P - 10}" style="font-weight:600;font-size:12px">${o.pieces ? esc(sh.name || '') : `${esc(o.what)} ${i + 1} · ${o.L} × ${o.W}${sh.name ? ' · ' + esc(sh.name) : ''}`}</text>`;
    sh.pieces.forEach(p => {
      g += `<rect x="${X(p.x)}" y="${Y(p.y)}" width="${p.w * s}" height="${p.h * s}" fill="${p.fill || '#f6efe9'}" stroke="var(--ink)" stroke-width="1.2"/>`;
      const big = p.h * s > 34 && p.w * s > 90, cx = X(p.x + p.w / 2), cy = Y(p.y + p.h / 2);
      const holeAt = (p.holes || []).length && big;
      if (!holeAt) g += `<text x="${cx}" y="${cy + (big ? -2 : 4)}" text-anchor="middle" style="font-size:${big ? 11 : 9}px;font-weight:600">${esc(p.t)}${big ? '' : ' ' + f(p.w) + ' × ' + f(p.h)}</text>`;
      if (big && !holeAt) g += `<text x="${cx}" y="${cy + 12}" text-anchor="middle" class="dimt" style="font-size:10px">${f(p.w)} × ${f(p.h)}</text>`;
      if (big && holeAt) g += `<text x="${X(p.x) + 14}" y="${Y(p.y) + 13}" style="font-size:10.5px;font-weight:600">${esc(p.t)} <tspan class="dimt" style="font-weight:400">${f(p.w)} × ${f(p.h)}</tspan></text>`;
      // mitred edges: thick orange line on the edge
      const E = { t: [p.x, p.y, p.x + p.w, p.y], b: [p.x, p.y + p.h, p.x + p.w, p.y + p.h], l: [p.x, p.y, p.x, p.y + p.h], r: [p.x + p.w, p.y, p.x + p.w, p.y + p.h] };
      [...(p.m || '')].forEach(k => { const [a, b, c, d] = E[k]; g += `<line x1="${X(a)}" y1="${Y(b)}" x2="${X(c)}" y2="${Y(d)}" stroke="#e07a1f" stroke-width="3.5"/>`; });
      // edge names (wall / front)
      Object.entries(p.e || {}).forEach(([k, t]) => {
        if (k === 't') g += `<text x="${holeAt ? X(p.x + p.w * 0.9) : cx}" y="${Y(p.y) + 10}" text-anchor="middle" class="lbl" style="font-size:8.5px">${esc(t)}</text>`;
        if (k === 'b') g += `<text x="${holeAt ? X(p.x + p.w * 0.22) : cx}" y="${Y(p.y + p.h) - 3}" text-anchor="middle" class="lbl" style="font-size:8.5px">${esc(t)}</text>`;
        if (k === 'l') g += `<text x="${X(p.x) + 9}" y="${cy - 16}" text-anchor="middle" class="lbl" style="font-size:8.5px" transform="rotate(-90 ${X(p.x) + 9} ${cy - 16})">${esc(t)}</text>`;
        if (k === 'r') g += `<text x="${X(p.x + p.w) - 3}" y="${cy - 14}" text-anchor="end" class="lbl" style="font-size:8.5px">${esc(t)}</text>`;
      });
      (p.holes || []).forEach(q => {
        const hx = p.x + q.x, hy = p.y + q.y;
        if (q.outer) { const [ox, oy, ow, oh] = q.outer; g += `<rect x="${X(p.x + ox)}" y="${Y(p.y + oy)}" width="${ow * s}" height="${oh * s}" fill="none" stroke="var(--dim)" stroke-dasharray="4 3"/>`; }
        if (q.bowl) { const [bx, by, bw, bh] = q.bowl; g += `<rect x="${X(p.x + bx)}" y="${Y(p.y + by)}" width="${bw * s}" height="${bh * s}" rx="${(q.r || 0) * s}" fill="#fff" stroke="var(--dim)" stroke-dasharray="1.5 2"/>`; }
        g += `<rect x="${X(hx)}" y="${Y(hy)}" width="${q.w * s}" height="${q.h * s}" rx="${(q.r || 0) * s}" fill="#fff" stroke="var(--ink)" stroke-width="1.4"/>`;
        g += `<text x="${X(hx + q.w / 2)}" y="${Y(hy + q.h / 2) - 2}" text-anchor="middle" style="font-size:9.5px;font-weight:600">${esc(q.t)}</text>`;
        g += `<text x="${X(hx + q.w / 2)}" y="${Y(hy + q.h / 2) + 10}" text-anchor="middle" class="dimt" style="font-size:9.5px">${f(q.w)} × ${f(q.h)}</text>`;
        // distances from the piece's left and top edges
        const my = Y(hy + q.h / 2) + 22, mx = X(hx + q.w / 2) + 22;
        if (q.x > 0) g += `<line class="dim" x1="${X(p.x)}" y1="${my}" x2="${X(hx)}" y2="${my}"/><text x="${(X(p.x) + X(hx)) / 2}" y="${my - 3}" text-anchor="middle" class="dimt" style="font-size:9.5px">${f(q.x)}</text>`;
        const rgt = p.w - q.x - q.w; if (rgt > 0) g += `<line class="dim" x1="${X(hx + q.w)}" y1="${my}" x2="${X(p.x + p.w)}" y2="${my}"/><text x="${(X(hx + q.w) + X(p.x + p.w)) / 2}" y="${my - 3}" text-anchor="middle" class="dimt" style="font-size:9.5px">${f(rgt)}</text>`;
        if (q.y > 0) g += `<line class="dim" x1="${mx}" y1="${Y(p.y)}" x2="${mx}" y2="${Y(hy)}"/><text x="${mx + 4}" y="${(Y(p.y) + Y(hy)) / 2 + 4}" class="dimt" style="font-size:9.5px">${f(q.y)}</text>`;
        const bot = p.h - q.y - q.h; if (bot > 0) g += `<line class="dim" x1="${mx}" y1="${Y(hy + q.h)}" x2="${mx}" y2="${Y(p.y + p.h)}"/><text x="${mx + 4}" y="${(Y(hy + q.h) + Y(p.y + p.h)) / 2 + 4}" class="dimt" style="font-size:9.5px">${f(bot)}</text>`;
      });
    });
    h += `<figure class="cutsheet"><svg viewBox="0 0 ${vw} ${vh}"${o.pieces ? ` style="max-width:${vw * 1.15}px"` : ''} role="img" aria-label="${esc(o.what)} ${i + 1} cutting layout">${g}</svg></figure>`;
  });
  if (o.note !== false) h += `<p class="note"><span style="display:inline-block;width:22px;height:4px;background:#e07a1f;vertical-align:middle"></span> = edge cut at 45° (mitre). Dashed outline = the ${esc(o.what.toLowerCase())} itself; the rest is offcut. Distances to each cut-out are from the piece edges.</p>`;
  el.innerHTML = h;
};
