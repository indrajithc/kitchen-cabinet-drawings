/* Keep a 3D page's state in its URL, so a reload or a shared link opens the same view:
   ui=   every toggle / colour / option button that differs from the page's starting state ("t-stone" on, "-t-fronts" off),
         and selects / sliders ("room=GF-S", "lift=30")
   cam=  camera position and target (px,py,pz,tx,ty,tz)
   piece= the pinned piece (labels), "CODE~Piece name"
   Load this file before the page script: it notes the buttons' starting state from the HTML first.
   At the end of the page script: UrlState3D({ camera, controls, labels, skip: ['t-full'] })
   labels: { pin(code, piece, focus) → true if found (focus: turn the camera to it), current() → { code, piece } | null, onChange(cb) } (optional). */
(function () {
  const pressed = b => b.getAttribute('aria-pressed') === 'true';
  const START = new Map([...document.querySelectorAll('button[aria-pressed][id]')].map(b => [b.id, pressed(b)]));
  const START_F = new Map([...document.querySelectorAll('select[id], input[type=range][id]')].map(f => [f.id, f.value]));

  window.UrlState3D = function (o) {
    const { camera, controls, labels } = o;
    const skip = id => (o.skip || []).includes(id) || /^v-/.test(id);   // view buttons: the camera covers them
    const btns = [...START.keys()].map(id => document.getElementById(id)).filter(b => b && !skip(b.id));
    const fields = [...START_F.keys()].map(id => document.getElementById(id)).filter(Boolean);
    const qs = new URLSearchParams(location.search);

    // ---- apply on load: fields first (they may rebuild the model), then buttons, then camera, then the piece ----
    const ui = (qs.get('ui') || '').split(',').filter(Boolean);
    ui.filter(x => x.includes('=')).forEach(x => {
      const [id, v] = x.split('='), f = document.getElementById(id);
      if (f && f.value !== v) { f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); f.dispatchEvent(new Event('change', { bubbles: true })); }
    });
    const want = ui.filter(x => !x.includes('=')).map(x => (x[0] === '-' ? [x.slice(1), false] : [x, true]));
    [true, false].forEach(phase => want.filter(([, on]) => on === phase).forEach(([id, on]) => {
      const b = document.getElementById(id);
      if (b && !skip(id) && pressed(b) !== on) b.click();
    }));
    const cam = (qs.get('cam') || '').split(',').map(Number);
    const piece = qs.get('piece');
    let ready = false;
    requestAnimationFrame(() => requestAnimationFrame(() => {   // after the page's own start view
      if (cam.length === 6 && cam.every(Number.isFinite)) {
        camera.position.set(cam[0], cam[1], cam[2]); controls.target.set(cam[3], cam[4], cam[5]); controls.update();
      }
      if (piece && labels) { const [c, p] = piece.split('~'); labels.pin(c, p || '', !(cam.length === 6)); }   // no camera in the link: turn to the piece
      ready = true; write();
    }));

    // ---- write on every change ----
    let timer = null;
    function write() {
      if (!ready) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        const q = new URLSearchParams(location.search);
        const list = [];
        fields.forEach(f => { if (f.value !== START_F.get(f.id)) list.push(`${f.id}=${f.value}`); });
        btns.forEach(b => { const on = pressed(b); if (on !== START.get(b.id)) list.push(on ? b.id : `-${b.id}`); });
        list.length ? q.set('ui', list.join(',')) : q.delete('ui');
        const r = v => Math.round(v * 10) / 10;
        q.set('cam', [camera.position.x, camera.position.y, camera.position.z, controls.target.x, controls.target.y, controls.target.z].map(r).join(','));
        const cur = labels && labels.current();
        cur ? q.set('piece', `${cur.code}~${cur.piece || ''}`) : q.delete('piece');
        // the page's own start options are now covered by ui / cam
        ['view', 'labels', 'fridge', 'base', 'sink', 'room', 'lift', 'tv', 'w', 'open'].forEach(k => q.delete(k));
        history.replaceState(null, '', `${location.pathname}?${q.toString().replace(/%2C/g, ',').replace(/%7E/g, '~')}${location.hash}`);
      }, 250);
    }
    const mo = new MutationObserver(write);
    btns.forEach(b => mo.observe(b, { attributes: true, attributeFilter: ['aria-pressed'] }));
    fields.forEach(f => { f.addEventListener('input', write); f.addEventListener('change', write); });
    controls.addEventListener('change', write);
    if (labels) labels.onChange(write);
  };
})();
