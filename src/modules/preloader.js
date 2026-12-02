// Trilha tracejada que se desenha enquanto o site carrega
export function runPreloader({ gsap, reduced }) {
  const el = document.querySelector('.preloader');
  const path = el.querySelector('path');
  const countEl = el.querySelector('[data-count]');

  // máscara para "desenhar" um traço tracejado
  const svg = path.ownerSVGElement;
  const ns = 'http://www.w3.org/2000/svg';
  const mask = document.createElementNS(ns, 'mask');
  mask.id = 'pl-mask';
  const mp = path.cloneNode();
  mp.setAttribute('style', 'stroke:#fff;stroke-width:8;stroke-dasharray:none;fill:none');
  mask.appendChild(mp);
  svg.prepend(mask);
  path.setAttribute('mask', 'url(#pl-mask)');
  const len = mp.getTotalLength();
  mp.style.strokeDasharray = len;
  mp.style.strokeDashoffset = len;

  const ready = Promise.all([
    document.fonts?.ready ?? Promise.resolve(),
    new Promise((r) => {
      const img = document.querySelector('.hero__photo img');
      if (img.complete) r(); else { img.onload = r; img.onerror = r; }
    }),
  ]);

  const state = { p: 0 };
  // depois de trocar o idioma, a abertura é rápida
  let quick = false;
  try { quick = sessionStorage.getItem('lang-switch') === '1'; sessionStorage.removeItem('lang-switch'); } catch (_) {}
  const minTime = reduced || quick ? 0.2 : 1.7;

  return new Promise((resolve) => {
    const tl = gsap.timeline();
    tl.to(state, {
      p: 100, duration: minTime, ease: 'power2.inOut',
      onUpdate: () => {
        countEl.textContent = Math.round(state.p);
        mp.style.strokeDashoffset = len * (1 - state.p / 100);
      },
    });
    Promise.all([ready, new Promise((r) => tl.eventCallback('onComplete', r))]).then(() => {
      gsap.timeline({ onComplete: () => { el.remove(); } })
        .to('.preloader__row, .preloader__trail', { y: -30, opacity: 0, duration: 0.6, ease: 'power3.in', stagger: 0.06 })
        .add(resolve, '-=0.1')
        .to(el, { clipPath: 'inset(0 0 100% 0)', duration: reduced ? 0.01 : 1.1, ease: 'expo.inOut' }, '-=0.15');
    });
  });
}
