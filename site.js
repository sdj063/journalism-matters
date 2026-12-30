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
    const ihead = (s, big) => `<div class="ih ih-after${big ? ' ih-big' : ''}"><div class="ih-chips">${(s.it || []).map((t) => `<span class="ib-chip ib-${t}">${ITI[t]}<span>${IT[t]}</span></span>`).join(' ')}</div><p class="ih-h"><a href="${esc(s.href)}#impact">${esc(s.ih)}</a></p></div>`;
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
          <h2 class="fc-t"><a href="${esc(s.href)}">${esc(s.title)}</a></h2>
          ${s.ih ? ihead(s, true) : ''}
          ${btns(s)}
        </div></article>`;
    const side = (s, kick) => `<article class="tcard">
        <a class="tc-img" href="${esc(s.href)}" tabindex="-1" aria-hidden="true">${art(s, 'st-img')}${watch(s)}</a>
        <div class="tc-body">
          <div class="mc-logo-row tc-logo-row">${pubs(s)}${place(s)}</div>
          <h3 class="tc-t"><a href="${esc(s.href)}">${esc(s.title)}</a></h3>
          ${s.ih ? ihead(s) : ''}
          ${s.ih ? '' : `<p class="tc-x">${esc(s.impact)}</p>`}
          ${btns(s)}
        </div></article>`;
    const box = (href, title, text, cta) => `<a class="xbox" href="${esc(href)}"><h4>${title}</h4><p>${esc(text || '')}</p><span class="xbox-cta">${cta} <span class="ar">→</span></span></a>`;
    const xcard = (s) => `<article class="mcard">
        <a class="mc-img" href="${esc(s.href)}" tabindex="-1" aria-hidden="true">${art(s, 'st-img')}${watch(s)}</a>
        <div class="mc-logo-row">${pubs(s)}${place(s)}</div>
        <h3 class="mc-t"><a href="${esc(s.href)}">${esc(s.title)}</a></h3>
        ${s.ih ? ihead(s) : ''}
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
/* ===== App-style phone layout (≤639px only) ===== */
(function(){
  if (!window.matchMedia || !matchMedia('(max-width:639px)').matches) return;
  var d = document, B = d.body;
  B.classList.add('mx');
  var esc = function(v){ return String(v == null ? '' : v).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
  var page = (location.pathname.split('/').pop() || 'index.html');
  if (page === '') page = 'index.html';
  var IC = {
    home:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" fill="currentColor"/></svg>',
    stories:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="14" height="16" rx="1.5"/><path d="M17 8h3v10.5a1.5 1.5 0 0 1-3 0z"/><path d="M6.5 8h7M6.5 12h7M6.5 16h4"/></svg>',
    map:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    video:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M10 8.5v7l5.5-3.5z" fill="currentColor"/></svg>',
    fund:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M2.5 10 12 4l9.5 6z"/></svg>',
    search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>',
    back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg>',
    share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M5 11v8.5A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V11"/></svg>',
    print:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 3h10v4H7z"/><path d="M4 8h16a2 2 0 0 1 2 2v6h-4v-3H6v3H2v-6a2 2 0 0 1 2-2z"/><path d="M7 15h10v6H7z"/></svg>',
    chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>'
  };
  /* Icons: Lucide (lucide.dev, ISC licence), the standard icon set for React apps */
  IC.home = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" /></svg>";
  IC.stories = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 18h-5\" /> <path d=\"M18 14h-8\" /> <path d=\"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2\" /> <rect width=\"8\" height=\"4\" x=\"10\" y=\"6\" rx=\"1\" /></svg>";
  IC.map = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /> <path d=\"M2 12h20\" /></svg>";
  IC.video = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m12.296 3.464 3.02 3.956\" /> <path d=\"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z\" /> <path d=\"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" /> <path d=\"m6.18 5.276 3.1 3.899\" /></svg>";
  IC.fund = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10 18v-7\" /> <path d=\"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z\" /> <path d=\"M14 18v-7\" /> <path d=\"M18 18v-7\" /> <path d=\"M3 22h18\" /> <path d=\"M6 18v-7\" /></svg>";
  IC.search = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m21 21-4.34-4.34\" /> <circle cx=\"11\" cy=\"11\" r=\"8\" /></svg>";
  IC.back = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m15 18-6-6 6-6\" /></svg>";
  IC.share = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 2v13\" /> <path d=\"m16 6-4-4-4 4\" /> <path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\" /></svg>";
  IC.print = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\" /> <path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\" /> <rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\" /></svg>";
  IC.chev = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m9 18 6-6-6-6\" /></svg>";
  IC.x = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" /></svg>";
  var share = function(){
    var t = d.title;
    if (navigator.share) { navigator.share({ title: t, url: location.href }).catch(function(){}); }
    else if (navigator.clipboard) { navigator.clipboard.writeText(location.href).then(function(){ toast('Link copied'); }); }
  };
  var toast = function(msg){
    var t = d.createElement('div'); t.className = 'mx-toast'; t.textContent = msg; B.appendChild(t);
    setTimeout(function(){ t.classList.add('on'); }, 10); setTimeout(function(){ t.classList.remove('on'); setTimeout(function(){ t.remove(); }, 300); }, 1600);
  };

  /* 1. Bottom tab bar on every page (Guardian-style single bar) */
  IC.menu = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 5h16\" /> <path d=\"M4 12h16\" /> <path d=\"M4 19h16\" /></svg>";
  IC.landmark = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10 18v-7\" /> <path d=\"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z\" /> <path d=\"M14 18v-7\" /> <path d=\"M18 18v-7\" /> <path d=\"M3 22h18\" /> <path d=\"M6 18v-7\" /></svg>";
  var tabs = [['index.html','Home','home'],['stories.html','Stories','stories'],['landmarks.html','Landmarks','landmark'],['map.html','Map','map'],['video.html','Video','video']];
  var isStory = /^story-/.test(page);
  var cur = isStory ? 'stories.html' : page;
  var bar = d.createElement('nav'); bar.className = 'mx-tabs'; bar.setAttribute('aria-label','Main');
  bar.innerHTML = '<div class="mx-tabs-in">' + tabs.map(function(t){
    return '<a href="' + t[0] + '"' + (cur === t[0] ? ' aria-current="page"' : '') + '>' + IC[t[2]] + '<span>' + t[1] + '</span></a>';
  }).join('') + '<button type="button" class="mx-menu-b" aria-expanded="false" aria-controls="mnav">' + IC.menu + '<span>Menu</span></button></div>';
  B.appendChild(bar);
  if (page === 'index.html') bar.querySelector('a[href="index.html"]').addEventListener('click', function(e){ e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); });
  if (page === 'stories.html' && location.hash === '#search') { setTimeout(function(){ var i = d.getElementById('story-search'); if (i) { i.scrollIntoView({ block: 'center' }); i.focus(); } }, 300); }
  // Menu tab opens the site menu as a full-screen sheet
  var mnav = d.getElementById('mnav'), mb = bar.querySelector('.mx-menu-b');
  if (mnav) {
    B.appendChild(mnav); mnav.classList.add('mx-sheet');
    if (!mnav.querySelector('.mx-sheet-h')) mnav.insertAdjacentHTML('afterbegin', '<div class="mx-sheet-h"><span>Menu</span><button type="button" class="mx-sheet-x" aria-label="Close menu">' + IC.x + '</button></div>');
    var setOpen = function(o){ mnav.hidden = !o; mb.setAttribute('aria-expanded', String(o)); B.classList.toggle('mx-locked', o); var hb = d.querySelector('.menu-btn'); if (hb) hb.setAttribute('aria-expanded', String(o)); };
    mb.addEventListener('click', function(){ setOpen(mnav.hidden); });
    mnav.querySelector('.mx-sheet-x').addEventListener('click', function(){ setOpen(false); });
    d.addEventListener('keydown', function(e){ if (e.key === 'Escape') setOpen(false); });
  } else { mb.addEventListener('click', function(){ location.href = 'index.html'; }); }
  // Search moves to the top right, like the Guardian
  var acts = d.querySelector('.hd-actions');
  if (acts && !acts.querySelector('.mx-hsearch')) acts.insertAdjacentHTML('afterbegin', '<a class="mx-hsearch" href="stories.html#search" aria-label="Search stories">' + IC.search + '</a>');

  /* 2. Badges under the logo: Supporting Journalism, Advisory Council, Themes (drop-down sheet) */
  var strip = d.querySelector('.mstrip-in'), stripNav = d.querySelector('.mstrip');
  if (strip && stripNav) {
    var THEMES = [['law','Law or policy changed'],['held','Officials held to account'],['inquiry','Inquiry or prosecution'],['corruption','Corruption exposed'],['public','Public mobilised'],['pressure','Political pressure'],['community','Communities served']];
    var IC_SJ = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17\" /> <path d=\"m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\" /> <path d=\"m2 16 6 6\" /> <circle cx=\"16\" cy=\"9\" r=\"2.9\" /> <circle cx=\"6\" cy=\"5\" r=\"3\" /></svg>", IC_AC = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 21a8 8 0 0 0-16 0\" /> <circle cx=\"10\" cy=\"8\" r=\"5\" /> <path d=\"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3\" /></svg>", IC_TH = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" /></svg>", IC_DN = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 9 6 6 6-6\" /></svg>";
    var base = page === 'index.html' ? '' : 'index.html';
    strip.innerHTML =
      '<button type="button" class="mx-b mx-b-th" aria-expanded="false" aria-controls="mx-tsheet"><span class="mx-ith">' + IC_TH + '</span><span>Themes<span class="mx-dn">' + IC_DN + '</span></span></button>' +
      '<a href="sustaining.html" class="mx-b"' + (page === 'sustaining.html' ? ' aria-current="page"' : '') + '><span class="mx-ith">' + IC_SJ + '</span>Supporting Journalism</a>' +
      '<a href="advisory.html" class="mx-b"' + (page === 'advisory.html' ? ' aria-current="page"' : '') + '><span class="mx-ith">' + IC_AC + '</span>Advisory Council</a>' +
      '<a href="landmarks.html" class="mx-b"' + (page === 'landmarks.html' ? ' aria-current="page"' : '') + '>Landmarks</a>' +
      '<a href="submit.html" class="mx-b"' + (page === 'submit.html' ? ' aria-current="page"' : '') + '>Submit a story</a>';
    var sheet = d.createElement('div'); sheet.id = 'mx-tsheet'; sheet.className = 'mx-tsheet'; sheet.hidden = true;
    sheet.innerHTML = '<p class="mx-tsheet-h">Browse by theme</p><ul>' + THEMES.map(function(t){ return '<li><a href="' + base + '#it-' + t[0] + '" data-it="' + t[0] + '"' + (page === 'index.html' && location.hash === '#it-' + t[0] ? ' aria-current="true"' : '') + '>' + t[1] + '</a></li>'; }).join('') + '</ul><a class="mx-tsheet-all" href="stories.html">All impact stories</a>';
    stripNav.appendChild(sheet);
    var scrim = d.createElement('div'); scrim.className = 'mx-scrim'; scrim.hidden = true; B.appendChild(scrim);
    var tb = strip.querySelector('.mx-b-th');
    var openT = function(o){ sheet.hidden = !o; scrim.hidden = !o; tb.setAttribute('aria-expanded', String(o)); if (o) requestAnimationFrame(function(){ sheet.classList.add('on'); }); else sheet.classList.remove('on'); };
    tb.addEventListener('click', function(){ openT(sheet.hidden); });
    scrim.addEventListener('click', function(){ openT(false); });
    d.addEventListener('keydown', function(e){ if (e.key === 'Escape') openT(false); });
    sheet.addEventListener('click', function(e){
      var a = e.target.closest('a[data-it]'); if (!a) return;
      sheet.querySelectorAll('a[data-it]').forEach(function(x){ x.removeAttribute('aria-current'); }); a.setAttribute('aria-current', 'true');
      openT(false);
    });
  }

  /* 3. Homepage */
  var data = window.JM_STORIES;
  if (page === 'index.html' && data && data.length) {
    var real = function(s){ return s.img && s.img.indexOf('story-a.jpg') < 0 && s.img.indexOf('story-b.jpg') < 0; };
    var bits = function(s){ var p = s.meta.split(' · '); return { year: p[p.length - 1], country: p[p.length - 2] || '', outlet: p.slice(0, -2).join(' · ') }; };
    var IT = { law:'Law or policy changed', held:'Officials held to account', inquiry:'Inquiry or prosecution', corruption:'Corruption exposed', public:'Public mobilised', pressure:'Political pressure', community:'Communities served' };
    var pic = function(s, cls){
      if (real(s)) return '<img class="' + cls + (s.fit === 'contain' ? ' mx-contain' : '') + '" src="' + esc(s.img) + '" alt="" loading="lazy"' + (s.pos ? ' style="object-position:' + esc(s.pos) + '"' : '') + '>';
      return '<img class="' + cls + ' mx-ph" src="assets/jm-placeholder.jpg" alt="" loading="lazy">';
    };
    var logos = function(s){ return (s.pubs || []).map(function(p){ return p.logo ? '<img src="' + esc(p.logo) + '" alt="' + esc(p.name) + '">' : '<span>' + esc(p.name) + '</span>'; }).join(''); };
    var FLC = { 'Australia':'au','Canada':'ca','Germany':'de','Ghana':'gh','Ireland':'ie','Israel':'il','Netherlands':'nl','Portugal':'pt','South Africa':'za','Spain':'es','United Kingdom':'gb','United States':'us' };
    var flag = function(c){ return FLC[c] ? '<span class="fi fi-' + FLC[c] + ' mx-fl" aria-hidden="true"></span>' : ''; };
    var chips = function(s){ return (s.it || []).length ? '<span class="mx-ich">' + s.it.map(function(t){ return '<span class="mx-ic">' + esc(IT[t]) + '</span>'; }).join('') + '</span>' : ''; };
    var clogos = function(s){ var l = (s.pubs || []).filter(function(p){ return p.logo; }); return l.length ? '<span class="mx-cl">' + l.map(function(p){ return '<img src="' + esc(p.logo) + '" alt="' + esc(p.name) + '" loading="lazy">'; }).join('') + flag(bits(s).country) + '</span>' : '<span class="mx-cl mx-cl-t">' + esc(bits(s).outlet) + '</span>'; };
    var feat = data.filter(function(s){ return s.featured; })[0] || data[0];
    var b = bits(feat);
    var hero = '<section class="mx-sec"><p class="mx-lab mx-red">Featured story</p>' +
      '<a class="mx-hero" href="' + esc(feat.href) + '">' + pic(feat, 'mx-hero-img') + '</a>' +
      '<h2 class="mx-hero-t"><a href="' + esc(feat.href) + '">' + esc(feat.title) + '</a></h2>' +
      '<div class="mx-by"><span>By</span>' + logos(feat) + '</div>' +
      (feat.ih ? '<p class="mx-deck">' + esc(feat.ih) + '</p>' : '') +
      chips(feat) + '</section>';
    var sq = function(s){ var x = bits(s); return '<a class="mx-sq" href="' + esc(s.href) + '">' + pic(s, 'mx-sq-img') + (s.video ? '<span class="mx-play" aria-hidden="true"></span>' : '') + clogos(s) + '<span class="mx-sq-t">' + esc(s.title) + '</span>' + chips(s) + '</a>'; };
    var wide = function(s){ var x = bits(s); return '<a class="mx-wc" href="' + esc(s.href) + '">' + pic(s, 'mx-wc-img') + (s.video ? '<span class="mx-play" aria-hidden="true"></span>' : '') + clogos(s) + '<span class="mx-wc-t">' + esc(s.title) + '</span>' + (s.ih ? '<span class="mx-wc-i">' + esc(s.ih) + '</span>' : '') + chips(s) + '</a>'; };
    var rest = data.filter(function(s){ return s !== feat; });
    var latest = '<section class="mx-sec mx-latest"><a class="mx-lab mx-lab-link" href="stories.html">Latest ' + IC.chev + '</a><div class="mx-row">' + rest.slice(0, 8).map(sq).join('') + '</div></section>';
    var pkg = '';
    var SH = [['law','Law or Policy Changed'],['held','Officials Held to Account'],['inquiry','Inquiry or Prosecution'],['corruption','Corruption Exposed'],['public','Public Mobilised'],['pressure','Political Pressure'],['community','Communities Served']];
    var shelves = SH.map(function(z){
      var l = data.filter(function(s){ return (s.it || []).indexOf(z[0]) >= 0; });
      var LAST = { held: ['story-towing.html'] };
      if (LAST[z[0]]) l = l.filter(function(s){ return LAST[z[0]].indexOf(s.href) < 0; }).concat(l.filter(function(s){ return LAST[z[0]].indexOf(s.href) >= 0; }));
      if (!l.length) return '';
      return '<section class="mx-shelf" id="it-' + z[0] + '"><h2 class="mx-sh">' + z[1] + '</h2><div class="mx-row">' + l.map(wide).join('') + '</div></section>';
    }).join('');
    var all = '<a class="mx-all" href="stories.html">See all impact stories ' + IC.chev + '</a>';
    var box = d.createElement('div'); box.id = 'mhome'; box.className = 'wrap'; box.innerHTML = hero + latest + pkg + shelves + all;
    var anchor = d.querySelector('.msust') || d.querySelector('.hcards-band');
    if (anchor) anchor.insertAdjacentElement('afterend', box);
    var lmt = d.querySelector('.lmt-sec'), lat = box.querySelector('.mx-latest'); if (lmt && lat) { lmt.classList.add('mx-lmt'); lat.insertAdjacentElement('afterend', lmt); }
    var dots = d.querySelector('.hcards-dots'); if (dots) { var band = d.querySelector('.hcards-band'); if (band) band.appendChild(dots); }
  }

  /* 4. Story pages */
  var art = d.querySelector('article');
  var head = art && art.querySelector('.st-head');
  if (isStory && head) {
    B.classList.add('mx-story');
    var h1 = head.querySelector('h1');
    var media = head.nextElementSibling && head.nextElementSibling.nextElementSibling;
    if (media && !media.querySelector('figure, img, .vposter, .ph-lead')) media = null;
    var top = d.createElement('div'); top.className = 'mx-top';
    if (media) { top.appendChild(media); media.classList.add('mx-media'); }
    var phl = media && media.querySelector('.st-ph-lead');
    var back = function(){ if (history.length > 1 && d.referrer && d.referrer.indexOf(location.host) >= 0) history.back(); else location.href = 'index.html'; };
    top.insertAdjacentHTML('beforeend', '<button type="button" class="mx-fab mx-back" aria-label="Back">' + IC.back + '</button><div class="mx-pill"><a href="#impact" aria-label="Jump to the impact"><span class="mx-pill-n">Impact</span></a><button type="button" class="mx-sh-b" aria-label="Share">' + IC.share + '</button></div>');
    art.insertBefore(top, head);
    // facts
    var kick = [].slice.call(head.querySelectorAll('p')).filter(function(p){ return / · /.test(p.textContent) && p.textContent.length < 80; })[0];
    var kb = kick ? kick.textContent.split(' · ') : [];
    var chips = [].slice.call(d.querySelectorAll('.ibox .ib-chip')).map(function(c){ return c.textContent.trim(); });
    var FL = { 'Australia':'au','Canada':'ca','Germany':'de','Ghana':'gh','Ireland':'ie','Israel':'il','Netherlands':'nl','Portugal':'pt','South Africa':'za','Spain':'es','United Kingdom':'gb','United States':'us' };
    var country = kb[1] || '', cc = FL[country];
    var pubs = head.querySelector('.pubs');
    if (kick) kick.classList.add('mx-hide'); if (pubs) pubs.classList.add('mx-hide'); var crumbs = head.querySelector('nav'); if (crumbs) crumbs.classList.add('mx-hide');
    var facts = d.createElement('div'); facts.className = 'mx-facts';
    facts.innerHTML = (pubs ? '<div class="mx-by mx-by-s"><span>By</span></div>' : '') +
      '<dl class="mx-dl">' +
      (country ? '<dt>Where</dt><dd>' + (cc ? '<span class="fi fi-' + cc + ' mx-flag"></span>' : '') + esc(country) + '</dd>' : '') +
      (kb[2] ? '<dt>When</dt><dd>' + esc(kb[2]) + '</dd>' : '') +
      (chips.length ? '<dt>Impact</dt><dd>' + chips.map(esc).join('<br>') + '</dd>' : '') +
      (kb[0] ? '<dt>Theme</dt><dd>' + esc(kb[0]) + '</dd>' : '') + '</dl>' +
      '<div class="mx-acts"><a class="mx-cta" href="#impact">See what changed</a><button type="button" class="mx-circ mx-sh-b" aria-label="Share">' + IC.share + '</button><button type="button" class="mx-circ mx-print" aria-label="Print">' + IC.print + '</button></div>';
    if (h1) h1.insertAdjacentElement('afterend', facts);
    if (pubs) { var by = facts.querySelector('.mx-by'); [].slice.call(pubs.querySelectorAll('img')).forEach(function(i){ by.appendChild(i.cloneNode(true)); }); }
    // deck with Read more
    var deck = facts.nextElementSibling;
    if (deck && deck.tagName === 'P' && deck.textContent.length > 160) {
      deck.classList.add('mx-clamp');
      var rm = d.createElement('button'); rm.type = 'button'; rm.className = 'mx-rm'; rm.textContent = 'Read more';
      rm.addEventListener('click', function(){ deck.classList.remove('mx-clamp'); rm.remove(); });
      deck.insertAdjacentElement('afterend', rm);
    }
    // sticky compact bar
    var sb = d.createElement('div'); sb.className = 'mx-sbar'; sb.setAttribute('aria-hidden', 'true');
    sb.innerHTML = '<button type="button" class="mx-fab mx-back" tabindex="-1" aria-label="Back">' + IC.back + '</button><span class="mx-sbar-t">' + esc(h1 ? h1.textContent : d.title) + '</span><button type="button" class="mx-fab mx-sh-b" tabindex="-1" aria-label="Share">' + IC.share + '</button>';
    B.appendChild(sb);
    var on = false;
    var chk = function(){ var y = h1 ? h1.getBoundingClientRect().bottom : 0; var s = y < 40; if (s !== on) { on = s; sb.classList.toggle('on', s); } };
    addEventListener('scroll', chk, { passive: true }); chk();
    d.querySelectorAll('.mx-back').forEach(function(x){ x.addEventListener('click', back); });
    d.querySelectorAll('.mx-sh-b').forEach(function(x){ x.addEventListener('click', share); });
    d.querySelectorAll('.mx-print').forEach(function(x){ x.addEventListener('click', function(){ print(); }); });
  }
})();

/* Stories without a photo: show the outlet's logo on a soft tile (all screen sizes) */
(function(){
  var t = document.querySelector('.ph-lead'); if (!t) return;
  var im = document.createElement('img'); im.src = 'assets/jm-placeholder.jpg'; im.alt = ''; im.className = 'st-ph-lead ph-lead-img'; t.replaceWith(im);
})();
