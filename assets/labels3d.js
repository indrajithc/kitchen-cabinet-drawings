/* Labels for the 3D pages (tv/, beds/, wardrobes/ 3d.html; the kitchen has the same feature in its own script).
   Every mesh that carries userData.code (and userData.piece, the piece name) gets a sticker printed on one of its
   faces when the Labels button is on. Pointing at a piece paints it yellow and names it; a click or tap pins it,
   with a link to it in the Parts finder (click empty space, × or Esc to let go).

   const labels = Labels3D({ THREE, scene, camera, renderer, stage, button, controls (for pin focus),
     room: () => ({ x, z }),      where the viewer stands: flat stickers read from there
     link: (code, piece) => '…',  Parts finder search for the piece (default: the code)
   });
   labels.refresh()  after (re)building the model, while it is at rest (shutters shut, bed down)
   labels.set(on)

   Mesh tags: userData = { code, piece, face: [x, y, z] (optional face to print on, world axes), front (true: shutter or
   drawer front, white sticker with the code only), max (largest sticker height, cm), grp (optional:
   pieces sharing a grp face into the middle of that group; default the code) }. Stickers go on the face toward the
   middle of the group, or on the face given. Box geometry only (or an extruded flat board tagged flatBoard: true); other shapes are named by the highlight. */
window.Labels3D = function (o) {
  const { THREE, scene, camera, renderer, stage, button } = o;
  const link = o.link || (code => code);
  if (!document.getElementById('labels3d-css')) {
    const st = document.createElement('style'); st.id = 'labels3d-css';
    st.textContent = `.l3tip { pointer-events: none; } .l3tip.pin { pointer-events: auto; }
      .l3tip i { font-style: normal; color: #c9d2d3; margin-left: 6px; }
      .l3tip button { margin-left: 8px; border: 0; background: none; color: #fff; font-size: 15px; line-height: 1; cursor: pointer; padding: 0 2px; min-height: 0; }
      .l3tip { position: absolute; z-index: 3; max-width: calc(100% - 16px); padding: 6px 9px; border-radius: 6px; background: rgba(29,42,46,.94); color: #fff;
      font: 13px/1.35 var(--sans, system-ui, sans-serif); box-shadow: 0 2px 8px rgba(0,0,0,.3); }
      .l3tip b { font-family: var(--mono, ui-monospace, monospace); color: #f3c64b; }
      .l3tip a { color: #8fd6dd; font-weight: 600; margin-left: 6px; white-space: nowrap; }`;
    document.head.appendChild(st);
  }
  const tip = document.createElement('div'); tip.className = 'l3tip'; tip.hidden = true; stage.appendChild(tip);
  let on = false, stickers = [];
  const AX = ['x', 'y', 'z'];
  const axisOf = v => { const a = [Math.abs(v.x), Math.abs(v.y), Math.abs(v.z)], i = a.indexOf(Math.max(...a)); return { a: AX[i], s: Math.sign([v.x, v.y, v.z][i]) || 1 }; };

  function tex(text, front) {
    const c = document.createElement('canvas'), x = c.getContext('2d'), H = 64, f = 'bold 40px ui-monospace, Menlo, Consolas, monospace';
    x.font = f; const W = Math.ceil(x.measureText(text).width) + 28; c.width = W; c.height = H; x.font = f;
    x.fillStyle = front ? 'rgba(255,255,255,.95)' : 'rgba(31,111,120,.92)'; x.strokeStyle = '#134a50'; x.lineWidth = 4;
    x.beginPath(); if (x.roundRect) x.roundRect(2, 2, W - 4, H - 4, 10); else x.rect(2, 2, W - 4, H - 4); x.fill(); x.stroke();
    x.fillStyle = front ? '#1d2a2e' : '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, W / 2, H / 2 + 2);
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4;
    return { t, aspect: W / H };
  }
  function sticker(mesh, centres, room) {
    const g = mesh.geometry;
    if (!g || (g.type !== 'BoxGeometry' && !(g.type === 'ExtrudeGeometry' && mesh.userData.flatBoard))) return;   // extruded flat boards opt in with userData.flatBoard
    g.computeBoundingBox();
    const lb = g.boundingBox, size = lb.getSize(new THREE.Vector3()), c = lb.getCenter(new THREE.Vector3());
    const qi = mesh.getWorldQuaternion(new THREE.Quaternion()).invert();
    const toLocal = v => v.clone().applyQuaternion(qi);
    const up = axisOf(toLocal(new THREE.Vector3(0, 1, 0)));
    const { code, piece, face } = mesh.userData;
    const front = !!mesh.userData.front;   // shutters and drawer fronts: white sticker with the code only
    let n;
    if (face) n = axisOf(toLocal(new THREE.Vector3(...face)));
    else {   // thinnest side, the face toward the middle of its group
      const a = AX.reduce((m, k) => (size[k] < size[m] ? k : m), 'x');
      const mid = mesh.worldToLocal(centres[mesh.userData.grp || code].clone());
      n = { a, s: Math.abs(mid[a] - c[a]) < 0.5 ? 1 : Math.sign(mid[a] - c[a]) };
    }
    const others = AX.filter(a => a !== n.a);
    let along, across, upV = new THREE.Vector3(), N = new THREE.Vector3();
    N[n.a] = n.s;
    if (n.a === up.a) {   // flat face: text along its longer edge, its top away from the viewer
      along = size[others[0]] >= size[others[1]] ? others[0] : others[1]; across = others.find(a => a !== along);
      const r = mesh.worldToLocal(new THREE.Vector3(room.x, mesh.getWorldPosition(new THREE.Vector3()).y, room.z));
      upV[across] = c[across] >= r[across] ? 1 : -1;
    } else {
      across = up.a; along = others.find(a => a !== up.a); upV[up.a] = up.s;
    }
    const X = new THREE.Vector3().crossVectors(upV, N);
    const label = front ? code : `${code} ${piece || ''}`.trim();
    const { t, aspect } = tex(label, front);
    let h = Math.min(mesh.userData.max || (front ? 11 : 7), size[across] * (size[across] < 10 ? 0.9 : 0.6)), w = h * aspect;
    if (w > size[along] * 0.9) { w = size[along] * 0.9; h = w / aspect; }
    if (h < 0.9) return;
    const pos = c.clone();
    if (!front && n.a !== up.a && size[up.a] > 30) {   // tall panels: 30 % up, clear of shelves crossing the middle
      const d = Math.max(size[up.a] * 0.3, h / 2 + 2);
      pos[up.a] = up.s > 0 ? lb.min[up.a] + d : lb.max[up.a] - d;
    }
    pos[n.a] = (n.s > 0 ? lb.max[n.a] : lb.min[n.a]) + 0.12 * n.s;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
    m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, upV, N));
    m.position.copy(pos); m.renderOrder = 2; m.visible = on; m.userData.sticker = true; m.castShadow = false;
    mesh.add(m); stickers.push(m); mesh.userData.stk = true;
  }
  function refresh() {
    scene.updateMatrixWorld(true);
    const list = [], boxes = {};
    scene.traverse(x => { if (x.isMesh && x.userData.code && !x.userData.sticker) list.push(x); });
    list.forEach(x => { const k = x.userData.grp || x.userData.code, b = new THREE.Box3().setFromObject(x); (boxes[k] = boxes[k] || new THREE.Box3().makeEmpty()).union(b); });
    const centres = {}; Object.keys(boxes).forEach(k => { centres[k] = boxes[k].getCenter(new THREE.Vector3()); });
    const room = o.room ? o.room() : { x: 0, z: 1e4 };
    stickers = stickers.filter(s => { let p = s; while (p.parent) p = p.parent; return p === scene; });
    list.forEach(x => { if (!x.userData.stk) sticker(x, centres, room); });
    hilite(null);
  }
  function set(v) { on = v; stickers.forEach(s => { s.visible = v; }); if (button) button.setAttribute('aria-pressed', String(v)); if (!v) hilite(null); }
  if (button) button.addEventListener('click', () => set(!on));

  // ---- highlight: hover names a piece; a click or tap pins it, so the Parts finder link can be clicked ----
  const HL = new THREE.MeshStandardMaterial({ color: new THREE.Color(0xf3c64b).convertSRGBToLinear(), emissive: new THREE.Color(0x6b4e00).convertSRGBToLinear(), roughness: 0.5 });
  let hl = null, pinned = false;
  const subs = [];   // told when the pinned piece changes (UrlState3D)
  function hilite(mesh, px, py, pin) {
    if (hl && hl !== mesh) { hl.material = hl.userData.mat0; hl = null; }
    const was = pinned && hl;
    pinned = !!(mesh && pin);
    if (was !== (pinned && mesh) || pinned) subs.forEach(f => f());
    tip.classList.toggle('pin', pinned);
    if (!mesh) { tip.hidden = true; return; }
    if (hl !== mesh) { mesh.userData.mat0 = mesh.material; mesh.material = HL; hl = mesh; }
    const { code, piece } = mesh.userData;
    tip.innerHTML = `<b>${code}</b> ${piece || ''}` + (pinned
      ? ` <a href="parts.html#${encodeURIComponent(link(code, piece || ''))}" target="_blank" rel="noopener">Parts finder →</a><button type="button" aria-label="Close">×</button>`
      : ' <i>· click to keep</i>');
    if (pinned) tip.querySelector('button').addEventListener('click', () => hilite(null));
    if (pinned && window.track) window.track('three_d_piece_open', { piece: `${code} ${piece || ''}`.trim(), page_area: location.pathname.split('/').slice(-2, -1)[0] });
    tip.hidden = false;
    const r = stage.getBoundingClientRect();
    tip.style.left = Math.min(Math.max(8, px - r.left + 14), r.width - tip.offsetWidth - 8) + 'px';
    tip.style.top = Math.max(8, py - r.top - 44) + 'px';
  }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), cvs = renderer.domElement;
  const shown = x => { for (; x; x = x.parent) if (!x.visible) return false; return true; };
  function pieceAt(e) {
    const r = cvs.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    for (const h of ray.intersectObjects(scene.children, true)) {
      if (!h.object.isMesh || !shown(h.object)) continue;
      for (let p = h.object; p; p = p.parent) if (p.isMesh && p.userData.code && !p.userData.sticker) return p;
      const m = h.object.material;
      if (!(m && m.transparent)) return null;   // an untagged solid thing in front (wall, TV, mattress)
    }
    return null;
  }
  let down = null;
  cvs.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; });
  cvs.addEventListener('pointerup', e => {   // a click or tap (not a drag) pins the piece under it, or unpins on empty space
    if (on && down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 7) { const m = pieceAt(e); hilite(m, e.clientX, e.clientY, !!m); }
    down = null;
  });
  cvs.addEventListener('pointermove', e => { if (on && !pinned && e.pointerType === 'mouse' && !e.buttons) hilite(pieceAt(e), e.clientX, e.clientY); });
  cvs.addEventListener('pointerleave', () => { if (on && !pinned) hilite(null); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && pinned) hilite(null); });
  // pin a piece by code and name (from a link): exact 3D name, or the cut list name matched by shared words
  // ("W1 Side" → "Main box Side L"). focus: turn the camera to it. Turns the labels on.
  function findPiece(code, piece) {
    const all = []; scene.traverse(x => { if (x.isMesh && !x.userData.sticker && x.userData.code) all.push(x); });
    const exact = all.find(x => x.userData.code === code && (x.userData.piece || '') === piece);
    if (exact) return exact;
    const STOP = new Set(['on', 'edge', 'the', 'a', 'at', 'to', 'of', 'set', 'each', 'under', 'flat', 'in']);
    const words = t => String(t).toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9+ ]/g, ' ').split(/\s+/).filter(w => w && !STOP.has(w));
    const want = words(piece);
    let best = null, bs = -1;
    all.filter(x => x.userData.code === code).forEach(x => {
      const have = words(x.userData.piece || '');
      const hit = want.filter(w => have.includes(w)).length, sc = hit - 0.1 * (have.length - hit);   // fewer extra words wins a tie
      if (sc > bs) { bs = sc; best = x; }
    });
    return best;
  }
  function pin(code, piece, focus) {
    const m = findPiece(code, piece);
    if (!m) return false;
    set(true);
    if (focus) {
      const c = new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()), r0 = o.room ? o.room() : { x: c.x, z: c.z + 200 };
      const from = new THREE.Vector3(r0.x, c.y, r0.z).sub(c).setY(0);
      if (from.lengthSq() < 1) from.set(0, 0, 1);
      o.controls.target.copy(c); camera.position.copy(c).addScaledVector(from.normalize(), 140).add(new THREE.Vector3(0, 60, 0)); o.controls.update();
    }
    requestAnimationFrame(() => {
      const c = new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()).project(camera), r = cvs.getBoundingClientRect();
      hilite(m, r.left + (c.x + 1) / 2 * r.width, r.top + (1 - c.y) / 2 * r.height, true);
    });
    return true;
  }
  const current = () => (pinned && hl ? { code: hl.userData.code, piece: hl.userData.piece || '' } : null);
  return { refresh, set, pin, current, onChange: f => subs.push(f), get on() { return on; } };
};
