// Cor automática da moldura: cada peça olha o que está atrás dela e escolhe tinta clara ou escura.
const SKIP = '.frame, .frame-edges, .sound, .lang, .cursor, .toast, .preloader, .skip';

const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const parse = (str) => {
  const m = str && str.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const p = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);
  return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
};
// abaixo disso o fundo é escuro o bastante para pedir texto claro
const LIMIT = 0.2;

export function toneAt(x, y) {
  const stack = document.elementsFromPoint(x, y);
  for (const el of stack) {
    if (el.closest(SKIP)) continue;
    const hint = el.dataset?.tone;
    if (hint) return hint;
    if (el.tagName === 'CANVAS' && 'sample' in el.dataset) {
      try {
        const ctx = el.getContext('2d');
        const r = el.getBoundingClientRect();
        const px = ctx.getImageData(Math.floor((x - r.left) * el.width / r.width), Math.floor((y - r.top) * el.height / r.height), 1, 1).data;
        if (px[3] > 128) return lum(px[0], px[1], px[2]) < LIMIT ? 'dark' : 'light';
      } catch (_) { /* segue para o próximo */ }
    }
    const c = parse(getComputedStyle(el).backgroundColor);
    if (c && c.a >= 0.5) return lum(c.r, c.g, c.b) < LIMIT ? 'dark' : 'light';
  }
  return 'light';
}

export function initTone({ gsap, lenis }) {
  const items = [...document.querySelectorAll('.frame__logo, .frame__nav a, .frame__meta, .frame__menu, .sound, .lang, .edge')];
  const edges = document.querySelector('.frame-edges');
  const top = document.querySelector('.edge--top');
  const right = document.querySelector('.edge--right');

  const sampleOf = (el) => {
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) return null;
    return [r.left + r.width / 2, r.top + r.height / 2];
  };
  let queued = false;
  const run = () => {
    queued = false;
    items.forEach((el) => {
      const p = sampleOf(el);
      if (!p) return;
      const t = toneAt(p[0], p[1]);
      if (el.dataset.on !== t) el.dataset.on = t;
    });
    // o traço da moldura acompanha o rótulo de cima
    if (top) edges.dataset.on = top.dataset.on || 'light';
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };

  // aberturas no traço do tamanho exato dos rótulos
  const gaps = () => {
    const tw = top ? top.getBoundingClientRect().width : 0, rh = right ? right.getBoundingClientRect().height : 0;
    edges.style.setProperty('--gap-top', tw ? `${Math.ceil(tw) + 8}px` : '0px');
    edges.style.setProperty('--gap-right', rh ? `${Math.ceil(rh) + 8}px` : '0px');
  };
  if (right) new ResizeObserver(gaps).observe(right);
  window.addEventListener('resize', () => { gaps(); queue(); });
  gaps();

  lenis.on('scroll', queue);
  // animações que mudam o fundo sem rolar (viewer, mapa, preloader)
  setInterval(queue, 280);
  queue();
  return { refresh: queue };
}
