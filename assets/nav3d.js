/* Shared 3D navigation for the kitchen and bed views.
   Adds: move pad (if the page has none), zoom + / − buttons, + / − keys,
   and double-click / double-tap on the model to make that spot the new centre. */
window.Nav3D = function (o) {
  const { THREE, camera, controls, scene, stage, canvas } = o;
  const stop = o.stop || function () {};
  const minY = o.minY || 15, STEP = o.step || 6;
  let pad = stage.querySelector('.pad');
  const own = !pad;
  const mk = (id, cls, text, title) => {
    const b = document.createElement('button');
    b.id = id; b.className = 'k ' + cls; b.type = 'button'; b.title = title; b.textContent = text;
    b.setAttribute('aria-label', title); pad.appendChild(b); return b;
  };
  const HINT = 'Drag to rotate · W A S D move · Q E down / up · + − zoom · double-click to centre';
  if (own) {
    pad = document.createElement('div');
    pad.className = 'pad'; pad.setAttribute('role', 'group'); pad.setAttribute('aria-label', 'Move camera');
    stage.appendChild(pad);
    mk('m-up', 'up2', 'Up', 'Move up (E)'); mk('m-fwd', 'f', '▲', 'Move forward (W)'); mk('m-down', 'dn2', 'Down', 'Move down (Q)');
    mk('m-left', 'l', '◀', 'Move left (A)'); mk('m-back', 'b', '▼', 'Move back (S)'); mk('m-right', 'r', '▶', 'Move right (D)');
    const h = document.createElement('p'); h.className = 'hint'; h.textContent = HINT; stage.appendChild(h);
  } else {
    const h = stage.querySelector('.hint'); if (h) h.textContent = HINT;
  }
  mk('z-out', 'zo', '−', 'Zoom out (−)');
  mk('z-in', 'zi', '+', 'Zoom in (+)');
  pad.classList.add('pad3');

  // ---- move camera and centre together ----
  function move(dir) {
    stop();
    const fwd = new THREE.Vector3(); camera.getWorldDirection(fwd);
    fwd.y = 0; if (fwd.lengthSq() < 1e-6) fwd.set(0, 0, -1); fwd.normalize();
    const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
    const d = new THREE.Vector3();
    if (dir === 'fwd') d.copy(fwd); if (dir === 'back') d.copy(fwd).negate();
    if (dir === 'right') d.copy(right); if (dir === 'left') d.copy(right).negate();
    if (dir === 'up') d.set(0, 1, 0); if (dir === 'down') d.set(0, -1, 0);
    d.multiplyScalar(STEP);
    camera.position.add(d); controls.target.add(d);
    if (camera.position.y < minY) { const k = minY - camera.position.y; camera.position.y += k; controls.target.y += k; }
    controls.update();
  }
  // ---- zoom toward the centre ----
  function zoom(f) {
    stop();
    const off = camera.position.clone().sub(controls.target);
    const len = off.length() * f;
    if (len < 25 || len > 2500) return;
    off.setLength(len); camera.position.copy(controls.target).add(off); controls.update();
  }
  const held = {};
  function hold(id, fn) {
    const b = document.getElementById(id); if (!b) return;
    const end = () => { clearInterval(held[id]); held[id] = null; };
    b.addEventListener('pointerdown', e => { e.preventDefault(); fn(); end(); held[id] = setInterval(fn, 45); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, end));
    b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } });
  }
  if (own) ['left', 'fwd', 'back', 'right', 'up', 'down'].forEach(dir => hold('m-' + dir, () => move(dir)));
  hold('z-in', () => zoom(0.93));
  hold('z-out', () => zoom(1.075));
  const KEYS = { w: 'fwd', arrowup: 'fwd', s: 'back', arrowdown: 'back', a: 'left', arrowleft: 'left', d: 'right', arrowright: 'right', e: 'up', q: 'down' };
  window.addEventListener('keydown', e => {
    const t = e.target && e.target.tagName; if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT') return;
    if (e.key === '+' || e.key === '=') { e.preventDefault(); zoom(0.93); return; }
    if (e.key === '-' || e.key === '_') { e.preventDefault(); zoom(1.075); return; }
    if (own) { const dir = KEYS[e.key.toLowerCase()]; if (dir) { e.preventDefault(); move(dir); } }
  });

  // ---- double-click / double-tap: new centre ----
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let focus = null;
  function focusAt(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(scene.children, true).filter(h => h.object.isMesh && (Array.isArray(h.object.material) || h.object.material.depthTest !== false));
    const hit = hits.find(h => { let ob = h.object; while (ob) { if (!ob.visible) return false; ob = ob.parent; } return true; });
    if (!hit) return;
    stop();
    const p = hit.point, shift = p.clone().sub(controls.target);
    focus = { t0: controls.target.clone(), c0: camera.position.clone(), shift, start: performance.now() };
  }
  canvas.addEventListener('dblclick', e => { e.preventDefault(); focusAt(e.clientX, e.clientY); });
  let lastTap = 0, lastX = 0, lastY = 0;
  canvas.addEventListener('touchend', e => {
    if (e.touches.length || e.changedTouches.length !== 1) return;
    const t = e.changedTouches[0], now = performance.now();
    if (now - lastTap < 320 && Math.hypot(t.clientX - lastX, t.clientY - lastY) < 30) { focusAt(t.clientX, t.clientY); lastTap = 0; }
    else { lastTap = now; lastX = t.clientX; lastY = t.clientY; }
  });
  controls.addEventListener('start', () => { focus = null; });
  (function tick(now) {
    if (focus) {
      const u = Math.min(1, (now - focus.start) / 500), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      controls.target.copy(focus.t0).addScaledVector(focus.shift, e);
      camera.position.copy(focus.c0).addScaledVector(focus.shift, e);
      controls.update();
      if (u >= 1) focus = null;
    }
    requestAnimationFrame(tick);
  })();
  return { move, zoom };
};
