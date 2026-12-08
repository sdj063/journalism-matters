{
  // Mobile menu
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('mnav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      nav.hidden = open;
    });
  }

  // Purpose and Themes dropdowns: close on outside click or Escape
  const dds = [...document.querySelectorAll('details.dd')];
  for (const d of dds) d.addEventListener('toggle', () => { if (d.open) for (const o of dds) if (o !== d) o.open = false; });
  document.addEventListener('mousedown', (e) => { for (const d of dds) if (d.open && !d.contains(e.target)) d.open = false; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') for (const d of dds) d.open = false; });

  // Newsletter: this copy has no server behind it
  for (const form of document.querySelectorAll('form[data-nl]')) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const s = form.querySelector('.status');
      if (s) s.textContent = 'Sign-up works on the live site only. This copy does not send anything.';
    });
  }

  // Home: Latest / Most popular. The Potsdam story is the highlighted lead in both.
  // Stories without a supplied photo get a drawn illustration of their subject instead of a stock picture.
  const ICON = {
    'story-bickershaw.html': '<path d="M3 20h18"/><path d="M5 20c1-5 4-9 7-9s6 4 7 9"/><path d="M9 14l1.5-1.5M14 13l1 1.5M11.5 17l1-1"/><path d="M15 6h4l1 3h-6z"/><circle cx="15.5" cy="10" r="1"/><circle cx="19" cy="10" r="1"/>',
    'story-elpais.html': '<path d="M12 2v4M10 4h4"/><path d="M8 22V11l4-4 4 4v11"/><path d="M4 22v-6l4-3M20 22v-6l-4-3"/><path d="M10.5 22v-4a1.5 1.5 0 0 1 3 0v4"/><path d="M2 22h20"/>',
    'story-civio.html': '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="m9 9-2 2 2 2M15 9l2 2-2 2M13 8l-2 6"/><path d="M8 21h8M12 18v3"/>',
    'story-pfas.html': '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/><path d="M3 21h18"/>',
    'story-ghana.html': '<path d="M9 10h.01M15 10h.01"/><path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 3L12 19l2.5 3L17 19l3 3V10a8 8 0 0 0-8-8z"/>',
    'story-greenbelt.html': '<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>',
    'story-poisoned.html': '<path d="M2 20V9l5 3V9l5 3V9l5 3V4h4v16z"/><path d="M2 20h20"/><path d="M7 16h1M12 16h1M17 16h1"/><path d="M18 4V2"/>',
    'story-unfounded.html': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h4"/><path d="M14 2v6h6"/><path d="M20 8v3"/><circle cx="16.5" cy="17.5" r="3.5"/><path d="m21 22-2-2"/>',
    'story-towing.html': '<path d="M2 17V9h7l3 4h4v4"/><circle cx="6" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M8 17h7"/><path d="M16 13V6l5-3"/><path d="M21 3v4a2 2 0 1 1-2 2"/>',
    'story-guptaleaks.html': '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m2 7 10 7 10-7"/><path d="M17 2l1 2M20 3l-1.5 1.5"/>',
  };
  const art = (s, cls) => {
    const real = s.img && s.img.indexOf('story-a.jpg') < 0 && s.img.indexOf('story-b.jpg') < 0;
    if (real || !ICON[s.href]) return `<img class="${cls}" src="${s.img}" alt="${s.alt}">`;
    return `<span class="${cls} art" role="img" aria-label="Illustration: ${s.theme}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[s.href]}</svg></span>`;
  };
  const feedEl = document.getElementById('feed');
  const data = window.JM_STORIES;
  if (feedEl && data) {
    const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const lead = (s) => `<a class="st st-lead" href="${esc(s.href)}">
        ${art(s, 'st-img')}
        <p class="kicker">Featured · ${esc(s.theme)}</p>
        <h2 class="st-t">${esc(s.title)}</h2>
        <p class="st-x"><strong>What changed:</strong> ${esc(s.impact)}</p>
        <p class="st-m">${esc(s.meta)}</p></a>`;
    const side = (s) => `<a class="st st-side" href="${esc(s.href)}">
        ${art(s, 'st-img')}
        <p class="kicker">${esc(s.theme)}</p>
        <h3 class="st-t">${esc(s.title)}</h3>
        <p class="st-x">${esc(s.impact)}</p>
        <p class="st-m">${esc(s.meta)}</p></a>`;
    const card = (s) => `<a class="scard" href="${esc(s.href)}">
        ${art(s, 'st-img')}
        <div class="scard-b"><p class="kicker">${esc(s.theme)}</p>
        <h3 class="st-t">${esc(s.title)}</h3>
        <p class="st-x"><strong>What changed:</strong> ${esc(s.impact)}</p>
        <p class="st-m">${esc(s.meta)}</p>
        <span class="tlink">Read the story →</span></div></a>`;
    const POPULAR = ['story-greenbelt.html', 'story-guptaleaks.html', 'story-poisoned.html', 'story-unfounded.html', 'story-elpais.html', 'story-bickershaw.html', 'story-pfas.html', 'story-ghana.html', 'story-civio.html'];
    const render = (mode) => {
      const feat = data.find((s) => s.featured) || data[0];
      const TOP = 'story-towing.html';
      const top = data.find((s) => s.href === TOP);
      let rest = data.filter((s) => s !== feat && s !== top);
      if (mode === 'popular') rest = [...rest].sort((a, b) => POPULAR.indexOf(a.href) - POPULAR.indexOf(b.href));
      feedEl.innerHTML = lead(feat) + `<div class="side-stories">${rest.slice(0, 2).map(side).join('')}</div>`;
      const trEl = document.getElementById('topright');
      if (trEl && top) trEl.innerHTML = side(top).replace('<p class="kicker">', '<p class="kicker">Pulitzer Prize 2026 · ');
      const moreEl = document.getElementById('more');
      if (moreEl) moreEl.innerHTML = rest.slice(2).map(card).join('');
      for (const b of document.querySelectorAll('.feed button')) b.setAttribute('aria-pressed', String(b.dataset.feed === mode));
    };
    for (const b of document.querySelectorAll('.feed button')) b.addEventListener('click', () => render(b.dataset.feed));
    render('latest');
  }
}

/* What we do: entrance animation */
(() => {
  const sec = document.querySelector('.hintro');
  if (!sec || !window.matchMedia || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const p = sec.querySelector('.hintro-p');
  let i = 0;
  const split = (node) => {
    for (const n of [...node.childNodes]) {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        for (const part of n.textContent.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); continue; }
          const w = document.createElement('span');
          w.className = 'hw'; w.style.setProperty('--i', i++); w.textContent = part;
          frag.appendChild(w);
        }
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'A') split(n);
    }
  };
  split(p);
  const wordsEnd = 0.35 + i * 0.026 + 0.4;
  sec.querySelectorAll('mark.hl').forEach((m, k) => m.style.setProperty('--d', (wordsEnd + k * 0.35).toFixed(2) + 's'));
  const link = sec.querySelector('.hlink');
  if (link) {
    link.style.setProperty('--ld', (wordsEnd + 0.9).toFixed(2) + 's');
    link.innerHTML = link.innerHTML.replace('→', '<span class="ar">→</span>');
  }
  sec.classList.add('anim');
  const html = document.documentElement;
  const start = () => requestAnimationFrame(() => requestAnimationFrame(() => sec.classList.add('go')));
  if (!html.classList.contains('jm-locked')) return start();
  const mo = new MutationObserver(() => { if (!html.classList.contains('jm-locked')) { mo.disconnect(); start(); } });
  mo.observe(html, { attributes: true, attributeFilter: ['class'] });
})();
