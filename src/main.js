import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initCursor } from './modules/cursor.js';
import { initFrame, trackSections } from './modules/frame.js';
import { initHero, heroIntro } from './modules/hero.js';
import { initMap } from './modules/map.js';
import { initToolbox } from './modules/toolbox.js';
import { initContact } from './modules/contact.js';
import { initViewer } from './modules/viewer.js';
import { runPreloader } from './modules/preloader.js';
import { initSound } from './modules/sound.js';
import { initFeatured } from './modules/featured.js';
import { initTone } from './modules/tone.js';
import { initImgFade } from './modules/imgfade.js';
import { applyStatic, initLang } from './i18n.js';

// Garante uma única inicialização, mesmo se o ambiente carregar o script duas vezes
if (window.__portfolioStarted) throw new Error('portfólio já iniciado');
window.__portfolioStarted = true;

gsap.registerPlugin(ScrollTrigger);

export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Rolagem suave, um pouco lenta de propósito
const lenis = new Lenis({
  duration: 1.35,
  easing: (t) => 1 - Math.pow(1 - t, 4),
  smoothWheel: !reduced,
  wheelMultiplier: 0.9,
  touchMultiplier: 1.4,
  // dentro do projeto aberto quem rola é o próprio card (inclusive no toque do celular)
  prevent: (node) => node.classList?.contains('viewer'),
});
window.__lenis = lenis;
// Clique durante a inércia da rolagem (trackpad): ao pressionar, a página para na hora,
// para o botão não "fugir" de baixo do cursor entre apertar e soltar
{
  let holdUntil = 0, lastWheel = 0;
  window.addEventListener('wheel', (e) => {
    if (performance.now() < holdUntil && !document.body.classList.contains('viewer-open')) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    lastWheel = performance.now();
  }, { capture: true, passive: false });
  window.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' || e.button !== 0 || document.body.classList.contains('viewer-open')) return;
    if (lenis.isScrolling || performance.now() - lastWheel < 250) {
      holdUntil = performance.now() + 500;
      lenis.scrollTo(lenis.animatedScroll, { immediate: true, force: true });
    }
  }, true);
}
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();

// Âncoras internas usam a rolagem suave
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  if (id.length < 2 || id.startsWith('#/')) return;
  let el = document.querySelector(id);
  if (!el) return;
  // seção travada: vai para o começo do trecho travado
  if (el.parentElement.classList.contains('pin-spacer')) el = el.parentElement;
  e.preventDefault();
  document.querySelector('.frame')?.classList.remove('is-open');
  document.querySelector('.frame__menu')?.setAttribute('aria-expanded', 'false');
  lenis.start();
  // se imagens carregarem no caminho e empurrarem a seção, corrige o destino no fim
  const fix = (n) => {
    if (Math.abs(el.getBoundingClientRect().top) > 4 && n > 0) {
      lenis.scrollTo(el, { immediate: true });
      setTimeout(() => fix(n - 1), 350);
    }
  };
  lenis.scrollTo(el, {
    immediate: reduced, duration: 1.8, easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    onComplete: () => setTimeout(() => fix(3), 120),
  });
  if (reduced) setTimeout(() => fix(3), 200);
});

applyStatic();
initLang();
initImgFade();
const ctx = { gsap, ScrollTrigger, lenis, reduced };

initCursor(ctx);
initFrame(ctx);
initHero(ctx);
const viewer = initViewer(ctx);
ctx.viewer = viewer;
initFeatured(ctx);
initMap(ctx);
initToolbox(ctx);
initContact(ctx);
initSound(ctx);
initTone(ctx);
trackSections(ctx);

runPreloader(ctx).then(() => {
  document.body.classList.remove('is-loading');
  lenis.start();
  heroIntro(ctx);
  // gatilhos criados fora de ordem (o mapa travado vem depois da moldura): ordena antes de recalcular
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  viewer.syncFromHash();
  import('./modules/journey.js').then((mod) => { mod.initJourney(ctx); ScrollTrigger.sort(); ScrollTrigger.refresh(); });
});

window.addEventListener('load', () => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });

// imagens que carregam depois mudam a altura da página: recalcula os gatilhos para a navegação acertar a seção
let lastH = 0, rt;
new ResizeObserver(() => {
  const h = document.querySelector('.main').offsetHeight;
  if (Math.abs(h - lastH) < 2) return;
  lastH = h;
  clearTimeout(rt);
  rt = setTimeout(() => ScrollTrigger.refresh(), 250);
}).observe(document.querySelector('.main'));
