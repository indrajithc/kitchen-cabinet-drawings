/* Shared "Buying list" cards for every project page.
   renderBuy(listId, totalId, items, totalLabel, opts)  (opts.noPrice: quantities only, no prices anywhere on the page)
   item = { icon, name, spec, qty, unit, lo, hi, note, ref?, see?, bought?, got? }  (ref = link to the drawing, see = its label; bought = what was bought, no price; got = bought quantity, shown next to Need)  (lo / hi = price each in ₹)
   Prices show on screen only; site.css hides them in print and in the PDF. */
window.BUY_ICON = {
  board: '<rect x="8" y="22" width="44" height="6" rx="1"/><rect x="11" y="15" width="44" height="6" rx="1"/><rect x="14" y="8" width="44" height="6" rx="1"/><path d="M8 34h44M8 38h30" stroke-dasharray="2 2"/>',
  board8: '<rect x="8" y="20" width="48" height="3" rx="1"/><rect x="11" y="14" width="48" height="3" rx="1"/><rect x="14" y="8" width="48" height="3" rx="1"/><path d="M8 32h48" stroke-dasharray="2 2"/>',
  ply: '<rect x="8" y="16" width="48" height="10" rx="1"/><path d="M8 19.5h48M8 23h48"/><path d="M8 32h48" stroke-dasharray="2 2"/>',
  hinge: '<circle cx="16" cy="24" r="10"/><circle cx="16" cy="24" r="5"/><path d="M26 21h18v6H26M44 18h12v12H44z"/><circle cx="50" cy="24" r="2"/>',
  smallhinge: '<rect x="12" y="14" width="16" height="20" rx="2"/><rect x="36" y="14" width="16" height="20" rx="2"/><path d="M28 24h8"/><circle cx="20" cy="24" r="2"/><circle cx="44" cy="24" r="2"/>',
  barrel: '<rect x="10" y="20" width="22" height="8" rx="4"/><rect x="32" y="20" width="22" height="8" rx="4"/><path d="M21 28v10M43 20V10"/><circle cx="32" cy="24" r="1.5"/>',
  slide: '<rect x="6" y="18" width="52" height="7" rx="2"/><rect x="14" y="26" width="44" height="5" rx="2"/><circle cx="12" cy="21.5" r="1.5"/><circle cx="52" cy="21.5" r="1.5"/>',
  basket: '<path d="M14 6v38M50 6v38"/><rect x="14" y="10" width="36" height="8"/><rect x="14" y="22" width="36" height="8"/><rect x="14" y="34" width="36" height="8"/><path d="M22 10v8M30 10v8M38 22v8M26 34v8"/>',
  leg: '<rect x="20" y="6" width="24" height="5" rx="1"/><path d="M26 11v18h12V11M29 29v8h6v-8"/><ellipse cx="32" cy="40" rx="10" ry="3"/>',
  packer: '<path d="M12 36h40l-6-8H18z"/><path d="M16 26h32l-5-7H21z"/><path d="M28 36v-8M36 36v-8"/>',
  clip: '<path d="M18 8h28v8H38v20a6 6 0 0 1-12 0V16h-8z"/><circle cx="32" cy="12" r="2"/>',
  hanger: '<rect x="8" y="10" width="26" height="28" rx="2"/><path d="M34 18h12l8-6v24l-8-6H34"/><circle cx="21" cy="24" r="3"/>',
  pin: '<path d="M10 24h22M32 16h6v16h-6zM38 20h16v8H38"/>',
  sinkclip: '<path d="M10 12h40M18 12v10h18l6-10M36 22v12"/><rect x="30" y="34" width="12" height="4"/>',
  flat: '<rect x="4" y="20" width="56" height="7" rx="1"/><path d="M4 31h56" stroke-dasharray="2 2"/>',
  liner: '<path d="M8 14h48v22H8z"/><path d="M8 14l6-6h48l-6 6M56 36l6-6V8"/>',
  duct: '<path d="M8 12c8 0 8 24 16 24s8-24 16-24 8 24 16 24"/><ellipse cx="8" cy="24" rx="3" ry="12"/><ellipse cx="56" cy="24" rx="3" ry="12"/>',
  band: '<circle cx="28" cy="24" r="16"/><circle cx="28" cy="24" r="6"/><path d="M44 24h16"/>',
  screw: '<path d="M14 18h12v12H14zM26 22h26l6 2-6 2H26"/><path d="M30 22l2 4M36 22l2 4M42 22l2 4"/>',
  glue: '<path d="M24 16h16v26H24zM28 16V9h8v7M30 9l2-5 2 5"/><path d="M24 26h16"/>',
  bracket: '<path d="M16 8v32h32v-8H24V8z"/><circle cx="20" cy="16" r="1.5"/><circle cx="20" cy="26" r="1.5"/><circle cx="32" cy="36" r="1.5"/><circle cx="42" cy="36" r="1.5"/>',
  anchor: '<path d="M8 20h8v8H8zM16 22h30l4-2v8l-4-2H16"/><path d="M24 20v-2M30 20v-2M36 20v-2M24 28v2M30 28v2M36 28v2"/>',
  conduit: '<path d="M6 18h40a8 8 0 0 1 8 8v16M6 26h40v16"/><rect x="2" y="16" width="6" height="12" rx="1"/>',
  socket: '<rect x="10" y="8" width="44" height="32" rx="3"/><circle cx="24" cy="24" r="7"/><circle cx="22" cy="22" r="1"/><circle cx="26" cy="22" r="1"/><circle cx="24" cy="27" r="1"/><rect x="38" y="16" width="8" height="16" rx="1"/>',
  sink: '<path d="M6 14h52"/><path d="M12 14v12q0 8 8 8h24q8 0 8-8V14"/><circle cx="32" cy="28" r="2.5"/><path d="M6 40h12M46 40h12" stroke-dasharray="2 2"/>',
  tube: '<rect x="6" y="16" width="44" height="14" rx="1"/><path d="M50 16l8 3v14l-8-3"/><path d="M50 16v14"/>',
  mat: '<path d="M8 12h48v24H8z"/><path d="M14 12v24M22 12v24M30 12v24M38 12v24M46 12v24M8 20h48M8 28h48"/>',
  pad: '<rect x="14" y="18" width="36" height="12" rx="3"/><path d="M20 30v4M44 30v4"/>',
  rod: '<path d="M8 22h48"/><rect x="6" y="16" width="5" height="14" rx="1"/><rect x="53" y="16" width="5" height="14" rx="1"/><path d="M8 26h48"/>',
  paint: '<path d="M16 14h32v26H16z"/><ellipse cx="32" cy="14" rx="16" ry="4"/><path d="M20 10c4-6 20-6 24 0"/>',
  mirror: '<rect x="20" y="4" width="24" height="40" rx="2"/><path d="M26 14l8-6M26 22l14-10M30 30l10-8"/>',
  lock: '<circle cx="32" cy="24" r="12"/><circle cx="32" cy="22" r="3"/><path d="M32 25v5"/>',
  handle: '<path d="M10 30v-8h44v8"/><path d="M10 22h44"/><circle cx="14" cy="30" r="2"/><circle cx="50" cy="30" r="2"/>',
};
window.renderBuy = function (listId, totalId, items, label, opts) {
  const noPrice = opts && opts.noPrice;
  const rs = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const plural = (q, u) => q > 1 && !['m', 'kg'].includes(u) ? (u === 'box' ? 'boxes' : u.endsWith('s') ? u : u + 's') : u;
  let lo = 0, hi = 0;
  document.getElementById(listId).innerHTML = items.map(it => {
    if (noPrice) return `<article class="buy${it.bought ? ' got' : ''}"><svg viewBox="0 0 64 48" aria-hidden="true">${window.BUY_ICON[it.icon] || ''}</svg>
      <div><h3>${it.name}</h3>${it.spec ? `<p>${it.spec}</p>` : ''}${it.note ? `<p class="for">For: ${it.note}</p>` : ''}${it.ref ? `<p class="for">Where: <a href="${it.ref}">${it.see}</a></p>` : ''}${it.bought ? `<p class="got">✓ Bought: ${it.bought}</p>` : ''}</div>
      <div class="price"><b>Need: ${it.qty} ${plural(it.qty, it.unit)}</b>${it.got != null ? `<b class="gotq">Bought: ${it.got}</b>` : ''}</div></article>`;
    lo += it.qty * it.lo; hi += it.qty * it.hi;
    const each = it.lo === it.hi ? rs(it.lo) : `${rs(it.lo)} – ${rs(it.hi)}`;
    const tot = it.lo === it.hi ? rs(it.qty * it.lo) : `${rs(it.qty * it.lo)} – ${rs(it.qty * it.hi)}`;
    return `<article class="buy${it.bought ? ' got' : ''}"><svg viewBox="0 0 64 48" aria-hidden="true">${window.BUY_ICON[it.icon] || ''}</svg>
      <div><h3>${it.name}</h3>${it.spec ? `<p>${it.spec}</p>` : ''}${it.note ? `<p class="for">For: ${it.note}</p>` : ''}${it.ref ? `<p class="for">Where: <a href="${it.ref}">${it.see}</a></p>` : ''}${it.bought ? `<p class="got">✓ Bought: ${it.bought}</p>` : ''}</div>
      <div class="price"><b>${it.qty} ${plural(it.qty, it.unit)}</b><span>${each} each</span><strong>${tot}</strong></div></article>`;
  }).join('');
  const r100 = n => rs(Math.round(n / 100) * 100);
  if (totalId && !noPrice) document.getElementById(totalId).innerHTML = `${label || 'Materials and hardware'}: <b>about ${r100(lo)} – ${r100(hi)}</b>.`;
  return { lo, hi };
};
