/* Section menu: a side list of every sheet on the page, for quick jumps.
   initToc(groups?)  groups = [{ label, from }]: a group starts at the sheet whose title starts with `from`.
   Without groups, the menu is one flat list.
   Wide screens: fixed panel on the left, the page moves right to make room.
   Narrow screens: a "Sections" button opens it as a drawer.
   Hidden in print and the PDF. Styles are in assets/site.css (.toc). */
window.initToc = function (groups) {
  const heads = [...document.querySelectorAll('.wrap section.sheet .sheet-head h2')];
  if (!heads.length) return;
  const slug = t => 'sec-' + t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const items = heads.map(h => {
    const sec = h.closest('section');
    if (!sec.id) sec.id = slug(h.textContent);
    return { id: sec.id, title: h.textContent.trim(), sec };
  });

  const nav = document.createElement('nav');
  nav.className = 'toc';
  nav.setAttribute('aria-label', 'Sections on this page');
  let body = '<div class="toc-top"><b>Sections</b><button type="button" class="toc-x" aria-label="Close">×</button></div>' +
    '<input type="search" class="toc-q" placeholder="Find a section…" aria-label="Find a section">' +
    '<a class="toc-up" href="#">↑ Top of page</a><ol>';
  items.forEach(it => {
    const g = (groups || []).find(g => it.title.startsWith(g.from));
    if (g) body += `</ol><p class="toc-g">${g.label}</p><ol>`;
    body += `<li><a href="#${it.id}">${it.title}</a></li>`;
  });
  nav.innerHTML = body.replace('<ol></ol>', '') + '</ol>';
  document.body.appendChild(nav);

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'toc-btn';
  btn.textContent = '☰ Sections';
  document.body.appendChild(btn);
  document.body.classList.add('has-toc');

  // Keep the panel and the jump targets clear of the sticky site header
  const setHeader = () => {
    const h = document.querySelector('.site-header');
    document.documentElement.style.setProperty('--toc-top', (h ? h.offsetHeight : 0) + 'px');
  };
  setHeader();
  addEventListener('resize', setHeader);

  const open = on => document.body.classList.toggle('toc-open', on);
  btn.addEventListener('click', () => open(!document.body.classList.contains('toc-open')));
  nav.querySelector('.toc-x').addEventListener('click', () => open(false));
  nav.addEventListener('click', e => { if (e.target.closest('a')) open(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });

  // Filter by title
  const q = nav.querySelector('.toc-q');
  q.addEventListener('input', () => {
    const v = q.value.trim().toLowerCase();
    nav.querySelectorAll('li').forEach(li => { li.hidden = v && !li.textContent.toLowerCase().includes(v); });
    nav.querySelectorAll('.toc-g').forEach(p => {
      const ol = p.nextElementSibling;
      p.hidden = ol && ![...ol.children].some(li => !li.hidden);
    });
  });

  // Highlight the sheet being read
  const links = Object.fromEntries(items.map(it => [it.id, nav.querySelector(`a[href="#${it.id}"]`)]));
  let cur = null;
  const mark = id => {
    if (id === cur) return;
    if (cur && links[cur]) links[cur].classList.remove('on');
    cur = id;
    if (links[id]) {
      links[id].classList.add('on');
      const r = links[id].getBoundingClientRect(), n = nav.getBoundingClientRect();
      if (r.top < n.top + 80 || r.bottom > n.bottom - 20) links[id].scrollIntoView({ block: 'center' });
    }
  };
  const spy = () => {
    const y = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--toc-top')) || 0) + 60;
    let id = items[0].id;
    for (const it of items) { if (it.sec.getBoundingClientRect().top <= y) id = it.id; else break; }
    mark(id);
  };
  addEventListener('scroll', spy, { passive: true });
  spy();
};
