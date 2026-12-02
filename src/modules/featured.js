import { projects } from '../data.js';

// Projeto em destaque: faixa horizontal presa na tela enquanto se rola
export function initFeatured({ gsap, ScrollTrigger, viewer, reduced }) {
  const sec = document.querySelector('.feat');
  if (!sec) return;
  const track = sec.querySelector('.feat__track');
  const bar = sec.querySelector('.feat__progress i');

  // campo de estrelas
  const stars = sec.querySelector('.feat__stars');
  let sh = [];
  for (let i = 0; i < 160; i++) sh.push(`${(Math.random() * 100).toFixed(2)}vw ${(Math.random() * 100).toFixed(2)}vh 0 ${Math.random() < 0.15 ? 1 : 0}px rgba(255,255,255,${(Math.random() * 0.6 + 0.15).toFixed(2)})`);
  stars.style.boxShadow = sh.join(',');

  sec.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => {
    const i = projects.findIndex((p) => p.slug === b.dataset.open);
    viewer.open(i, b.getBoundingClientRect());
  }));

  gsap.set('.feat__title .line > span', { yPercent: 110 });
  gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 60%' } })
    .to('.feat__title .line > span', { yPercent: 0, duration: reduced ? 0.01 : 1.6, ease: 'expo.out' })
    .from('.fp--intro .fp__text > *:not(h2)', { opacity: 0, y: 24, stagger: 0.08, duration: 1.1, ease: 'expo.out' }, 0.2)
    .from('.fp--intro .fp__media', { opacity: 0, x: 80, rotate: 3, duration: 1.6, ease: 'expo.out' }, 0.1);

  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
    const dist = () => track.scrollWidth - window.innerWidth;
    const tween = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: sec, start: 'top top', end: () => '+=' + dist() * 1.15, pin: '.feat__pin', scrub: 1.2,
        invalidateOnRefresh: true,
        onUpdate: (s) => { bar.style.transform = `scaleX(${s.progress})`; },
      },
    });
    // paralaxe interna de cada painel
    sec.querySelectorAll('.fp:not(.fp--intro)').forEach((panel) => {
      const media = panel.querySelector('.fp__media, .fp__phones');
      gsap.fromTo(media, { x: 70, rotate: 1.5 }, { x: -30, rotate: -0.5, ease: 'none', scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
      gsap.from(panel.querySelectorAll('.fp__text > *'), { opacity: 0, y: 30, stagger: 0.08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left 70%' } });
    });
    return () => {};
  });
}
