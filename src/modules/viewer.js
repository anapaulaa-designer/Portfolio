import Lenis from 'lenis';
import { projects } from '../data.js';
import { tr } from '../i18n.js';

const pad = (n) => String(n).padStart(2, '0');

const hexBadges = () => `
  <div class="hexes" aria-hidden="true">
    <span class="hex hex--orange"><b>8h</b><small>${tr('Esforço', 'Effort')}</small></span>
    <span class="hex hex--yellow"><b>+10</b><small>${tr('Pontos', 'Points')}</small></span>
  </div>`;

function sectionHTML(s, p) {
  const img = (src, cls = '') => `<img class="${cls}" src="${src}" alt="${s.title}, ${p.name}" loading="lazy" />`;
  if (s.type === 'palette') return `
    <section class="vs vs-palette" data-reveal>
      <div class="vs__text"><h3>${s.title}</h3><p>${s.text}</p>
        <ul class="swatches">${s.colors.map((c) => `<li><i style="background:${c.hex}"></i><b>${c.name}</b><span>${c.use}</span><code>${c.hex}</code></li>`).join('')}</ul>
      </div>
      <figure class="vs__media">${img(s.img)}</figure>
      ${s.board ? `<figure class="vs-board" data-pan><figcaption>${tr('O design system completo: logos, fontes, cores, componentes, ícones, espaçamento e ilustrações', 'The full design system: logos, fonts, colors, components, icons, spacing and illustrations')}</figcaption><div class="vs-board__win" data-pan-win>${img(s.board)}</div></figure>` : ''}
    </section>`;
  if (s.type === 'feature') return `
    <section class="vs vs-feature vs-feature--${s.layout}" data-reveal>
      <div class="vs__text"><h3>${s.title}</h3><p>${s.text}</p></div>
      <div class="vs__media" data-reveal-media>${s.imgs.map((m) => img(m)).join('')}${s.badges ? hexBadges() : ''}</div>
    </section>`;
  if (s.type === 'tour') return `
    <section class="vs vs-tour" data-reveal>
      <div class="vs__text"><h3>${s.title}</h3><p>${s.text}</p>
        <ol class="tour-quotes">${s.quotes.map((q) => `<li>${q}</li>`).join('')}</ol>
      </div>
      <div class="tour-stack">${s.imgs.map((m, k) => img(m, k ? '' : 'is-on')).join('')}</div>
      <div class="tour-phones">${s.phones.map((m) => img(m)).join('')}</div>
    </section>`;
  if (s.type === 'compare') return `
    <section class="vs vs-compare" data-reveal>
      <div class="vs__text"><h3>${s.title}</h3><p>${s.text}</p></div>
      <div class="vs-compare__pair">
        <figure>${img(s.imgs[0])}<figcaption>${(s.captions || [tr('Tema escuro', 'Dark theme')])[0]}</figcaption></figure>
        <figure>${img(s.imgs[1])}<figcaption>${(s.captions || [, tr('Tema claro', 'Light theme')])[1]}</figcaption></figure>
      </div>
      ${s.extra ? `<figure class="vs-compare__extra">${img(s.extra)}<figcaption>${tr('Marcas WorkPlayer e WorkTrix e a família de módulos', 'WorkPlayer and WorkTrix brands and the module family')}</figcaption></figure>` : ''}
    </section>`;
  if (s.type === 'research') return `
    <section class="vs vs-research" data-reveal>
      <div class="vs__text"><h3>${s.title}</h3><p>${s.text}</p>
        <div class="vs-points">${s.points.map((pt) => `<div><b>${pt.title}</b><span>${pt.text}</span></div>`).join('')}</div>
      </div>
      <div class="vs-research__grid">${s.imgs.map((m) => `<figure>${img(m)}</figure>`).join('')}</div>
    </section>`;
  if (s.type === 'themes') return `
    <section class="vs vs-themes" data-reveal data-themes>
      <div class="vs__text"><h3>${s.title}</h3><p>${s.text}</p>
        <div class="theme-switch" role="group" aria-label="${tr('Tema das telas', 'Screen theme')}">
          <button type="button" data-theme="dark" aria-pressed="true">${tr('Escuro', 'Dark')}</button>
          <button type="button" data-theme="light" aria-pressed="false">${tr('Claro', 'Light')}</button>
          <i aria-hidden="true"></i>
        </div>
      </div>
      <figure class="themes__screen" data-mode="dark">
        <img class="themes__dark" src="${s.pairs[0].dark}" alt="${s.pairs[0].label}, ${tr('modo escuro', 'dark mode')}" loading="lazy" />
        <img class="themes__light" src="${s.pairs[0].light}" alt="${s.pairs[0].label}, ${tr('modo claro', 'light mode')}" loading="lazy" />
      </figure>
      <div class="themes__thumbs" role="group" aria-label="${tr('Escolher tela', 'Choose a screen')}">
        ${s.pairs.map((pr, k) => `<button type="button" data-pair="${k}" data-dark="${pr.dark}" data-light="${pr.light}" data-label="${pr.label}" aria-pressed="${k === 0}"><span><img src="${pr.dark}" alt="" loading="lazy" /><img src="${pr.light}" alt="" loading="lazy" /></span>${pr.label}</button>`).join('')}
      </div>
    </section>`;
  if (s.type === 'pan') return `
    <section class="vs vs-pan vs-pan--${s.imgs.length > 1 ? 'duo' : 'solo'}" data-reveal>
      <div class="vs__text"><h3>${s.title}</h3><p>${s.text}</p></div>
      <div class="pan-row">
        ${s.imgs.map((m) => `
        <figure class="pan pan--${s.frame || 'browser'}" data-pan>
          ${s.frame === 'browser' ? '<span class="pan__bar" aria-hidden="true"><i></i><i></i><i></i></span>' : ''}
          <div class="pan__win" data-pan-win>${img(m)}</div>
        </figure>`).join('')}
      </div>
    </section>`;
  if (s.type === 'deck') return `
    <section class="vs vs-deck" data-reveal data-deck>
      <div class="vs__text"><h3>${s.title}</h3><p>${s.text}</p>
        <div class="deck__nav">
          <button type="button" data-deck="prev">${tr('Anterior', 'Previous')}</button>
          <span class="deck__count" aria-live="polite"><b>1</b> ${tr('de', 'of')} ${s.imgs.length} · <em>${s.labels[0]}</em></span>
          <button type="button" data-deck="next">${tr('Próxima', 'Next')}</button>
        </div>
      </div>
      <div class="deck" data-labels="${s.labels.join('|')}">
        ${s.imgs.map((m, k) => `<img class="deck__page" src="${m}" alt="${tr('Manual de marca, página', 'Brand manual, page')} ${s.labels[k]}" loading="lazy" data-deck="next" />`).join('')}
      </div>
    </section>`;
  if (s.type === 'video') return `
    <section class="vs vs-video" data-reveal>
      <div class="vs__text"><h3>${s.title}</h3><p>${s.text}</p></div>
      <figure class="vs-video__media"><video muted loop playsinline preload="none" poster="${s.poster}" data-src="${s.src}" aria-label="${s.title}"></video></figure>
    </section>`;
  return '';
}

// Sequência de telas que se troca sozinha, como um gif (some com movimento reduzido: aí avança no clique)
function loopHTML(list, labels, alt) {
  return `<div class="loop" data-loop data-k="0" role="img" aria-label="${alt}">
    <div class="loop__stage">${list.map((src, k) => `<img src="${src}" alt="" ${k ? 'loading="lazy"' : ''} class="${k ? '' : 'is-on'}" />`).join('')}</div>
    ${labels ? `<span class="loop__label">${labels.map((l, k) => `<b class="${k ? '' : 'is-on'}">${l}</b>`).join('')}</span>` : ''}
    <span class="loop__dots" aria-hidden="true">${list.map((_, k) => `<i class="${k ? '' : 'is-on'}"></i>`).join('')}</span>
  </div>`;
}

function cardHTML(p, i) {
  const next = projects[(i + 1) % projects.length];
  const decisions = p.decisions.map((d, k) => `
    <article class="vc-dec" data-reveal>
      <div class="vc-dec__text">
        <span class="vc-dec__n">${pad(k + 1)}</span>
        <h4>${d.title}</h4>
        <p>${d.text}</p>
      </div>
      <figure class="vc-dec__media${p.galleryType === 'phone' ? '' : ' vc-dec__media--bleed'}" data-reveal-media>${d.loop ? loopHTML(d.loop, d.labels, `${d.title}, ${p.name}`) : `<img src="${d.img}" alt="${d.title}, ${p.name}" loading="lazy" />`}</figure>
    </article>`).join('');
  const process = p.process ? `
    <section class="vc-block vc-process" data-reveal>
      <h3>${p.process.title}</h3>
      <div><p>${p.process.text}</p><img src="${p.process.img}" alt="${tr('Wireframe do', 'Wireframe of')} ${p.name}" loading="lazy" /></div>
    </section>` : '';
  const words = `${p.name}  ✦  ${p.kind}  ✦  ${p.area}  ✦  `;
  const parts = p.parts ? `
    <section class="vc-parts" data-reveal>
      <h3>${p.parts.length === 2 ? tr('Dois portais, um sistema visual', 'Two portals, one visual system') : tr(`${p.parts.length} painéis, uma linguagem`, `${p.parts.length} dashboards, one language`)}</h3>
      <div class="vc-parts__grid">
        ${p.parts.map((pt) => `
          <article class="vc-part">
            <figure>${pt.loop ? loopHTML(pt.loop, null, pt.name) : `<img src="${pt.img}" alt="${pt.name}" loading="lazy" />`}</figure>
            <div class="vc-part__body">
              <h4>${pt.name}</h4>
              <span>${pt.role}</span>
              <p>${pt.text}</p>
            </div>
          </article>`).join('')}
      </div>
    </section>` : '';
  return `
  <div class="vcard__scroll">
    <div class="vcard__content">
      <header class="vc-hero">
        <div>
          ${p.featured ? `<span class="vc-flag">${tr('Projeto em destaque', 'Featured project')}</span>` : ''}
          <h2 class="vc-title"><span class="line"><span>${p.name}</span></span></h2>
          ${p.role ? `<p class="vc-role">${tr('Atuei como', 'My role:')} <b>${p.role}</b></p>` : ''}
          <p class="vc-sum">${p.summary}</p>
        </div>
        <aside class="vc-side">
          <dl>
            <div><dt>${tr('Projeto', 'Project')}</dt><dd>${pad(i + 1)} ${tr('de', 'of')} ${pad(projects.length)}</dd></div>
            ${p.role ? `<div><dt>${tr('Papel', 'Role')}</dt><dd>${p.role}</dd></div>` : ''}
            <div><dt>${tr('Tipo', 'Type')}</dt><dd>${p.kind}</dd></div>
            <div><dt>${tr('Área', 'Field')}</dt><dd>${p.area}</dd></div>
            <div><dt>${tr('Ferramentas', 'Tools')}</dt><dd>${p.tools.join(', ')}</dd></div>
            <div><dt>${p.category === 'brand' ? tr('Entregas', 'Deliverables') : tr('Protótipo', 'Prototype')}</dt><dd>${p.countLabel || `${p.screensCount} ${tr('telas', 'screens')}`}</dd></div>
          </dl>
        </aside>
      </header>
      <figure class="vc-cover">${p.video ? `
        <video muted loop playsinline preload="none" poster="${p.poster || p.cover}" data-src="${p.video}" aria-label="${tr('Apresentação animada das telas do', 'Animated walkthrough of')} ${p.name}"></video>
        <button type="button" class="vc-cover__toggle" data-act="video" aria-pressed="false"><span>${tr('Pausar', 'Pause')}</span></button>` : `<img src="${p.cover}" alt="${tr('Telas do', 'Screens of')} ${p.name}" />`}
      </figure>
      <section class="vc-block" data-reveal>
        <h3>${tr('O desafio', 'The challenge')}</h3>
        <p>${p.challenge}</p>
      </section>
      ${p.responsibilities ? `
      <section class="vc-resp" data-reveal>
        <h3>${tr('O que eu fiz', 'What I did')}</h3>
        <div class="vc-resp__grid">${p.responsibilities.map((r) => `<div><b>${r.title}</b><p>${r.text}</p></div>`).join('')}</div>
      </section>` : ''}
      ${p.approach ? `
      <section class="vc-approach" data-reveal>
        <h3>${tr('Como eu trabalhei', 'How I worked')}</h3>
        <ol>${p.approach.map((r, k) => `<li><span>${String(k + 1).padStart(2, '0')}</span><b>${r.title}</b><p>${r.text}</p></li>`).join('')}</ol>
      </section>` : ''}
      ${p.beforeAfter ? `
      <section class="vc-ba${p.beforeAfterKind === 'phone' ? ' vc-ba--phone' : ''}" data-reveal>
        <h3>${tr('Antes e depois', 'Before and after')}</h3>
        ${p.beforeAfter.map((b) => `
          <article class="ba">
            <div class="ba__text"><h4>${b.title}</h4><p>${b.text}</p></div>
            <div class="ba__pair">
              <figure class="ba__before"><figcaption>${tr('Antes', 'Before')}</figcaption><img src="${b.before}" alt="${b.title}, ${tr('sistema antigo', 'old system')}" loading="lazy" /></figure>
              <figure class="ba__after"><figcaption>${tr('Depois', 'After')}</figcaption><img src="${b.after}" alt="${b.title}, ${tr('novo design', 'new design')}" loading="lazy" /></figure>
            </div>
          </article>`).join('')}
      </section>` : ''}
      ${process}
      ${parts}
      ${(p.sections || []).map((s) => sectionHTML(s, p)).join('')}
      ${decisions ? `<section class="vc-decisions" aria-label="${tr('Decisões de design', 'Design decisions')}">${decisions}</section>` : ''}
      ${p.impact ? `
      <section class="vc-impact" data-reveal>
        <h3>${tr('O que mudou para quem usa', 'What changed for users')}</h3>
        <div class="vc-impact__grid">${p.impact.map((r) => `<div><b>${r.title}</b><p>${r.text}</p></div>`).join('')}</div>
      </section>` : ''}
      <section class="vc-gallery">
        <div class="vc-gallery__head"><h3>${p.category === 'brand' ? tr('Mais peças', 'More pieces') : tr('Mais telas', 'More screens')}</h3><span>${p.galleryNote || `${p.screensCount} ${tr('telas no protótipo completo', 'screens in the full prototype')}`}</span></div>
        <div class="vc-strip ${p.galleryType === 'web' ? 'vc-strip--web' : ''}">
          ${p.gallery.map((g) => `<img src="${g}" alt="${p.name}" loading="lazy" />`).join('')}
        </div>
      </section>
      ${p.related ? `
      <section class="vc-related" data-reveal>
        <p>${p.related.text}</p>
        <button type="button" data-goto="${p.related.slug}" data-cursor="${tr('Abrir', 'Open')}">${p.related.label}</button>
      </section>` : ''}
      ${p.privacyNote ? `<p class="vc-privacy">${p.privacyNote}</p>` : ''}
      <button class="vc-next" data-act="next" data-cursor="${tr('Próximo', 'Next')}">
        <small>${tr('Próximo projeto', 'Next project')}</small>
        <strong>${next.name}</strong>
      </button>
      <div class="vc-marquee" aria-hidden="true"><div>${words.repeat(8)}</div></div>
    </div>
  </div>
  <div class="vcard__shade"></div>`;
}

export function initViewer({ gsap, lenis, reduced }) {
  const root = document.querySelector('.viewer');
  const track = root.querySelector('.viewer__track');
  const backdrop = root.querySelector('.viewer__backdrop');
  const ui = root.querySelector('.viewer__ui');
  const curEl = root.querySelector('[data-cur]');
  root.querySelector('[data-total]').textContent = projects.length;

  const cards = projects.map((p, i) => {
    const c = document.createElement('article');
    c.className = 'vcard' + (p.theme === 'dark' ? ' vcard--dark' : '') + (p.featured ? ' vcard--featured' : '');
    c.style.setProperty('--accent', p.accent);
    c.style.setProperty('--accent-soft', p.accentSoft);
    c.setAttribute('aria-label', p.name);
    c.innerHTML = cardHTML(p, i);
    track.appendChild(c);
    return c;
  });

  let cur = 0, isOpen = false, busy = false, pushed = false, inner = null, innerTick = null;
  const dur = reduced ? 0.01 : 1;

  const slot = (off) => {
    const cw = cards[0].offsetWidth;
    const gap = Math.min(innerWidth * 0.04, 60);
    const a = Math.abs(off);
    return {
      y: 0, rotationX: 0,
      x: off * (cw + gap) * (a > 0 ? 0.98 : 1),
      z: -a * 260,
      rotationY: -Math.sign(off) * Math.min(a, 2) * 24,
      scale: 1 - Math.min(a, 2) * 0.04,
      autoAlpha: a > 1.5 ? 0 : 1,
    };
  };
  const shade = (c, off) => c.querySelector('.vcard__shade').style.opacity = Math.min(Math.abs(off), 1) * 0.9;

  const layout = (animate) => {
    cards.forEach((c, i) => {
      const off = i - cur;
      c.classList.toggle('is-side', off !== 0);
      // o card lateral continua clicável (leva a ele); só o conteúdo de dentro fica inativo
      c.querySelector('.vcard__scroll').inert = off !== 0;
      c.querySelector('.vcard__scroll').setAttribute('aria-hidden', off !== 0);
      if (off !== 0) c.setAttribute('aria-label', `${off < 0 ? tr('Projeto anterior', 'Previous project') : tr('Próximo projeto', 'Next project')}: ${projects[i].name}`);
      else c.removeAttribute('aria-label');
      const s = slot(off);
      c.style.zIndex = String(10 - Math.min(Math.abs(off), 9));
      if (animate) gsap.to(c, { ...s, duration: 1.4 * dur, ease: 'expo.inOut', onUpdate: () => {} });
      else gsap.set(c, s);
      gsap.to(c.querySelector('.vcard__shade'), { opacity: Math.min(Math.abs(off), 1) * 0.9, duration: animate ? 1.2 * dur : 0 });
    });
    curEl.textContent = cur + 1;
  };

  const syncToggle = (card) => {
    const v = card.querySelector('.vc-cover video'), b = card.querySelector('.vc-cover__toggle');
    if (!v || !b) return;
    const playing = !v.paused || (!reduced && !v.dataset.paused);
    b.setAttribute('aria-pressed', String(!playing));
    b.querySelector('span').textContent = playing ? tr('Pausar', 'Pause') : tr('Reproduzir', 'Play');
    b.setAttribute('aria-label', playing ? tr('Pausar a apresentação', 'Pause the walkthrough') : tr('Reproduzir a apresentação', 'Play the walkthrough'));
    const fig = v.closest('.vc-cover'); const lab = playing ? tr('Pausar', 'Pause') : tr('Play', 'Play');
    fig.dataset.cursor = lab;
    const cl = document.querySelector('.cursor.has-label .cursor__label'); if (cl && fig.matches(':hover')) cl.textContent = lab;
  };
  const toggleCover = (card) => {
    const v = card.querySelector('.vc-cover video');
    if (!v) return;
    if (!v.src) v.src = v.dataset.src;
    if (v.paused) { delete v.dataset.paused; v.play().catch(() => {}); }
    else { v.dataset.paused = 1; v.pause(); }
    setTimeout(() => syncToggle(card), 30);
  };
  // Modo claro/escuro (A10)
  const setTheme = (sec, mode) => {
    sec.querySelector('.themes__screen').dataset.mode = mode;
    sec.querySelectorAll('[data-theme]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.theme === mode)));
    sec.querySelector('.theme-switch').dataset.mode = mode;
  };
  const setPair = (sec, btn) => {
    const fig = sec.querySelector('.themes__screen');
    const d = fig.querySelector('.themes__dark'), l = fig.querySelector('.themes__light');
    sec.querySelectorAll('[data-pair]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    gsap.to(fig, { opacity: 0, y: 12, duration: 0.25 * dur, ease: 'power2.in', onComplete: () => {
      d.src = btn.dataset.dark; l.src = btn.dataset.light;
      d.alt = btn.dataset.label + ', modo escuro'; l.alt = btn.dataset.label + ', modo claro';
      gsap.to(fig, { opacity: 1, y: 0, duration: 0.6 * dur, ease: 'expo.out' });
    } });
  };
  // Manual folheável
  const setDeck = (sec, k) => {
    const pages = [...sec.querySelectorAll('.deck__page')];
    const n = pages.length; k = (k + n) % n;
    sec.dataset.k = k;
    const labels = sec.querySelector('.deck').dataset.labels.split('|');
    pages.forEach((pg, j) => {
      const d = j - k;
      pg.style.zIndex = String(100 - Math.abs(d));
      pg.style.transform = d < 0 ? 'translate3d(-14%, 4%, 0) rotate(-7deg) scale(.94)'
        : `translate3d(${d * 5}%, ${-d * 4}%, 0) scale(${1 - d * 0.05})`;
      pg.style.opacity = d < 0 ? '0' : d > 3 ? '0' : '1';
      pg.style.pointerEvents = d === 0 ? 'auto' : 'none';
      pg.setAttribute('aria-hidden', String(d !== 0));
    });
    sec.querySelector('.deck__count b').textContent = k + 1;
    sec.querySelector('.deck__count em').textContent = labels[k];
  };
  root.querySelectorAll('[data-deck].vs-deck').forEach((sec) => setDeck(sec, 0));

  // Rolagem interna suave + efeitos do card ativo
  const setupInner = () => {
    teardownInner();
    const card = cards[cur];
    const wrapper = card.querySelector('.vcard__scroll');
    const content = card.querySelector('.vcard__content');
    wrapper.scrollTop = 0;
    // com movimento reduzido, rolagem nativa pura (sem suavização)
    inner = reduced ? null : new Lenis({ wrapper, content, duration: 1.3, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true, syncTouch: false });
    // começa a baixar todas as imagens do case aberto (e as primeiras dos vizinhos), para não surgirem durante a rolagem
    card.querySelectorAll('img[loading="lazy"]').forEach((im) => { im.loading = 'eager'; });
    [cur - 1, cur + 1].forEach((k) => cards[k]?.querySelectorAll('.vc-cover img, .vc-block img').forEach((im) => { im.loading = 'eager'; }));
    const cover = card.querySelector('.vc-cover img, .vc-cover video');
    // vídeo da capa: toca só no card aberto
    const cv = card.querySelector('.vc-cover video');
    if (cv) {
      if (!cv.src) { cv.src = cv.dataset.src; }
      if (!reduced && !cv.dataset.paused) cv.play().catch(() => {});
      syncToggle(card);
    }
    // sequências de telas: trocam sozinhas enquanto estão visíveis
    const loops = [...card.querySelectorAll('[data-loop]')];
    if (loops.length && !reduced) {
      loops.forEach((lp) => lp.querySelectorAll('img').forEach((im) => { im.loading = 'eager'; }));
      loopTimer = setInterval(() => {
        const wr = wrapper.getBoundingClientRect();
        loops.forEach((lp) => {
          if (lp.matches(':hover')) return;
          const r = lp.getBoundingClientRect();
          if (r.bottom > wr.top && r.top < wr.bottom) stepLoop(lp);
        });
      }, 2600);
    }
    // vídeos dentro do case tocam quando aparecem
    const vids = [...card.querySelectorAll('.vs-video__media video')];
    if (vids.length) {
      videoIO = new IntersectionObserver((es) => es.forEach((e) => {
        const v = e.target;
        if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!reduced) v.play().catch(() => {}); }
        else v.pause();
      }), { root: wrapper, threshold: 0.35 });
      vids.forEach((v) => { if (reduced) v.controls = true; videoIO.observe(v); });
    }
    const strip = card.querySelector('.vc-strip');
    const gallery = card.querySelector('.vc-gallery');
    const reveals = [...card.querySelectorAll('[data-reveal]')];
    const pans = [...card.querySelectorAll('[data-pan]')];
    // tour: troca a tela e a fala em destaque a cada 2,6 s
    const stack = card.querySelector('.tour-stack');
    if (stack && !reduced) {
      const ims = [...stack.children], qs = [...card.querySelectorAll('.tour-quotes li')];
      let k = 0;
      qs[0]?.classList.add('is-on');
      tourTimer = setInterval(() => {
        ims[k % ims.length].classList.remove('is-on'); qs[k % qs.length]?.classList.remove('is-on');
        k++;
        ims[k % ims.length].classList.add('is-on'); qs[k % qs.length]?.classList.add('is-on');
      }, 2600);
    }
    if (reduced) reveals.forEach((r) => { r.dataset.done = 1; gsap.set(r, { opacity: 1, y: 0 }); });
    else reveals.forEach((r) => { if (!r.dataset.done) gsap.set(r, { opacity: 0, y: 60 }); });

    innerTick = (t) => {
      inner?.raf(t * 1000);
      const st = wrapper.scrollTop, vh = wrapper.clientHeight;
      if (cover) cover.style.transform = `scale(${1 + Math.min(st / vh, 1) * 0.12})`;
      if (strip && gallery) {
        const gr = gallery.offsetTop - st;
        const p = gsap.utils.clamp(0, 1, 1 - (gr + gallery.offsetHeight) / (vh + gallery.offsetHeight));
        const max = Math.max(0, strip.scrollWidth - wrapper.clientWidth);
        strip.style.transform = `translate3d(${-p * max}px,0,0)`;
      }
      pans.forEach((f) => {
        const win = f.querySelector('[data-pan-win]'), im = win.querySelector('img');
        const r = f.getBoundingClientRect(), wr = wrapper.getBoundingClientRect();
        const prog = gsap.utils.clamp(0, 1, (wr.bottom - r.top) / (vh + r.height));
        const max = Math.max(0, im.offsetHeight - win.clientHeight);
        im.style.transform = `translate3d(0,${-prog * max}px,0)`;
      });
      reveals.forEach((r) => {
        if (r.dataset.done) return;
        if (r.getBoundingClientRect().top - wrapper.getBoundingClientRect().top < vh * 0.85) {
          r.dataset.done = 1;
          gsap.to(r, { opacity: 1, y: 0, duration: 1.4 * dur, ease: 'expo.out' });
          const media = r.querySelector('[data-reveal-media]');
          if (media) gsap.fromTo(media, { clipPath: 'inset(18% 10% 18% 10% round 20px)' }, { clipPath: 'inset(0% 0% 0% 0% round 20px)', duration: 1.6 * dur, ease: 'expo.out', onComplete: () => { media.style.clipPath = ''; } });
        }
      });
    };
    gsap.ticker.add(innerTick);
  };
  let tourTimer = null, videoIO = null, loopTimer = null;
  const stepLoop = (lp, dir = 1) => {
    const imgs = lp.querySelectorAll('.loop__stage img'), n = imgs.length;
    const k = +lp.dataset.k, nk = (k + dir + n) % n;
    imgs.forEach((im, j) => { im.classList.toggle('is-on', j === nk); im.classList.toggle('is-prev', j === k); });
    lp.querySelectorAll('.loop__label b').forEach((b, j) => b.classList.toggle('is-on', j === nk));
    lp.querySelectorAll('.loop__dots i').forEach((b, j) => b.classList.toggle('is-on', j === nk));
    lp.dataset.k = nk;
  };
  const teardownInner = () => {
    clearInterval(tourTimer); clearInterval(loopTimer);
    videoIO?.disconnect(); videoIO = null;
    root.querySelectorAll('video').forEach((v) => v.pause());
    if (innerTick) gsap.ticker.remove(innerTick);
    inner?.destroy(); inner = null; innerTick = null;
  };

  const revealTitle = (card) => {
    gsap.fromTo(card.querySelector('.vc-title .line > span'), { yPercent: 105 }, { yPercent: 0, duration: 1.5 * dur, ease: 'expo.out', delay: 0.35 * dur });
    gsap.fromTo(card.querySelectorAll('.vc-sum, .vc-side > *'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.2 * dur, stagger: 0.06, ease: 'expo.out', delay: 0.5 * dur });
    gsap.fromTo(card.querySelector('.vc-cover img, .vc-cover video'), { scale: 1.25 }, { scale: 1, duration: 2 * dur, ease: 'expo.out', delay: 0.2 * dur });
  };

  // Em alguns ambientes (como prévias embutidas) o histórico é bloqueado: o viewer segue funcionando sem ele
  const setHash = (mode) => {
    const h = `#/projeto/${projects[cur].slug}`;
    try {
      if (location.hash === h) return;
      if (mode === 'push') { history.pushState({ viewer: true }, '', h); pushed = true; }
      else history.replaceState(history.state, '', h);
    } catch (_) { pushed = false; }
  };

  function open(i, fromRect) {
    if (isOpen) return go(i);
    isOpen = true; cur = i;
    root.hidden = false;
    document.body.classList.add('viewer-open');
    lenis.stop();
    document.documentElement.style.overflow = 'hidden';
    layout(false);
    setHash('push');
    const card = cards[cur];
    gsap.set(card.querySelector('.vc-title .line > span'), { yPercent: 105 });

    const tl = gsap.timeline({ onComplete: () => { setupInner(); card.querySelector('.vcard__scroll').focus?.(); } });
    tl.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.8 * dur, ease: 'power2.out' }, 0);
    if (fromRect && !reduced) {
      const r = card.getBoundingClientRect();
      const sx = fromRect.width / r.width, sy = fromRect.height / r.height;
      const dx = fromRect.left + fromRect.width / 2 - (r.left + r.width / 2);
      const dy = fromRect.top + fromRect.height / 2 - (r.top + r.height / 2);
      tl.fromTo(card, { x: dx, y: dy, scaleX: sx, scaleY: sy, borderRadius: '320px', rotationY: 0 },
        { x: 0, y: 0, scaleX: 1, scaleY: 1, borderRadius: '28px', duration: 1.5, ease: 'expo.inOut' }, 0);
    } else {
      tl.fromTo(card, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2 * dur, ease: 'expo.out' }, 0);
    }
    cards.forEach((c, k) => {
      if (k === cur) return;
      const s = slot(k - cur);
      tl.fromTo(c, { ...s, x: s.x + Math.sign(k - cur) * innerWidth * 0.6, autoAlpha: 0 }, { ...s, duration: 1.6 * dur, ease: 'expo.out' }, 0.6 * dur);
    });
    tl.fromTo(ui, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.9 * dur);
    tl.add(() => revealTitle(card), 0.7 * dur);
  }

  let busyTimer;
  const lock = (ms) => { busy = true; clearTimeout(busyTimer); busyTimer = setTimeout(() => { busy = false; }, ms); };
  function go(i) {
    if (busy || i === cur || i < 0 || i >= projects.length) return;
    lock(2500);
    teardownInner();
    cards[cur].querySelector('.vcard__scroll').scrollTo({ top: 0 });
    cur = i;
    layout(true);
    setHash('replace');
    revealTitle(cards[cur]);
    gsap.delayedCall(1.2 * dur, () => { busy = false; clearTimeout(busyTimer); setupInner(); });
  }

  function close(fromPop) {
    if (!isOpen || busy) return;
    lock(3000);
    teardownInner();
    const tl = gsap.timeline({
      onComplete: () => {
        root.hidden = true; isOpen = false; busy = false; clearTimeout(busyTimer);
        document.body.classList.remove('viewer-open');
        document.documentElement.style.overflow = '';
        lenis.start();
        cards.forEach((c) => gsap.set(c, { clearProps: 'transform,opacity,visibility,borderRadius' }));
      },
    });
    tl.to(ui, { opacity: 0, duration: 0.3 }, 0)
      .to(cards[cur], { y: innerHeight * 0.9, rotationX: -12, scale: 0.92, duration: 1 * dur, ease: 'expo.in' }, 0)
      .to(cards.filter((_, k) => k !== cur), { autoAlpha: 0, duration: 0.6 * dur }, 0)
      .to(backdrop, { opacity: 0, duration: 0.7 * dur }, 0.4 * dur);
    if (!fromPop) {
      try {
        if (pushed) { pushed = false; history.back(); }
        else history.replaceState(null, '', '#projetos');
      } catch (_) {}
    }
  }

  // Clique durante a inércia da rolagem (trackpad): ao pressionar, a rolagem para na hora, e o clique vale
  // para o que estava embaixo do cursor no momento em que a pessoa apertou
  const ACT = 'button, a, [data-act], [data-goto], [data-theme], [data-pair], [data-deck], [data-loop], .vc-cover, .vcard.is-side';
  let press = null, holdUntil = 0, lastWheel = 0;
  root.addEventListener('wheel', (e) => {
    if (performance.now() < holdUntil) { e.preventDefault(); e.stopPropagation(); return; }
    lastWheel = performance.now();
  }, { capture: true, passive: false });
  root.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    press = { el: e.target.closest(ACT), x: e.clientX, y: e.clientY, t: performance.now() };
    if (e.pointerType !== 'touch' && inner && (inner.isScrolling || performance.now() - lastWheel < 250)) {
      holdUntil = performance.now() + 500;
      inner.scrollTo(inner.animatedScroll, { immediate: true, force: true });
    }
  }, true);

  // Interações. A ação roda no pointerup (soltar o botão do mouse/dedo) e o click serve de reserva:
  // assim os botões funcionam mesmo onde o click é engolido (prévias embutidas, trackpad com inércia),
  // e cada gesto dispara a ação uma vez só.
  let lastAct = 0;
  track.addEventListener('pointerup', (e) => {
    if (!press || !press.el || e.button !== 0) return;
    if (performance.now() - press.t > 900 || Math.hypot(e.clientX - press.x, e.clientY - press.y) > 12) return;
    lastAct = performance.now();
    handleTap(press.el);
  });
  track.addEventListener('click', (e) => {
    if (performance.now() - lastAct < 700) { press = null; return; }
    let t = e.target;
    if (press && press.el && !press.el.contains(t) && performance.now() - press.t < 1500 && Math.hypot(e.clientX - press.x, e.clientY - press.y) < 14) t = press.el;
    lastAct = performance.now();
    handleTap(t);
  });
  // teclado (Enter/Espaço) chega como click sem pointerdown: segue pelo click acima
  function handleTap(t) {
    press = null;
    const card = t.closest('.vcard');
    if (!card) return;
    const i = cards.indexOf(card);
    // só o card da lateral leva a outro projeto; o card do centro é sempre o atual
    if (card.classList.contains('is-side')) { go(i); return; }
    if (i !== cur) cur = i;
    const lp = t.closest('[data-loop]');
    if (lp) { stepLoop(lp); return; }
    const goto = t.closest('[data-goto]')?.dataset.goto;
    if (goto) { go(projects.findIndex((p) => p.slug === goto)); return; }
    const th = t.closest('[data-theme]');
    if (th) { setTheme(th.closest('[data-themes]'), th.dataset.theme); return; }
    const pr = t.closest('[data-pair]');
    if (pr) { setPair(pr.closest('[data-themes]'), pr); return; }
    const dk = t.closest('[data-deck]:not(section)');
    if (dk) { const sec = dk.closest('section[data-deck]'); setDeck(sec, +sec.dataset.k + (dk.dataset.deck === 'prev' ? -1 : 1)); return; }
    const act = t.closest('[data-act]')?.dataset.act;
    if (act === 'video' || (t.closest('.vc-cover') && card.querySelector('.vc-cover video'))) { toggleCover(card); return; }
    if (act === 'next') go((cur + 1) % projects.length === 0 ? 0 : cur + 1);
    if (act === 'prev') go(cur - 1 < 0 ? projects.length - 1 : cur - 1);
    if (act === 'close') close();
  }
  // Fechar: mesma estratégia (pointerup com click de reserva)
  const closeBtn = root.querySelector('.viewer__close');
  let closeDown = null, closeAt = 0;
  closeBtn.addEventListener('pointerdown', (e) => { closeDown = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  closeBtn.addEventListener('pointerup', (e) => {
    if (!closeDown || performance.now() - closeDown.t > 900 || Math.hypot(e.clientX - closeDown.x, e.clientY - closeDown.y) > 12) return;
    closeDown = null; closeAt = performance.now(); close();
  });
  closeBtn.addEventListener('click', () => { if (performance.now() - closeAt > 700) { closeAt = performance.now(); close(); } });
  backdrop.addEventListener('click', () => close());
  window.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') go(Math.min(cur + 1, projects.length - 1));
    if (e.key === 'ArrowLeft') go(Math.max(cur - 1, 0));
  });
  // Arrastar/deslizar para os lados
  let sx = 0, sy = 0, down = false;
  track.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' || e.target.closest('a,button')) return; down = true; sx = e.clientX; sy = e.clientY; });
  window.addEventListener('pointerup', (e) => {
    if (!down || !isOpen) return; down = false;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 90 && Math.abs(dx) > Math.abs(dy) * 1.6) go(dx < 0 ? Math.min(cur + 1, projects.length - 1) : Math.max(cur - 1, 0));
  });
  // Toque: deslizar para os lados troca de projeto (pointerup não chega quando o navegador assume a rolagem)
  let tx = 0, ty = 0, tt = 0;
  track.addEventListener('touchstart', (e) => { const t = e.touches[0]; tx = t.clientX; ty = t.clientY; tt = performance.now(); }, { passive: true });
  track.addEventListener('touchend', (e) => {
    if (!isOpen) return;
    const t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6 && performance.now() - tt < 900) {
      down = false;
      go(dx < 0 ? Math.min(cur + 1, projects.length - 1) : Math.max(cur - 1, 0));
    }
  }, { passive: true });
  // Trackpad: gesto horizontal troca de projeto
  let wheelLock = 0;
  track.addEventListener('wheel', (e) => {
    if (!isOpen) return;
    if (Math.abs(e.deltaX) > 40 && Math.abs(e.deltaX) > Math.abs(e.deltaY) * 2 && performance.now() > wheelLock) {
      wheelLock = performance.now() + 1500;
      go(e.deltaX > 0 ? Math.min(cur + 1, projects.length - 1) : Math.max(cur - 1, 0));
    }
  }, { passive: true });

  window.addEventListener('resize', () => isOpen && layout(false));

  const syncFromHash = () => {
    const m = location.hash.match(/^#\/projeto\/(.+)$/);
    const idx = m ? projects.findIndex((p) => p.slug === m[1]) : -1;
    if (idx >= 0) { isOpen ? go(idx) : (open(idx), (pushed = false)); }
    else if (isOpen) close(true);
  };
  window.addEventListener('popstate', syncFromHash);

  return { open, go, close, syncFromHash };
}
