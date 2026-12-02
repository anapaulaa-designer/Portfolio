import { tr } from '../i18n.js';
// Música de fundo em loop contínuo (Web Audio) + botão de ondas
const VOLUME = 0.16;

export function initSound({ gsap, reduced }) {
  const btn = document.querySelector('.sound');
  const path = btn.querySelector('.sound__wave');
  let want = true;
  try { want = localStorage.getItem('som-v2') !== 'off'; } catch {}

  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) { btn.hidden = true; return; }
  let ctx, gain, analyser, buffer, source, loading, playing = false, started = false;
  const data = new Uint8Array(64);

  const load = () => loading ||= (async () => {
    ctx = new AC();
    gain = ctx.createGain(); gain.gain.value = 0;
    analyser = ctx.createAnalyser(); analyser.fftSize = 128; analyser.smoothingTimeConstant = 0.85;
    gain.connect(analyser); analyser.connect(ctx.destination);
    const res = await fetch(new URL('audio/loop.mp3', document.baseURI));
    const arr = await res.arrayBuffer();
    buffer = await new Promise((ok, fail) => ctx.decodeAudioData(arr, ok, fail));
  })();

  // Ignora o silêncio de codificação no início e no fim do MP3, para o loop não ter emenda
  const bounds = () => {
    const ch = buffer.getChannelData(0), n = ch.length, th = 1e-4;
    let a = 0, b = n - 1;
    while (a < n && Math.abs(ch[a]) < th) a++;
    while (b > a && Math.abs(ch[b]) < th) b--;
    return [a / buffer.sampleRate, (b + 1) / buffer.sampleRate];
  };

  const play = async () => {
    await load();
    if (ctx.state === 'suspended') await ctx.resume();
    if (!source) {
      source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      const [s, e] = bounds();
      source.loopStart = s; source.loopEnd = e;
      source.connect(gain);
      source.start(0, s);
    }
    const t = ctx.currentTime;
    gain.gain.cancelScheduledValues(t);
    gain.gain.setValueAtTime(gain.gain.value, t);
    gain.gain.linearRampToValueAtTime(VOLUME, t + (started ? 1.2 : 3));
    started = true; playing = true;
    render();
  };

  const pause = () => {
    playing = false; render();
    if (!ctx) return;
    const t = ctx.currentTime;
    gain.gain.cancelScheduledValues(t);
    gain.gain.setValueAtTime(gain.gain.value, t);
    gain.gain.linearRampToValueAtTime(0, t + 0.8);
    setTimeout(() => { if (!playing) ctx.suspend(); }, 900);
  };

  const render = () => {
    const on = playing || (want && !started); // ligada por padrão: mostra ligada até o primeiro gesto liberar o áudio
    btn.setAttribute('aria-pressed', on);
    btn.setAttribute('aria-label', on ? tr('Pausar música de fundo', 'Pause background music') : tr('Tocar música de fundo', 'Play background music'));
    btn.classList.toggle('is-on', on);
  };
  render();

  btn.addEventListener('click', () => {
    want = !(playing || (want && !started));
    if (!want) started = true;
    try { localStorage.setItem('som-v2', want ? 'on' : 'off'); } catch {}
    want ? play() : pause();
  });

  // Navegadores só liberam áudio depois de um gesto: a música começa no primeiro toque/clique/tecla
  const firstGesture = (e) => {
    if (e.target.closest?.('.sound')) return;
    ['pointerdown', 'keydown', 'touchend'].forEach((n) => window.removeEventListener(n, firstGesture, true));
    if (want) play();
  };
  ['pointerdown', 'keydown', 'touchend'].forEach((n) => window.addEventListener(n, firstGesture, true));
  // se o navegador já permitir som sem gesto (site visitado antes), começa direto
  if (want) {
    try {
      const probe = new AC();
      const ok = probe.state === 'running';
      probe.close();
      if (ok) play();
    } catch (_) {}
  }

  // pré-carrega o arquivo depois que a página abriu
  setTimeout(() => { if (!loading) fetch(new URL('audio/loop.mp3', document.baseURI)).catch(() => {}); }, 2500);

  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend();
    else if (playing) ctx.resume();
  });

  // Onda: se mexe com a música; achata quando pausa
  let amp = 0, phase = 0;
  gsap.ticker.add((t, dt) => {
    let level = 0;
    if (playing && analyser) {
      analyser.getByteFrequencyData(data);
      for (let i = 2; i < 24; i++) level += data[i];
      level = Math.min(1, level / (22 * 150));
    }
    const target = playing ? 0.45 + level * 0.55 : 0;
    amp += (target - amp) * 0.06;
    phase += (reduced ? 0 : dt / 1000) * 5;
    let d = '';
    for (let x = 0; x <= 36; x += 1.5) {
      const env = Math.sin((x / 36) * Math.PI);
      const y = 10 + Math.sin(x * 0.42 + phase) * 6 * amp * env + Math.sin(x * 0.9 - phase * 1.3) * 1.6 * amp * env;
      d += `${x ? 'L' : 'M'}${(x + 2).toFixed(1)},${y.toFixed(2)}`;
    }
    path.setAttribute('d', d);
  });
}
