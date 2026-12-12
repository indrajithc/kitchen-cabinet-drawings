/* Section menu: a side list of every sheet on the page, for quick jumps.
   initToc(groups?)  groups = [{ label, from }]: a group starts at the sheet whose title starts with `from`.
   Without groups, the menu is one flat list.
   Wide screens (1380 px and up): fixed panel on the left; the page moves right to make room.
     « hides it (remembered between visits); the "Sections" button brings it back.
   Narrow screens and phones: the "Sections" button opens it as a drawer over a dimmed page.
     Tap a section, the backdrop, × or Esc to close.
   Group titles fold and unfold their list (remembered per page). Typing in the search box shows every match.
   Call it last, after the page script has added all its sheets. Hidden in print and the PDF.
   Styles are in assets/site.css (.toc). */
window.initToc = function (groups) {
  const heads = [...document.querySelectorAll('.wrap section.sheet')]
    .map(s => s.querySelector(':scope > .sheet-head h2, :scope > h2')).filter(Boolean);
  if (!heads.length) return;
  const slug = t => 'sec-' + t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const items = heads.map(h => {
    const sec = h.closest('section');
    if (!sec.id) sec.id = slug(h.textContent);
    return { id: sec.id, title: h.textContent.trim(), sec };
  });
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
  };
  const pageKey = 'toc:' + location.pathname;
  const folded = new Set(JSON.parse(store.get(pageKey + ':folded') || '[]'));

  // ---- Build ----
  const nav = document.createElement('nav');
  nav.className = 'toc';
  nav.id = 'toc';
  nav.setAttribute('aria-label', 'Sections on this page');
  let html = '<div class="toc-top"><b>Sections</b>' +
    '<button type="button" class="toc-x" aria-label="Hide the section menu" title="Hide menu"><span class="wide">«</span><span class="narrow">×</span></button></div>' +
    '<input type="search" class="toc-q" placeholder="Find a section…" aria-label="Find a section">' +
    '<a class="toc-up" href="#">↑ Top of page</a>';
  let open = false, gi = 0;
  items.forEach(it => {
    const g = (groups || []).find(g => it.title.startsWith(g.from));
    if (g || !open) {
      if (open) html += '</ol></div>';
      const label = g ? g.label : '';
      const isFolded = label && folded.has(label);
      html += `<div class="toc-grp${isFolded ? ' folded' : ''}" data-g="${label}">` +
        (label ? `<button type="button" class="toc-g" aria-expanded="${!isFolded}" aria-controls="toc-g${gi}"><span class="car" aria-hidden="true">▾</span>${label}</button>` : '') +
        `<ol id="toc-g${gi++}">`;
      open = true;
    }
    html += `<li><a href="#${it.id}">${it.title}</a></li>`;
  });
  nav.innerHTML = html + '</ol></div>';

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'toc-btn';
  btn.setAttribute('aria-controls', 'toc');
  btn.innerHTML = '<span aria-hidden="true">☰</span> Sections';
  const shade = document.createElement('div');
  shade.className = 'toc-shade';
  document.body.append(nav, shade, btn);
  document.body.classList.add('has-toc');
  if (store.get('toc:hidden') === '1') document.body.classList.add('toc-hidden');

  // Keep the panel and the jump targets clear of the sticky site header
  const setHeader = () => {
    const h = document.querySelector('.site-header');
    const pos = h && getComputedStyle(h).position;
    document.documentElement.style.setProperty('--toc-top', (h && (pos === 'sticky' || pos === 'fixed') ? h.offsetHeight : 0) + 'px');
  };
  setHeader();
  addEventListener('resize', setHeader);

  // ---- Show / hide ----
  const wide = matchMedia('(min-width: 1380px)');
  const drawer = on => {
    document.body.classList.toggle('toc-open', on);
    btn.setAttribute('aria-expanded', on);
  };
  const hidePanel = on => {
    document.body.classList.toggle('toc-hidden', on);
    store.set('toc:hidden', on ? '1' : '0');
  };
  btn.addEventListener('click', () => {
    if (wide.matches) hidePanel(false);
    else drawer(!document.body.classList.contains('toc-open'));
  });
  nav.querySelector('.toc-x').addEventListener('click', () => (wide.matches ? hidePanel(true) : drawer(false)));
  shade.addEventListener('click', () => drawer(false));
  nav.addEventListener('click', e => { if (e.target.closest('a') && !wide.matches) drawer(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') drawer(false); });
  wide.addEventListener('change', () => drawer(false));

  // ---- Fold groups ----
  nav.querySelectorAll('.toc-g').forEach(b => b.addEventListener('click', () => {
    const grp = b.parentElement, on = !grp.classList.contains('folded');
    grp.classList.toggle('folded', on);
    b.setAttribute('aria-expanded', !on);
    on ? folded.add(grp.dataset.g) : folded.delete(grp.dataset.g);
    store.set(pageKey + ':folded', JSON.stringify([...folded]));
  }));

  // ---- Search: show matches, ignore folding while typing ----
  const q = nav.querySelector('.toc-q');
  q.addEventListener('input', () => {
    const v = q.value.trim().toLowerCase();
    nav.classList.toggle('searching', !!v);
    nav.querySelectorAll('li').forEach(li => { li.hidden = !!v && !li.textContent.toLowerCase().includes(v); });
    nav.querySelectorAll('.toc-grp').forEach(g => { g.hidden = !!v && ![...g.querySelectorAll('li')].some(li => !li.hidden); });
  });
  q.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const first = nav.querySelector('li:not([hidden]) a');
    if (first) { first.click(); location.hash = first.getAttribute('href'); }
  });

  // ---- Highlight the sheet being read ----
  const links = Object.fromEntries(items.map(it => [it.id, nav.querySelector(`a[href="#${it.id}"]`)]));
  let cur = null;
  const mark = id => {
    if (id === cur) return;
    if (cur && links[cur]) links[cur].classList.remove('on');
    cur = id;
    const a = links[id];
    if (!a) return;
    a.classList.add('on');
    if (a.offsetParent) {
      const r = a.getBoundingClientRect(), n = nav.getBoundingClientRect();
      if (r.top < n.top + 90 || r.bottom > n.bottom - 20) nav.scrollTop += r.top - n.top - n.height / 2;
    }
  };
  let ticking = false;
  const spy = () => {
    ticking = false;
    const y = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--toc-top')) || 0) + 60;
    let id = items[0].id;
    for (const it of items) { if (it.sec.getBoundingClientRect().top <= y) id = it.id; else break; }
    mark(id);
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
  spy();
};
