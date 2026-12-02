// Cursor com rótulo contextual (ex.: "Arraste", "Abrir")
export function initCursor({ gsap }) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const c = document.querySelector('.cursor');
  const dot = c.querySelector('.cursor__dot');
  const ring = c.querySelector('.cursor__ring');
  const label = c.querySelector('.cursor__label');
  const dx = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' });
  const dy = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.55, ease: 'power3' });
  const ry = gsap.quickTo(ring, 'y', { duration: 0.55, ease: 'power3' });

  window.addEventListener('pointermove', (e) => {
    c.style.opacity = 1;
    dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
  }, { passive: true });

  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('[data-cursor], a, button');
    if (!t) { c.classList.remove('has-label', 'is-hover'); return; }
    const txt = t.closest('[data-cursor]')?.dataset.cursor;
    const interactive = e.target.closest('a, button');
    if (interactive && !interactive.hasAttribute('data-cursor')) {
      c.classList.remove('has-label'); c.classList.add('is-hover');
    } else if (txt) {
      label.textContent = txt; c.classList.add('has-label'); c.classList.remove('is-hover');
    }
  });
  document.addEventListener('pointerleave', () => c.style.opacity = 0);
  document.addEventListener('pointerenter', () => c.style.opacity = 1);
}
