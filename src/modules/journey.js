import * as THREE from 'three';
import { journey } from '../data.js';
import { tr } from '../i18n.js';

const vert = /* glsl */`
  varying vec2 vUv; varying vec3 vN; varying vec3 vPos;
  void main(){ vUv = uv; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position,1.0); vPos = mv.xyz; gl_Position = projectionMatrix * mv; }`;
const frag = /* glsl */`
  uniform sampler2D map; uniform float uOpacity; uniform vec2 uSize; uniform float uRadius; uniform float uImgAspect; uniform float uBoxAspect;
  varying vec2 vUv; varying vec3 vPos;
  float rbox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q,0.0)) + min(max(q.x,q.y),0.0) - r; }
  void main(){
    vec2 uv = vec2(1.0 - vUv.x, vUv.y);
    // object-fit: cover, alinhado ao topo
    vec2 s = vec2(1.0);
    if (uImgAspect > uBoxAspect) s.x = uBoxAspect / uImgAspect; else s.y = uImgAspect / uBoxAspect;
    vec2 tuv = vec2((uv.x - 0.5) * s.x + 0.5, 1.0 - (1.0 - uv.y) * s.y);
    vec4 col = texture2D(map, tuv);
    vec2 p = (uv - 0.5) * uSize;
    float d = rbox(p, uSize * 0.5, uRadius);
    float a = 1.0 - smoothstep(-0.01, 0.01, d);
    float fog = smoothstep(16.0, 6.0, length(vPos));
    gl_FragColor = vec4(mix(vec3(0.043,0.125,0.22), col.rgb, 0.25 + 0.75 * fog), a * uOpacity);
  }`;

export function initJourney({ gsap, ScrollTrigger, reduced }) {
  const section = document.querySelector('.journey');
  const canvas = section.querySelector('.journey__canvas');
  const caps = section.querySelector('.journey__captions');
  const bar = section.querySelector('.journey__progress i');

  caps.innerHTML = journey.map((j, i) => `
    <article class="jc" data-i="${i}">
      <div class="jc__n">${String(i + 1).padStart(2, '0')} ${tr('de', 'of')} ${String(journey.length).padStart(2, '0')}${j.when ? `, ${j.when}` : ''}</div>
      <h3 class="jc__t">${j.title}</h3>
      <p class="jc__p">${j.text}</p>
    </article>`).join('');
  const capEls = [...caps.children];

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch (e) {
    // Sem WebGL: mostra só as legendas
    canvas.remove();
    capEls.forEach((c, i) => { c.style.position = 'static'; c.style.opacity = 1; c.style.visibility = 'visible'; c.style.marginTop = '2rem'; });
    section.style.height = 'auto';
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  renderer.setClearColor(0x0b2038, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.set(0, 0, 0);

  // Anel de painéis curvos ao redor da câmera
  const ring = new THREE.Group();
  scene.add(ring);
  const R = 8.5;
  const loader = new THREE.TextureLoader();
  const panels = [];
  const NJ = journey.length;
  const SPIN = Math.PI * 1.6; // quanto o anel gira do começo ao fim
  // As telas de cada etapa ficam agrupadas no ângulo para onde a câmera olha durante ela:
  // duas em cima e duas embaixo, intercaladas, sem se sobrepor.
  const slots = [[-0.3, 1], [-0.05, -1], [0.2, 1], [0.45, -1]];
  journey.forEach((j, ji) => {
    const center = Math.PI + SPIN * (ji + 0.5) / NJ;
    j.images.forEach((src, k) => {
      const [off, row] = slots[k % slots.length];
      const w = 3.6, h = w * 0.62;
      const theta = w / R;
      const geo = new THREE.CylinderGeometry(R, R, h, 40, 1, true, -theta / 2, theta);
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          map: { value: null }, uOpacity: { value: 0 }, uSize: { value: new THREE.Vector2(w, h) },
          uRadius: { value: 0.26 }, uImgAspect: { value: 1.6 }, uBoxAspect: { value: w / h },
        },
        vertexShader: vert, fragmentShader: frag, transparent: true, side: THREE.BackSide, depthWrite: false,
      });
      loader.load(src, (t) => {
        t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
        mat.uniforms.map.value = t; mat.uniforms.uImgAspect.value = t.image.width / t.image.height;
        gsap.to(mat.uniforms.uOpacity, { value: 1, duration: 1.2 });
      });
      const m = new THREE.Mesh(geo, mat);
      m.rotation.y = center + off;
      m.position.y = row * (1.5 + (k % 2) * 0.12);
      m.userData = { baseY: m.position.y, ji };
      ring.add(m);
      panels.push(m);
    });
  });

  const resize = () => {
    const w = section.clientWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < 700 ? 72 : 55;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize);

  // Estado guiado pela rolagem
  const state = { p: 0, mx: 0, my: 0 };
  let active = -1;
  const showCap = (i) => {
    if (i === active) return;
    const first = active < 0;
    active = i;
    // esconde todas as outras e cancela animações pendentes, para nunca sobrar duas legendas na tela
    capEls.forEach((c, k) => {
      if (k === i) return;
      gsap.killTweensOf(c);
      if (gsap.getProperty(c, 'autoAlpha') > 0) gsap.to(c, { autoAlpha: 0, y: -24, duration: 0.45, ease: 'power3.in', overwrite: true });
    });
    gsap.killTweensOf(capEls[i]);
    gsap.fromTo(capEls[i], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.1, delay: first ? 0 : 0.3, ease: 'expo.out', overwrite: true });
  };

  ScrollTrigger.create({
    trigger: section, start: 'top top', end: 'bottom bottom', scrub: reduced ? true : 1.4,
    onUpdate: (self) => {
      state.p = self.progress;
      bar.style.transform = `scaleY(${self.progress})`;
      showCap(Math.min(journey.length - 1, Math.floor(self.progress * journey.length * 0.999)));
    },
  });
  showCap(0);

  section.addEventListener('pointermove', (e) => {
    state.mx = e.clientX / innerWidth - 0.5; state.my = e.clientY / innerHeight - 0.5;
  });

  let visible = false;
  ScrollTrigger.create({ trigger: section, start: 'top bottom', end: 'bottom top', onToggle: (s) => (visible = s.isActive) });

  const smooth = { p: 0, mx: 0, my: 0 };
  const t0 = performance.now();

  gsap.ticker.add(() => {
    if (!visible) return;
    const t = (performance.now() - t0) / 1000;
    const k = reduced ? 1 : 0.08;
    smooth.p += (state.p - smooth.p) * k;
    smooth.mx += (state.mx - smooth.mx) * 0.05;
    smooth.my += (state.my - smooth.my) * 0.05;

    ring.rotation.y = -smooth.p * SPIN + Math.sin(t * 0.15) * 0.03;
    panels.forEach((m, i) => { m.position.y = m.userData.baseY + Math.sin(t * 0.5 + i) * 0.12; });
    camera.rotation.y = -smooth.mx * 0.18;
    camera.rotation.x = -smooth.my * 0.1;

    renderer.render(scene, camera);
  });
}
