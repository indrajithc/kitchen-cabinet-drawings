/* Site analytics: Google Analytics 4 (+ optional Microsoft Clarity, optional GTM).
 *
 * Fill in the IDs below. An empty ID means that service is off.
 * Nothing is sent on localhost / file:// or when the page is opened with ?notrack
 * (that choice is remembered on that browser; ?track turns it back on).
 *
 * Per-person links: add ?u=<code> to any link you share, e.g.  ...?u=sales-ravi
 * The code is remembered on that browser and sent as the GA4 user id + "viewer" user property.
 * Use short codes, not full names / phones / emails (Google's rules forbid personal data).
 *
 * Other scripts can send their own events with  window.track('event_name', { key: 'value' }).
 */
(() => {
  const GA_ID = 'G-T0VN620QFB';        // GA4 measurement id, 'G-XXXXXXXXXX'
  const CLARITY_ID = 'zz70nx6tem';   // optional: Microsoft Clarity project id (session recordings + heatmaps)
  const GTM_ID = '';       // optional: Google Tag Manager container id, 'GTM-XXXXXXX' (only if you add other tags there)

  const q = new URLSearchParams(location.search);
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { return null; } };
  if (q.has('notrack')) ls('an_notrack', '1');
  if (q.has('track')) ls('an_notrack', null);
  const viewerIn = (q.get('u') || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
  if (viewerIn) ls('an_viewer', viewerIn);
  const viewer = ls('an_viewer') || '';

  const local = /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname) || location.protocol === 'file:';
  const framed = (() => { try { return window.top !== window; } catch { return true; } })();   // a drawing page loaded inside a carpenter guide (assets/carpenter.js) is not a visit
  const on = !local && !framed && !ls('an_notrack') && !!(GA_ID || GTM_ID);
  const debug = q.has('andebug');   // logs every event to the console, even on localhost

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  const page = location.pathname.replace(/^\/[^/]+\/(?=.)/, '/').replace(/index\.html$/, '') || '/';

  const send = (name, p = {}) => {
    p = Object.fromEntries(Object.entries(p).filter(([, v]) => v !== undefined && v !== '').map(([k, v]) => [k, typeof v === 'string' ? v.slice(0, 100) : v]));
    if (debug) console.log('[analytics]', name, p);
    if (!on) return;
    if (GA_ID) gtag('event', name, p);
    if (GTM_ID) dataLayer.push({ event: name, ...p });
  };
  window.track = send;

  if (on) {
    const add = (src, attrs = {}) => { const s = document.createElement('script'); s.async = true; s.src = src; Object.assign(s, attrs); document.head.appendChild(s); };
    if (GA_ID) {
      add(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
      gtag('js', new Date());
      if (viewer) gtag('set', 'user_properties', { viewer });
      gtag('config', GA_ID, { user_id: viewer || undefined, page_path: page, debug_mode: q.has('gadebug') || undefined });
    }
    if (GTM_ID) {
      dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js', viewer });
      add(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
    }
    if (CLARITY_ID) {
      window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
      add(`https://www.clarity.ms/tag/${CLARITY_ID}`);
      if (viewer) { clarity('identify', viewer); clarity('set', 'viewer', viewer); }
    }
  }
  if (!on && !debug) return;   // no listeners when nothing is sent
  if (viewerIn) send('viewer_link', { viewer: viewerIn });

  /* ---- helpers ---- */
  const clean = s => (s || '').replace(/\s+/g, ' ').trim().slice(0, 80);
  const labelOf = el => clean(el.getAttribute('aria-label') || el.textContent || el.value || el.alt || el.title || el.id);
  const t0 = performance.now();
  let engaged = 0, lastTick = performance.now(), maxScroll = 0, threeD = 0, last3d = -1e9, left = false;
  const seen = new Set();

  // engaged time: page visible and the user did something in the last 30 s
  let lastAct = performance.now();
  ['pointerdown', 'keydown', 'wheel', 'scroll', 'touchstart', 'mousemove'].forEach(e => addEventListener(e, () => { lastAct = performance.now(); }, { passive: true, capture: true }));
  setInterval(() => {
    const now = performance.now();
    if (document.visibilityState === 'visible' && now - lastAct < 30000) engaged += (now - lastTick) / 1000;
    if (now - last3d < 5000) threeD += (now - lastTick) / 1000;
    lastTick = now;
  }, 1000);

  /* ---- scroll depth ---- */
  const marks = [25, 50, 75, 90];
  addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    if (h < 50) return;
    const pct = Math.min(100, Math.round(scrollY / h * 100));
    if (pct <= maxScroll) return;
    marks.filter(m => m > maxScroll && m <= pct).forEach(m => send('scroll_depth', { percent: m }));
    maxScroll = pct;
  }, { passive: true });

  /* ---- clicks on buttons, links, tabs, toggles ---- */
  document.addEventListener('click', e => {
    const el = e.target.closest('button, a[href], [role=tab], [role=button], summary, label, input[type=checkbox], input[type=radio]');
    if (!el || el.closest('[data-notrack]')) return;
    if (el.tagName === 'LABEL' && el.control) return;   // the input fires its own click
    const p = { label: labelOf(el), element_id: el.id, element: el.tagName.toLowerCase(), section: sectionOf(el) };
    if (el.tagName === 'A') {
      const u = new URL(el.href, location.href);
      p.link_url = u.host === location.host ? u.pathname.replace(/^\/[^/]+\//, '/') + u.search + u.hash : u.href;
      p.outbound = u.host !== location.host;
      if (/\.(pdf|png|jpe?g|svg|json|zip)$/i.test(u.pathname)) { send('file_download', { ...p, file_name: u.pathname.split('/').pop() }); return; }
    }
    setTimeout(() => {   // read the state after the page's own handler ran
      if (el.hasAttribute('aria-pressed')) p.state = el.getAttribute('aria-pressed') === 'true' ? 'on' : 'off';
      else if (el.hasAttribute('aria-selected')) p.state = el.getAttribute('aria-selected') === 'true' ? 'on' : 'off';
      else if (el.type === 'checkbox' || el.type === 'radio') p.state = el.checked ? 'on' : 'off';
      else if (el.tagName === 'SUMMARY') p.state = el.parentElement.open ? 'open' : 'closed';
      send('ui_click', p);
    }, 0);
  }, true);

  /* ---- selects, sliders, search boxes ---- */
  const typed = new WeakMap();
  document.addEventListener('change', e => {
    const el = e.target;
    if (!el.matches('select, input[type=range], input[type=number], input[type=color]')) return;
    send('ui_change', { label: labelOf(el.labels && el.labels[0] || el) || el.name, element_id: el.id, value: String(el.type === 'select-one' ? el.options[el.selectedIndex]?.text : el.value), section: sectionOf(el) });
  }, true);
  document.addEventListener('input', e => {
    const el = e.target;
    if (!el.matches('input[type=search], input[type=text], input:not([type])')) return;
    clearTimeout(typed.get(el));
    typed.set(el, setTimeout(() => el.value.trim() && send('search', { search_term: el.value.trim(), element_id: el.id }), 1500));
  }, true);

  /* ---- sections seen (half of it on screen for 1.5 s) ---- */
  let current = '';
  function sectionOf(el) {
    const s = el.closest('section[id], [data-section], article[id], .sheet[id]');
    if (s) return clean(s.dataset.section || s.id);
    return current;
  }
  const nameOf = el => {
    if (el.dataset.section) return clean(el.dataset.section);
    const h = /^H[1-4]$/.test(el.tagName) ? el : el.querySelector('h1, h2, h3, h4, caption, legend');
    const t = h ? clean(h.textContent) : '';
    return t && el.id ? `${el.id}: ${t}`.slice(0, 80) : t || el.id || '';
  };
  const timers = new Map();
  function watchSections() {
    if (!('IntersectionObserver' in window)) return;
    const els = [...document.querySelectorAll('section[id], article[id], [data-section], .sheet, main h2, body > h2, section h2, h2[id], h3[id]')];
    const io = new IntersectionObserver(list => list.forEach(en => {
      const el = en.target, name = nameOf(el);
      if (!name) return;
      const big = en.intersectionRect.height >= innerHeight * 0.5;
      if (en.isIntersecting && (en.intersectionRatio >= 0.5 || big)) {
        if (!timers.has(el)) timers.set(el, setTimeout(() => {
          current = name;
          if (!seen.has(name)) { seen.add(name); send('section_view', { section: name, section_index: seen.size }); }
        }, 1500));
      } else { clearTimeout(timers.get(el)); timers.delete(el); }
    }), { threshold: [0, 0.25, 0.5, 0.75, 1] });
    els.forEach(el => io.observe(el));
  }

  /* ---- 3D views: rotate / pan / zoom on any canvas ---- */
  const lastSent = {};
  const once = (action, p = {}) => { const now = performance.now(); last3d = now; if (now - (lastSent[action] || -1e9) < 15000) return; lastSent[action] = now; send('three_d_interact', { action, ...p }); };
  let down = null;
  document.addEventListener('pointerdown', e => { if (e.target.tagName === 'CANVAS') down = { x: e.clientX, y: e.clientY, b: e.button, touch: e.pointerType === 'touch' }; }, true);
  document.addEventListener('pointerup', e => {
    if (!down || e.target.tagName !== 'CANVAS') { down = null; return; }
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    once(moved > 6 ? (down.b === 2 || e.shiftKey || e.ctrlKey ? 'pan' : 'rotate') : 'click', { input: down.touch ? 'touch' : 'mouse' });
    down = null;
  }, true);
  document.addEventListener('wheel', e => { if (e.target.tagName === 'CANVAS') once('zoom', { input: 'wheel' }); }, { passive: true, capture: true });
  document.addEventListener('touchmove', e => { if (e.target.tagName === 'CANVAS' && e.touches.length > 1) once('zoom', { input: 'pinch' }); }, { passive: true, capture: true });
  document.addEventListener('fullscreenchange', () => send('fullscreen', { state: document.fullscreenElement ? 'on' : 'off' }));

  /* ---- print, copy, errors ---- */
  addEventListener('beforeprint', () => send('print', { section: current }));
  document.addEventListener('copy', () => send('copy_text', { text: clean(String(getSelection())).slice(0, 60), section: current }));
  addEventListener('error', e => send('js_error', { message: clean(e.message), source: (e.filename || '').split('/').pop() + ':' + e.lineno }));

  /* ---- leaving the page: one summary event ---- */
  const leave = how => {
    if (left) return;
    left = true;
    send('page_leave', {
      how, engaged_sec: Math.round(engaged), total_sec: Math.round((performance.now() - t0) / 1000),
      scroll_pct: maxScroll, sections_seen: seen.size, last_section: current, three_d_sec: Math.round(threeD),
      transport_type: 'beacon',
    });
  };
  addEventListener('pagehide', () => leave('close'));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') leave('hidden');
    else if (left) { left = false; engaged = 0; threeD = 0; send('page_return', {}); }   // came back to the tab: count again
  });

  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', watchSections) : watchSections();
})();
