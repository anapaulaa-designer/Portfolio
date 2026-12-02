import Matter from 'matter-js';
import { skills, education, courses, experience } from '../data.js';

export function initToolbox({ gsap, ScrollTrigger, reduced }) {
  // Listas (acordeão)
  const fill = (key, arr) => {
    document.querySelector(`[data-list="${key}"]`).innerHTML = arr
      .map((it) => `<li><b>${it.title}</b>${it.place ? `<span>${it.place}</span>` : ''}<em>${it.time}</em></li>`).join('');
  };
  fill('education', education); fill('experience', experience); fill('courses', courses);
  document.querySelectorAll('[data-tl]').forEach((tl) => {
    const head = tl.querySelector('.tl__head'), body = tl.querySelector('.tl__body');
    if (head.getAttribute('aria-expanded') === 'true') body.style.height = 'auto';
    head.addEventListener('click', () => {
      const open = head.getAttribute('aria-expanded') !== 'true';
      head.setAttribute('aria-expanded', open);
      if (open) gsap.fromTo(body, { height: 0 }, { height: 'auto', duration: 0.8, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() });
      else gsap.to(body, { height: 0, duration: 0.6, ease: 'expo.inOut', onComplete: () => ScrollTrigger.refresh() });
    });
  });

  // Pílulas
  const box = document.querySelector('.toolbox__box');
  const wrap = box.querySelector('.toolbox__pills');
  const items = [
    ...skills.soft.map((s) => ({ s, cls: 'pill--soft' })),
    ...skills.hard.map((s) => ({ s, cls: 'pill--hard' })),
  ].sort(() => Math.random() - 0.5);
  wrap.innerHTML = items.map((it) => `<span class="pill ${it.cls}">${it.s}</span>`).join('');
  const pills = [...wrap.children];

  if (reduced) { wrap.classList.add('is-static'); pills.forEach((p) => p.classList.add('is-static')); return; }

  const { Engine, Bodies, Composite, Mouse, MouseConstraint, Body, Runner, Query } = Matter;
  let engine, runner, bodies = [], walls = [], started = false;

  const start = () => {
    if (started) return; started = true;
    engine = Engine.create({ gravity: { y: 1.1 } });
    const W = box.clientWidth, H = box.clientHeight;
    const t = 200;
    walls = [
      Bodies.rectangle(W / 2, H + t / 2, W * 2, t, { isStatic: true }),
      Bodies.rectangle(-t / 2, H / 2, t, H * 3, { isStatic: true }),
      Bodies.rectangle(W + t / 2, H / 2, t, H * 3, { isStatic: true }),
    ];
    bodies = pills.map((el, i) => {
      const w = el.offsetWidth, h = el.offsetHeight;
      const b = Bodies.rectangle(
        gsap.utils.random(w / 2 + 10, W - w / 2 - 10), -h - i * 38 - Math.random() * 60, w, h,
        { chamfer: { radius: h / 2 }, restitution: 0.35, friction: 0.25, frictionAir: 0.012, density: 0.0016 }
      );
      Body.setAngle(b, gsap.utils.random(-0.5, 0.5));
      b.el = el; b.w = w; b.h = h;
      return b;
    });
    Composite.add(engine.world, [...walls, ...bodies]);

    const mouse = Mouse.create(box);
    // não sequestrar a rolagem da página
    box.removeEventListener('wheel', mouse.mousewheel);
    box.removeEventListener('mousewheel', mouse.mousewheel);
    box.removeEventListener('DOMMouseScroll', mouse.mousewheel);
    box.removeEventListener('touchmove', mouse.mousemove);
    box.removeEventListener('touchstart', mouse.mousedown);
    box.removeEventListener('touchend', mouse.mouseup);
    const mc = MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.18, damping: 0.1, render: { visible: false } } });
    Composite.add(engine.world, mc);

    // toque: um peteleco na peça tocada
    box.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return;
      const r = box.getBoundingClientRect();
      const pt = { x: e.clientX - r.left, y: e.clientY - r.top };
      Query.point(bodies, pt).forEach((b) => Body.applyForce(b, b.position, { x: (Math.random() - 0.5) * 0.06, y: -0.09 * b.mass * 6 }));
    });

    runner = Runner.create();
    Runner.run(runner, engine);
    gsap.ticker.add(sync);
  };

  const sync = () => {
    bodies.forEach((b) => {
      // a pílula é simétrica: girar 180° não muda o desenho, então o texto nunca fica de cabeça para baixo
      let a = Math.atan2(Math.sin(b.angle), Math.cos(b.angle));
      if (a > Math.PI / 2) a -= Math.PI; else if (a < -Math.PI / 2) a += Math.PI;
      b.el.style.transform = `translate3d(${b.position.x - b.w / 2}px, ${b.position.y - b.h / 2}px, 0) rotate(${a}rad)`;
    });
  };

  // fora da tela: pausa
  ScrollTrigger.create({
    trigger: box, start: 'top 75%', end: 'bottom top',
    onEnter: start,
    onToggle: (s) => { if (runner) runner.enabled = s.isActive; },
  });

  let rt;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      if (!engine) return;
      const W = box.clientWidth, H = box.clientHeight, t = 200;
      Body.setPosition(walls[0], { x: W / 2, y: H + t / 2 });
      Body.setPosition(walls[2], { x: W + t / 2, y: H / 2 });
      bodies.forEach((b) => { if (b.position.x > W) Body.setPosition(b, { x: W - b.w, y: 0 }); });
    }, 200);
  });
}
