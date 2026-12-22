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
    'story-phages.html': '<path d="M12 2l4 2.3v4.4L12 11 8 8.7V4.3z"/><path d="M11 11h2v7h-2z"/><path d="M9 18h6"/><path d="M10 18l-3 3M14 18l3 3M12 18v4"/>',
    'story-haaretz.html': '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/><path d="M15 3h6v6"/><path d="M21 3l-7 7"/>',
    'story-mumc.html': '<path d="M3 21h18"/><path d="M5 21V7h14v14"/><path d="M12 10v6M9 13h6"/><path d="M9 3h6v4H9z"/>',
    'story-tankcleaning.html': '<path d="M12 2.7C9 7 6 10 6 14a6 6 0 0 0 12 0c0-4-3-7-6-11.3z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    'story-heerlen.html': '<path d="M3 11l5-4 5 4v9H3z"/><path d="M13 11l4-3 4 3v9h-8"/><path d="M6.5 20v-4h3v4"/>',
    'story-onderwereld.html': '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v4M8 22h8"/>',
    'story-girlsingreen.html': '<circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 4.5h-5L8 10z"/><path d="M12 3v4M16 10l4.5-1.5M14.5 14.5l2.5 4M9.5 14.5L7 18.5M8 10L3.5 8.5"/>',
    'story-towing.html': '<path d="M2 17V9h7l3 4h4v4"/><circle cx="6" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M8 17h7"/><path d="M16 13V6l5-3"/><path d="M21 3v4a2 2 0 1 1-2 2"/>',
    'story-guptaleaks.html': '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m2 7 10 7 10-7"/><path d="M17 2l1 2M20 3l-1.5 1.5"/>',
  };
  const watch = (s) => s.video ? '<span class="watch"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>Watch · English subtitles</span>' : '';
    const art = (s, cls) => {
    const real = s.img && s.img.indexOf('story-a.jpg') < 0 && s.img.indexOf('story-b.jpg') < 0;
    if (real) return `<img class="${cls}${s.fit === 'full' ? ' st-full' : s.fit === 'contain' ? ' st-contain' : ''}" src="${s.img}" alt="${s.alt}"${s.pos ? ` style="object-position:${s.pos}"` : ''}>`;
    return `<img class="${cls} st-ph" src="assets/jm-placeholder.jpg" alt="">`;
  };
  const feedEl = document.getElementById('xcards');
  const data = window.JM_STORIES;
  if (feedEl && data) {
    const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const pubs = (s) => `<div class="mc-pubs">${(s.pubs || []).map((p) => p.logo ? `<img class="mc-logo" src="${esc(p.logo)}" alt="${esc(p.name)}" style="--lf:${p.lf || 1}">` : `<span class="mc-pub">${esc(p.name)}</span>`).join('')}</div>`;
    const IT = { law: 'Law or policy changed', held: 'Officials held to account', inquiry: 'Inquiry or prosecution', corruption: 'Corruption exposed', public: 'Public mobilised', pressure: 'Political pressure', community: 'Communities served' };
    const ITI = {"law": "<svg class=\"ib-ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3v18M7 21h10M4 7h16\"/><path d=\"M4 7l-2.5 6.5a2.6 2.6 0 0 0 5 0L4 7zM20 7l-2.5 6.5a2.6 2.6 0 0 0 5 0L20 7z\"/></svg>", "held": "<svg class=\"ib-ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"7\" r=\"3.5\"/><path d=\"M2.5 20.5v-1a6.5 6.5 0 0 1 13 0v1\"/><path d=\"M16.5 11.5h6\"/></svg>", "inquiry": "<svg class=\"ib-ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M13.5 2.5l8 8-3 3-8-8z\"/><path d=\"M11.5 10.5l-8 8\"/><path d=\"M12 21.5h9.5\"/></svg>", "corruption": "<svg class=\"ib-ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"1\"/><circle cx=\"12\" cy=\"12\" r=\"2.6\"/><path d=\"M6 10v4M18 10v4\"/></svg>", "public": "<svg class=\"ib-ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 10v4h4l8 5V5l-8 5H3z\"/><path d=\"M18.5 9a4 4 0 0 1 0 6\"/></svg>", "pressure": "<svg class=\"ib-ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3l9 5H3z\"/><path d=\"M4 10h16M6 10v8M10 10v8M14 10v8M18 10v8M3 21h18M4 18h16\"/></svg>", "community": "<svg class=\"ib-ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 11l6-5 6 5v9.5H3z\"/><path d=\"M15 9l3-2.5L21 9v11.5h-6\"/><path d=\"M7.5 20.5v-4h3v4\"/></svg>"};
    const ihead = (s, big) => `<div class="ih${big ? ' ih-big' : ''}"><div class="ih-chips">${(s.it || []).map((t) => `<span class="ib-chip ib-${t}">${ITI[t]}<span>${IT[t]}</span></span>`).join(' ')}</div><p class="ih-h"><a href="${esc(s.href)}#impact">${esc(s.ih)}</a></p></div>`;
    const FLAG = { 'Australia': 'au', 'Canada': 'ca', 'Germany': 'de', 'Ghana': 'gh', 'Ireland': 'ie', 'Israel': 'il', 'Netherlands': 'nl', 'Portugal': 'pt', 'South Africa': 'za', 'Spain': 'es', 'United Kingdom': 'gb', 'United States': 'us' };
    const place = (s) => {
      const [, country = '', year = ''] = s.meta.split(' · ');
      const cc = FLAG[country];
      const flag = cc ? `<span class="fi fi-${cc} mc-flag" role="img" aria-label="${esc(country)}" title="${esc(country)}"></span>` : esc(country);
      return `<span class="fc-place">${flag}<span>${esc(year)}</span></span>`;
    };
    const btns = (s) => `<div class="st-btns"><a class="sbtn" href="${esc(s.href)}#story">Story</a><a class="sbtn" href="${esc(s.href)}#impact">Impact</a><a class="sbtn" href="${esc(s.href)}#why">Why it matters</a></div>`;
    const lead = (s) => `<article class="fcard">
        <a class="fc-img" href="${esc(s.href)}" tabindex="-1" aria-hidden="true">${art(s, 'st-img')}</a>
        <div class="fc-body">
          <div class="fc-logo">${pubs(s)}${place(s)}</div>
          ${s.ih ? ihead(s, true) : ''}
          <h2 class="fc-t${s.ih ? ' fc-t2' : ''}"><a href="${esc(s.href)}">${esc(s.title)}</a></h2>
          ${btns(s)}
        </div></article>`;
    const side = (s, kick) => `<article class="tcard">
        <a class="tc-img" href="${esc(s.href)}" tabindex="-1" aria-hidden="true">${art(s, 'st-img')}${watch(s)}</a>
        <div class="tc-body">
          <div class="mc-logo-row tc-logo-row">${pubs(s)}${place(s)}</div>
          ${s.ih ? ihead(s) : ''}
          <h3 class="tc-t${s.ih ? ' mc-t2' : ''}"><a href="${esc(s.href)}">${esc(s.title)}</a></h3>
          ${s.ih ? '' : `<p class="tc-x">${esc(s.impact)}</p>`}
          ${btns(s)}
        </div></article>`;
    const box = (href, title, text, cta) => `<a class="xbox" href="${esc(href)}"><h4>${title}</h4><p>${esc(text || '')}</p><span class="xbox-cta">${cta} <span class="ar">→</span></span></a>`;
    const xcard = (s) => `<article class="mcard">
        <a class="mc-img" href="${esc(s.href)}" tabindex="-1" aria-hidden="true">${art(s, 'st-img')}${watch(s)}</a>
        <div class="mc-logo-row">${pubs(s)}${place(s)}</div>
        ${s.ih ? ihead(s) : ''}
        <h3 class="mc-t${s.ih ? ' mc-t2' : ''}"><a href="${esc(s.href)}">${esc(s.title)}</a></h3>
        ${s.ih ? '' : `<p class="mc-x">${esc(s.impact)}</p>`}
        ${btns(s)}</article>`;
    const POPULAR = ['story-greenbelt.html', 'story-guptaleaks.html', 'story-poisoned.html', 'story-unfounded.html', 'story-elpais.html', 'story-bickershaw.html', 'story-pfas.html', 'story-ghana.html', 'story-civio.html'];
    const render = (mode) => {
      const feat = data.find((s) => s.featured) || data[0];
      const pinned = ['story-potsdam.html', 'story-elpais.html', 'story-towing.html'].map((h) => data.find((s) => s.href === h)).filter((s) => s && s !== feat);
      let rest = data.filter((s) => s !== feat && !pinned.includes(s));
      const vid = rest.find((s) => s.video);
      if (vid) rest = [vid, ...rest.filter((s) => s !== vid)];
      if (mode === 'popular') rest = [...rest].sort((a, b) => POPULAR.indexOf(a.href) - POPULAR.indexOf(b.href));
      const trio = pinned.map((s) => side(s));
      document.getElementById('feed').innerHTML = lead(feat) + `<div class="trio">${trio.join('')}</div>`;
      document.getElementById('xcards').innerHTML = rest.map(xcard).join('');
      for (const b of document.querySelectorAll('.feed button')) b.setAttribute('aria-pressed', String(b.dataset.feed === mode));
    };
    for (const b of document.querySelectorAll('.feed button')) b.addEventListener('click', () => render(b.dataset.feed));
    const scope = feedEl.dataset.scope;
    if (scope) feedEl.innerHTML = data.filter((s) => s.scope === scope).map(xcard).join('');
    else render('latest');
    /* Filter every story by the kind of change it brought about */
    if (!scope) {
      const used = Object.keys(IT).filter((t) => data.some((s) => (s.it || []).includes(t)));
      const bar = document.createElement('div');
      bar.className = 'ifilter';
      bar.setAttribute('role', 'group');
      bar.setAttribute('aria-label', 'Filter stories by impact');
      bar.innerHTML = '<span class="if-lab">Filter by impact</span><div class="if-row"><button type="button" class="if-b" data-it="" aria-pressed="true">All</button>' +
        used.map((t) => `<button type="button" class="if-b" data-it="${t}" aria-pressed="false">${IT[t]} <span class="if-n">${data.filter((s) => (s.it || []).includes(t)).length}</span></button>`).join('') + '</div>';
      feedEl.parentNode.insertBefore(bar, feedEl);
      const head = feedEl.parentNode.querySelector('h2, h3');
      const headTxt = head ? head.textContent : '';
      bar.addEventListener('click', (ev) => {
        const b = ev.target.closest('.if-b');
        if (!b) return;
        const t = b.dataset.it;
        for (const x of bar.querySelectorAll('.if-b')) x.setAttribute('aria-pressed', String(x === b));
        if (!t) { render('latest'); if (head) head.textContent = headTxt; return; }
        feedEl.innerHTML = data.filter((s) => (s.it || []).includes(t)).map(xcard).join('');
        if (head) head.textContent = IT[t];
      });
    }
  }
}

/* Story pages: glide to the section named in the link (#story, #impact, #why) and highlight it */
(() => {
  const IDS = ['story', 'impact', 'why'];
  if (!document.querySelector('article h2[id]')) return;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const flash = (sec) => { sec.classList.remove('jm-focus'); void sec.offsetWidth; sec.classList.add('jm-focus'); setTimeout(() => sec.classList.remove('jm-focus'), 3200); };
  const go = (fromTop) => {
    const id = location.hash.slice(1);
    if (!IDS.includes(id)) return;
    const h = document.getElementById(id), sec = h && h.closest('section');
    if (!h || !sec) return;
    if (reduce) { h.scrollIntoView(); flash(sec); return; }
    if (fromTop) window.scrollTo(0, 0);
    setTimeout(() => { h.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(() => flash(sec), 700); }, fromTop ? 400 : 0);
  };
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const start = () => go(true);
  const html = document.documentElement;
  const ready = () => {
    if (!html.classList.contains('jm-locked')) return start();
    const mo = new MutationObserver(() => { if (!html.classList.contains('jm-locked')) { mo.disconnect(); start(); } });
    mo.observe(html, { attributes: true, attributeFilter: ['class'] });
  };
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
  window.addEventListener('hashchange', () => go(false));
})();
/* Mobile: dots for the intro-card row and a back-to-top button */
(function(){
  function init(){
    var row=document.querySelector('.hcards');
    if(row&&!document.querySelector('.hcards-dots')){
      var cards=row.querySelectorAll('.hcard');
      if(cards.length>1){
        var d=document.createElement('div');d.className='hcards-dots';d.setAttribute('aria-hidden','true');
        cards.forEach(function(_,i){var s=document.createElement('i');if(!i)s.className='on';d.appendChild(s);});
        row.insertAdjacentElement('afterend',d);
        row.addEventListener('scroll',function(){
          var w=cards[0].getBoundingClientRect().width+12,k=Math.round(row.scrollLeft/w);
          if(row.scrollLeft+row.clientWidth>=row.scrollWidth-4)k=cards.length-1;
          d.querySelectorAll('i').forEach(function(x,j){x.className=j===k?'on':'';});
        },{passive:true});
      }
    }
    var b=document.createElement('button');b.type='button';b.className='totop';b.setAttribute('aria-label','Back to top');b.innerHTML='&#8593;';
    b.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
    document.body.appendChild(b);
    var on=false;window.addEventListener('scroll',function(){var s=window.scrollY>1400;if(s!==on){on=s;b.classList.toggle('on',s);}},{passive:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
