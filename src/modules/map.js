import { projects, upcoming, start, categories } from '../data.js';
import { tr } from '../i18n.js';

const WORLD = { w: 2400, h: 1600 };

// Curva suave (Catmull-Rom → Bézier) passando pelos pontos
function smoothPath(pts) {
  let d = `M${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${c1.x.toFixed(1)},${c1.y.toFixed(1)} ${c2.x.toFixed(1)},${c2.y.toFixed(1)} ${p2.x},${p2.y}`;
  }
  return d;
}

// Pontos intermediários com leve zigue-zague (trilha de montanha)
function wander(a, b, n, amp, seed) {
  const out = [];
  const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
  const nx = -dy / len, ny = dx / len;
  for (let i = 1; i < n; i++) {
    const t = i / n;
    const off = Math.sin(t * Math.PI * 2.3 + seed) * amp * Math.sin(t * Math.PI);
    out.push({ x: a.x + dx * t + nx * off, y: a.y + dy * t + ny * off });
  }
  return out;
}

export function initMap({ gsap, ScrollTrigger, viewer, reduced }) {
  const section = document.querySelector('.map');
  const vp = section.querySelector('.map__viewport');
  const world = section.querySelector('.map__world');
  const pinsEl = section.querySelector('.map__pins');
  const lens = section.querySelector('.map__lens');
  const peek = section.querySelector('.map__peek');
  const list = section.querySelector('.map__list');

  // Trilhas: um trecho por projeto, na cor da categoria
  const NS = 'http://www.w3.org/2000/svg';
  const svg = section.querySelector('.map__svg');
  const catOf = (p) => categories.find((c) => c.id === p.category) || categories[0];
  const route = [start.pin, ...projects.map((p) => p.pin)];
  const segs = [];
  for (let i = 0; i < route.length - 1; i++) {
    const d = smoothPath([route[i], ...wander(route[i], route[i + 1], 5, 46, i * 1.7), route[i + 1]]);
    const bg = document.createElementNS(NS, 'path'); bg.setAttribute('class', 'map__trail-bg'); bg.setAttribute('d', d);
    const fg = document.createElementNS(NS, 'path'); fg.setAttribute('class', 'map__trail'); fg.setAttribute('d', d);
    fg.style.stroke = catOf(projects[i]).color;
    svg.insertBefore(bg, svg.querySelector('.map__trail-future'));
    svg.appendChild(fg);
    segs.push({ bg, fg });
  }
  svg.querySelectorAll('.map__trail:not([style]), .map__trail-bg:not([d])').forEach((n) => { if (!n.getAttribute('d')) n.remove(); });
  const futStops = [projects.at(-1).pin, ...upcoming.map((u) => u.pin)];
  let fpts = [futStops[0]];
  for (let i = 0; i < futStops.length - 1; i++) fpts.push(...wander(futStops[i], futStops[i + 1], 4, 40, i + 3), futStops[i + 1]);
  section.querySelector('.map__trail-future').setAttribute('d', upcoming.length ? smoothPath(fpts) : '');

  // Nome de cada região, como num mapa
  categories.forEach((c) => {
    const t = document.createElementNS(NS, 'text');
    t.setAttribute('class', 'map__region');
    t.setAttribute('transform', `translate(${c.label.x} ${c.label.y}) rotate(${c.label.rotate || 0})`);
    t.textContent = c.name;
    svg.insertBefore(t, svg.firstChild);
  });

  // Legenda
  section.querySelector('.map__legend').innerHTML =
    categories.map((c) => `<li><i class="lg-trail" style="background:${c.color}"></i>${c.name}</li>`).join('') +
    `<li><i class="lg-pin"></i>${tr('Projeto', 'Project')}</li>`;



  // Pinos
  const mk = (html, cls, p) => {
    const el = document.createElement(cls.includes('pin--project') ? 'button' : 'div');
    el.className = `pin ${cls}`;
    el.innerHTML = html;
    el.style.left = p.x + 'px'; el.style.top = p.y + 'px';
    pinsEl.appendChild(el);
    return el;
  };
  mk(`<span class="pin__dot"></span><span class="pin__label">${start.name}</span>`, 'pin--start', start.pin);
  const projectPins = projects.map((p, i) => {
    const el = mk(`<span class="pin__dot">${p.featured ? '★' : i + 1}</span><span class="pin__label">${p.name}<small>${p.featured ? tr('Projeto em destaque', 'Featured project') : p.kind}</small></span>`, 'pin--project' + (p.featured ? ' pin--featured' : ''), p.pin);
    el.setAttribute('aria-label', `Abrir projeto ${p.name}`);
    el.dataset.cursor = 'Abrir';
    el.dataset.index = i;
    return el;
  });
  upcoming.forEach((u) => mk(`<span class="pin__dot"></span><span class="pin__label">${u.name}<small>em breve</small></span>`, 'pin--soon', u.pin));

  list.innerHTML = categories.map((c) => {
    const items = projects.map((p, i) => ({ p, i })).filter(({ p }) => p.category === c.id);
    if (!items.length) return '';
    return `<li class="map__group" style="--c:${c.color}">${c.name}</li>` +
      items.map(({ p, i }) => `<li><button data-index="${i}"${p.featured ? ' class="is-featured"' : ''}><b>${p.featured ? '★' : i + 1}</b><span>${p.name}<small>${p.kind}</small></span></button></li>`).join('');
  }).join('');

  // Câmera
  let W = 0, H = 0, base = 1, zoom = 1, x = 0, y = 0;
  const scale = () => base * zoom;
  const clamp = () => {
    const s = scale();
    x = Math.min(0, Math.max(W - WORLD.w * s, x));
    y = Math.min(0, Math.max(H - WORLD.h * s, y));
  };
  const apply = () => {
    const s = scale();
    world.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;
    pinsEl.style.setProperty('--inv', 1 / s);
    pinsEl.querySelectorAll('.pin').forEach((p) => (p.style.scale = 1 / s));
  };
  const centerOn = (wx, wy, z = zoom, dur = 0) => {
    const target = { z };
    const s = base * z;
    const tx = W / 2 - wx * s, ty = H / 2 - wy * s;
    if (!dur) { zoom = z; x = tx; y = ty; clamp(); apply(); return; }
    const st = { x, y, zoom };
    gsap.to(st, { x: tx, y: ty, zoom: z, duration: dur, ease: 'expo.inOut', onUpdate: () => { x = st.x; y = st.y; zoom = st.zoom; clamp(); apply(); } });
  };
  const resize = () => {
    W = vp.clientWidth; H = vp.clientHeight;
    base = Math.max(W / WORLD.w, H / WORLD.h) * (W < 700 ? 1.0 : 1.12);
    W < 700 ? centerOn(900, 880, zoom) : centerOn(1170, 900, zoom);
  };
  resize();
  window.addEventListener('resize', resize);

  // Arrastar com inércia
  let dragging = false, moved = 0, lx = 0, ly = 0, vx = 0, vy = 0, lt = 0, inertia, pendingCap = null;
  vp.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    dragging = true; moved = 0; lx = e.clientX; ly = e.clientY; lt = performance.now(); vx = vy = 0;
    inertia?.kill();
    // começando num pino: só captura o ponteiro quando virar arrasto, para o clique continuar abrindo o projeto
    if (e.target.closest('.pin')) pendingCap = e.pointerId;
    else { pendingCap = null; vp.setPointerCapture(e.pointerId); }
    section.classList.add('is-dragging');
  });
  vp.addEventListener('pointermove', (e) => {
    const r = vp.getBoundingClientRect();
    gsap.to(lens, { x: e.clientX - r.left, y: e.clientY - r.top, duration: 0.6, ease: 'power3' });
    if (!dragging) return;
    const now = performance.now(), dt = Math.max(1, now - lt);
    const dx = e.clientX - lx, dy = e.clientY - ly;
    moved += Math.abs(dx) + Math.abs(dy);
    if (pendingCap !== null && moved > 6) { try { vp.setPointerCapture(pendingCap); } catch (_) {} pendingCap = null; }
    x += dx; y += dy; vx = dx / dt; vy = dy / dt;
    lx = e.clientX; ly = e.clientY; lt = now;
    clamp(); apply();
  });
  const end = () => {
    if (!dragging) return;
    dragging = false; section.classList.remove('is-dragging');
    const st = { x, y };
    inertia = gsap.to(st, { x: x + vx * 320, y: y + vy * 320, duration: 1.4, ease: 'power3.out', onUpdate: () => { x = st.x; y = st.y; clamp(); apply(); } });
  };
  vp.addEventListener('pointerup', end);
  vp.addEventListener('pointercancel', end);

  // Zoom
  section.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.zoom;
    const cx = (W / 2 - x) / scale(), cy = (H / 2 - y) / scale();
    if (k === 'reset') return centerOn(1170, 900, 1, 1.2);
    const z = gsap.utils.clamp(1, 2.4, zoom * (k === 'in' ? 1.35 : 1 / 1.35));
    centerOn(cx, cy, z, 0.9);
  }));

  // Abrir projetos
  const open = (i, el) => {
    if (moved > 6) return;
    viewer.open(i, el?.getBoundingClientRect());
  };
  projectPins.forEach((el, i) => {
    el.addEventListener('click', () => open(i, el));
    el.addEventListener('pointerenter', () => {
      const p = projects[i];
      peek.querySelector('img').src = p.cover;
      peek.querySelector('strong').textContent = p.name;
      peek.querySelector('span').textContent = `${p.kind}, ${p.area.toLowerCase()}`;
      peek.classList.add('is-on');
    });
    el.addEventListener('pointermove', (e) => {
      const r = section.getBoundingClientRect();
      const px = e.clientX - r.left, py = e.clientY - r.top;
      const left = px + 300 > r.width ? px - 300 : px + 28;
      gsap.to(peek, { x: left, y: Math.min(py - 40, r.height - 260), duration: 0.5, ease: 'power3' });
    });
    el.addEventListener('pointerleave', () => peek.classList.remove('is-on'));
  });
  // lista recolhível (aberta por padrão no celular, onde os pinos ficam longe)
  const idx = section.querySelector('.map__index');
  const idxBtn = idx.querySelector(':scope > button');
  idx.querySelector('[data-count-projects]').textContent = projects.length;
  const setOpen = (o) => { idx.dataset.open = o; idxBtn.setAttribute('aria-expanded', o); };
  idxBtn.addEventListener('click', () => setOpen(idx.dataset.open !== 'true'));
  if (window.innerWidth <= 900) setOpen(true);
  list.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    moved = 0;
    const i = +b.dataset.index;
    viewer.open(i, projectPins[i].getBoundingClientRect());
  });

  // Entrada: trilha se desenha e os pontos aparecem
  const fut = section.querySelector('.map__trail-future');
  const segLen = segs.map((s) => s.fg.getTotalLength());
  const total = segLen.reduce((a, b) => a + b, 0);
  segs.forEach((s, k) => gsap.set([s.fg, s.bg], { strokeDasharray: segLen[k], strokeDashoffset: segLen[k] }));
  gsap.set(fut, { opacity: 0 });
  gsap.set(svg.querySelectorAll('.map__region'), { opacity: 0 });
  const allPins = pinsEl.querySelectorAll('.pin');
  gsap.set(allPins, { opacity: 0 });
  gsap.set('.map__hud > *', { opacity: 0, y: 16 });

  const DRAW = reduced ? 0.01 : 3.6;
  const intro = gsap.timeline({ paused: true });
  intro.add(() => centerOn(start.pin.x + 500, start.pin.y - 300, 1.5, 0))
    .to('.map__hud > *', { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: 'expo.out' }, 0)
    .to(allPins[0], { opacity: 1, duration: 0.5 }, 0.2)
    .to(svg.querySelectorAll('.map__region'), { opacity: 1, duration: 2, stagger: 0.4 }, 0.6)
    .add(() => (W < 700 ? centerOn(900, 880, 1, reduced ? 0 : 3.2) : centerOn(1170, 900, 1, reduced ? 0 : 3.2)), 0.4);
  let acc = 0.4;
  const segEnd = [];
  segs.forEach((s, k) => {
    const d = DRAW * (segLen[k] / total);
    intro.to([s.fg, s.bg], { strokeDashoffset: 0, duration: d, ease: 'none' }, acc);
    acc += d; segEnd.push(acc);
  });
  projectPins.forEach((el, i) => {
    const t = segEnd[i] - 0.15;
    intro.fromTo(el, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(2.2)' }, t);
  });
  intro.to(fut, { opacity: 1, duration: 1 }, acc)
    .to(pinsEl.querySelectorAll('.pin--soon'), { opacity: 1, duration: 0.8, stagger: 0.2 }, acc + 0.2);

  ScrollTrigger.create({ trigger: section, start: 'top 55%', once: true, onEnter: () => intro.play() });
  // trava o mapa na tela por um trecho, como as outras faixas
  ScrollTrigger.create({ trigger: section, start: 'top top', end: '+=55%', pin: true, pinSpacing: true, anticipatePin: 1 });
}
