import { tr } from '../i18n.js';
// Ondas em gradiente (herança da seção de contatos do portfólio antigo)
export function initContact({ gsap, ScrollTrigger, reduced }) {
  const section = document.querySelector('.contact');
  const cv = section.querySelector('.contact__waves');
  const ctx = cv.getContext('2d');
  let W, H, dpr;
  const resize = () => {
    dpr = Math.min(devicePixelRatio, 1.5);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize(); window.addEventListener('resize', resize);

  const bands = [
    { c0: '#173e66', c1: '#2a5f8f', y: 0.30, a: 0.10, f: 1.1, s: 0.10 },
    { c0: '#2b6aa0', c1: '#6aa9d6', y: 0.42, a: 0.09, f: 1.4, s: -0.08 },
    { c0: '#5e8fc4', c1: '#b89ad0', y: 0.55, a: 0.08, f: 1.0, s: 0.12 },
    { c0: '#9c8cc8', c1: '#e7a2bf', y: 0.66, a: 0.07, f: 1.7, s: -0.1 },
    { c0: '#c98bb3', c1: '#f3c3d3', y: 0.77, a: 0.06, f: 1.2, s: 0.09 },
    { c0: '#e590b0', c1: '#fbdde6', y: 0.88, a: 0.05, f: 1.9, s: -0.07 },
  ];
  const m = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  section.addEventListener('pointermove', (e) => {
    const r = section.getBoundingClientRect();
    m.tx = (e.clientX - r.left) / r.width; m.ty = (e.clientY - r.top) / r.height;
  });

  let visible = false, t = 0;
  ScrollTrigger.create({ trigger: section, start: 'top bottom', end: 'bottom top', onToggle: (s) => (visible = s.isActive) });

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    bands.forEach((b, i) => {
      const g = ctx.createLinearGradient(0, H * (b.y - 0.2), W, H);
      g.addColorStop(0, b.c0); g.addColorStop(1, b.c1);
      ctx.fillStyle = g;
      ctx.globalAlpha = 0.92;
      ctx.beginPath();
      ctx.moveTo(0, H);
      const steps = 60;
      for (let k = 0; k <= steps; k++) {
        const x = (k / steps) * W;
        const u = k / steps;
        const lift = Math.exp(-((u - m.x) ** 2) / 0.04) * (0.5 - m.y) * 0.08;
        const yy = H * (b.y - lift
          + Math.sin(u * Math.PI * b.f + t * b.s * 6 + i) * b.a
          + Math.sin(u * Math.PI * b.f * 2.3 - t * b.s * 4) * b.a * 0.35)
          + (1 - u) * H * 0.12 * (i / bands.length);
        ctx.lineTo(x, yy);
      }
      ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    });
    ctx.globalAlpha = 1;
  };
  gsap.ticker.add((time, dt) => {
    if (!visible) return;
    if (!reduced) t += dt / 1000 * 0.25;
    m.x += (m.tx - m.x) * 0.04; m.y += (m.ty - m.y) * 0.04;
    draw();
  });
  draw();

  // Título
  gsap.set('.contact__title .line > span', { yPercent: 110 });
  gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 55%' } })
    .to('.contact__title .line > span', { yPercent: 0, duration: reduced ? 0.01 : 1.6, stagger: 0.12, ease: 'expo.out' })
    .from(['.contact__lede', '.contact__actions', '.contact__or'], { opacity: 0, y: 24, duration: 1.2, stagger: 0.1, ease: 'expo.out' }, 0.4);

  // Copiar e-mail
  const toast = document.querySelector('.toast');
  document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); toast.textContent = tr('E-mail copiado', 'E-mail copied'); }
    catch { toast.textContent = b.dataset.copy; }
    toast.classList.add('is-on');
    setTimeout(() => toast.classList.remove('is-on'), 2200);
  }));
}
