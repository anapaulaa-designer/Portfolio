// Imagens aparecem com um fade suave quando terminam de carregar, em vez de surgirem de repente
export function initImgFade() {
  const fade = (img) => {
    if (img.dataset.fade) return;
    img.dataset.fade = '1';
    if (img.complete && img.naturalWidth) return; // já estava pronta
    img.classList.add('img-wait');
    const show = () => {
      img.classList.add('img-in');
      requestAnimationFrame(() => requestAnimationFrame(() => img.classList.remove('img-wait')));
      setTimeout(() => img.classList.remove('img-in'), 900);
    };
    img.addEventListener('load', show, { once: true });
    img.addEventListener('error', () => img.classList.remove('img-wait'), { once: true });
  };
  document.querySelectorAll('img').forEach(fade);
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => {
    if (n.nodeType !== 1) return;
    if (n.tagName === 'IMG') fade(n); else n.querySelectorAll?.('img').forEach(fade);
  }))).observe(document.body, { childList: true, subtree: true });
}
