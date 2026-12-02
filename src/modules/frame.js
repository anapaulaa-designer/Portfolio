import { tr } from '../i18n.js';
// Moldura: relógio local, navegação ativa, % explorado, tema escuro por seção
export function initFrame({ ScrollTrigger, lenis }) {
  const clock = document.querySelector('[data-clock]');
  const fmt = new Intl.DateTimeFormat(tr('pt-BR', 'en-GB'), { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
  const tick = () => { clock.textContent = fmt.format(new Date()); };
  tick(); setInterval(tick, 15000);

  const frame = document.querySelector('.frame');
  const btn = frame.querySelector('.frame__menu');
  btn.addEventListener('click', () => {
    const open = frame.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open);
    open ? lenis.stop() : lenis.start();
  });

  const pct = document.querySelector('[data-scroll-pct]');
  lenis.on('scroll', ({ progress }) => { pct.textContent = `${Math.round((progress || 0) * 100)}% ${tr('explorado', 'explored')}`; });
}

// Seção ativa no menu (criado depois das seções travadas, para medir a altura real)
export function trackSections({ ScrollTrigger }) {
  const links = [...document.querySelectorAll('[data-nav]')];
  document.querySelectorAll('[data-section]').forEach((sec) => {
    const id = sec.dataset.section;
    // seções travadas ficam dentro de um pin-spacer: ele é que ocupa a altura real
    const box = sec.parentElement.classList.contains('pin-spacer') ? sec.parentElement : sec;
    ScrollTrigger.create({
      trigger: box, start: 'top 50%', end: 'bottom 50%',
      onToggle: (self) => {
        if (self.isActive) {
          links.forEach((l) => l.classList.toggle('is-active', l.dataset.nav === id));
          document.body.classList.toggle('is-dark', id === 'jornada' || id === 'contato' || id === 'destaque');
          document.body.classList.toggle('on-map', id === 'projetos');
          document.body.classList.toggle('on-contact', id === 'contato');
        }
      },
    });
  });

}
