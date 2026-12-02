// Idioma do site: inglês (padrão) ou português. A troca recarrega a página no idioma escolhido.
const pick = () => {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'pt') { try { localStorage.setItem('lang', q); } catch (_) {} return q; }
  // padrão: inglês
  try { return localStorage.getItem('lang') === 'pt' ? 'pt' : 'en'; } catch (_) { return 'en'; }
};
export const LANG = pick();
export const isEN = LANG === 'en';
export const tr = (pt, en) => (isEN ? en : pt);

const EN = {
  "skip": "Skip to content",
  "hero.word": "Portfolio",
  "nav.sections": "Sections",
  "nav.home": "Home",
  "nav.featured": "Featured project",
  "nav.map": "Project map",
  "nav.journey": "Journey",
  "nav.skills": "Skills",
  "nav.contact": "Contact",
  "meta.city": "in Uberlândia",
  "sound.play": "Play background music",
  "edge.top": "UX portfolio",
  "hero.sr": "Ana Paula Araujo’s portfolio",
  "hero.lede": "UX and Product Designer. I design digital products through research, prototyping and a lot of listening, so people find their way without having to think about it.",
  "hero.cta": "Explore the projects",
  "hero.alt": "Ana Paula smiling, wearing glasses, with plants in the background",
  "hero.tag": "Hi, I’m Ana",
  "hero.scroll": "Scroll down",
  "feat.aria": "Featured project: WorkPlayer",
  "feat.role": "My role: <b>Product Designer</b>",
  "feat.lede": "A work management platform that turns tasks into missions, skills into cards and effort into points.",
  "feat.chips": "<li>Design system</li><li>Web and mobile</li><li>Gamification</li><li>Gamified tutorial</li><li>Research</li><li>Development support</li>",
  "feat.open": "Open the full case study",
  "feat.alt1": "WorkPlayer screens on web and mobile",
  "feat.h2": "Every task becomes a mission",
  "feat.p2": "Status, deadline and two badges on every item: the hours of effort and the points the mission is worth.",
  "feat.alt2": "Mission list in the app",
  "feat.alt3": "Open mission with a skill card",
  "feat.effort": "Effort",
  "feat.h3": "Skills become cards, interests become badges",
  "feat.p3": "Characters that level up from bronze to gold, interest badges and a seasonal ranking.",
  "feat.alt4": "Player profile with cards, badges and ranking",
  "feat.h4": "A tutorial that is the first mission",
  "feat.q": "Tour complete! The ship is now under your command, Captain.",
  "feat.see": "See the full case study",
  "feat.alt5": "Welcome tour with the astronaut guide",
  "cur.drag": "Drag",
  "map.p": "Drag to explore. Every stop on the trail is a project: click to open it.",
  "map.legend": "Legend",
  "map.in": "Zoom in",
  "map.out": "Zoom out",
  "map.reset": "Recenter",
  "map.list": "Project list",
  "map.projects": "Projects",
  "journey.p": "How I got here, in five stops.",
  "tool.h": "Toolbox",
  "tool.p": "What I bring to every project. Go ahead and make a mess: you can drag and toss the pieces.",
  "tool.soft": "Soft skills",
  "cur.toss": "Toss",
  "tool.edu": "Education",
  "tool.exp": "Experience",
  "tool.courses": "Courses",
  "contact.t1": "Shall we",
  "contact.lede": "For projects, job openings or just a chat about design, write to me.",
  "cur.write": "Write",
  "contact.copy": "Copy e-mail",
  "footer.name": "Ana Paula Araújo Santos, UX and Product Designer",
  "footer.top": "Back to top",
  "viewer.aria": "Project",
  "viewer.close": "Close",
  "sound.title": "Background music",
  "tool.hard": "Technical skills",
  "feat.points": "Points",
  "contact.t2": "talk?",
  "contact.or": "or",
  "contact.wa": "Send a message",
  "cur.see": "See",
  "cur.open": "Open",
  "hero.scrollv": "scroll down",
  "meta.title": "Ana Paula Araujo · UX and Product Designer",
  "meta.desc": "Portfolio of Ana Paula Araujo, UX and Product Designer in Uberlândia, Brazil. Apps, platforms and software, featuring WorkPlayer."
};

// Textos fixos do HTML
export function applyStatic() {
  document.documentElement.lang = isEN ? 'en' : 'pt-BR';
  if (!isEN) return;
  document.title = EN['meta.title'];
  document.querySelector('meta[name="description"]')?.setAttribute('content', EN['meta.desc']);
  document.querySelectorAll('[data-i18n]').forEach((el) => { const v = EN[el.dataset.i18n]; if (v) el.textContent = v; });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => { const v = EN[el.dataset.i18nHtml]; if (v) el.innerHTML = v; });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':');
      if (EN[key]) el.setAttribute(attr, EN[key]);
    });
  });
}

// Botões EN / BR
export function initLang() {
  document.querySelectorAll('[data-lang]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.lang === LANG));
    b.addEventListener('click', () => {
      if (b.dataset.lang === LANG) return;
      try { localStorage.setItem('lang', b.dataset.lang); } catch (_) {}
      const url = new URL(location.href);
      url.searchParams.set('lang', b.dataset.lang);
      try { sessionStorage.setItem('lang-switch', '1'); } catch (_) {}
      location.replace(url.toString());
    });
  });
}
