export function initHero({ gsap, reduced }) {
  const text = document.querySelector('.hero__outline text');
  gsap.set(text, { strokeDasharray: 3400, strokeDashoffset: 3400 });
  gsap.set('.hero__name .line > span', { yPercent: 110 });
  gsap.set(['.hero__lede', '.hero__actions', '.hero__scroll'], { opacity: 0, y: 24 });
  gsap.set('.hero__photo', { clipPath: 'circle(0% at 50% 50%)' });
  gsap.set('.hero__photo img', { scale: 1.35 });
  gsap.set('.hero__orbit', { opacity: 0, rotate: -40, scale: 0.9 });
  gsap.set('.hero__tag', { opacity: 0, scale: 0.6, transformOrigin: '0% 100%' });

  if (reduced) return;

  // Órbita girando devagar
  gsap.to('.hero__orbit', { rotate: '+=360', duration: 40, ease: 'none', repeat: -1, delay: 2 });

  // Blobs: deriva lenta + paralaxe do mouse
  const blobs = gsap.utils.toArray('.hero__blobs span');
  blobs.forEach((b, i) => {
    gsap.to(b, { xPercent: gsap.utils.random(-18, 18), yPercent: gsap.utils.random(-14, 14), duration: 9 + i * 3, ease: 'sine.inOut', repeat: -1, yoyo: true });
  });
  const portrait = document.querySelector('.hero__portrait');
  const px = gsap.quickTo(portrait, 'x', { duration: 1.4, ease: 'power3' });
  const py = gsap.quickTo(portrait, 'y', { duration: 1.4, ease: 'power3' });
  const ix = gsap.quickTo('.hero__photo img', 'x', { duration: 1.8, ease: 'power3' });
  const iy = gsap.quickTo('.hero__photo img', 'y', { duration: 1.8, ease: 'power3' });
  document.querySelector('.hero').addEventListener('pointermove', (e) => {
    const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
    px(nx * 26); py(ny * 22); ix(nx * -14); iy(ny * -12);
  });

  // Saída com paralaxe ao rolar
  const tl = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.2 } });
  tl.to('.hero__outline', { xPercent: -14, opacity: 0.25, ease: 'none' }, 0)
    .to('.hero__name', { xPercent: -4, ease: 'none' }, 0)
    .to('.hero__portrait', { yPercent: -28, rotate: 6, ease: 'none' }, 0)
    .to('.hero__intro', { yPercent: -40, opacity: 0, ease: 'none' }, 0);
}

export function heroIntro({ gsap, reduced }) {
  const d = reduced ? 0.01 : 1;
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.to('.hero__outline text', { strokeDashoffset: 0, duration: 3.2 * d, ease: 'power2.inOut' }, 0)
    .to('.hero__name .line > span', { yPercent: 0, duration: 1.6 * d, stagger: 0.12 }, 0.35)
    .to('.hero__photo', { clipPath: 'circle(50% at 50% 50%)', duration: 1.8 * d, ease: 'expo.inOut' }, 0.2)
    .to('.hero__photo img', { scale: 1.08, duration: 2.4 * d }, 0.3)
    .to('.hero__orbit', { opacity: 1, rotate: 0, scale: 1, duration: 2 * d }, 0.6)
    .to('.hero__tag', { opacity: 1, scale: 1, duration: 1.1 * d, ease: 'back.out(2)' }, 1.3)
    .to(['.hero__lede', '.hero__actions', '.hero__scroll'], { opacity: 1, y: 0, duration: 1.3 * d, stagger: 0.12 }, 0.9);
  return tl;
}
