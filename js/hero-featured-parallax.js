const MAX_OFFSET_PX = 10;
const LERP = 0.1;

export function initHeroFeaturedParallax() {
  const hero = document.querySelector('.hero');
  const img = document.querySelector('.hero__featured');
  if (!hero || !img) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  let targetX = 0;
  let currentX = 0;

  function setTarget(clientX) {
    const rect = hero.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = (clientX - rect.left) / rect.width;
    const normalized = (ratio - 0.5) * 2;
    targetX = normalized * MAX_OFFSET_PX;
  }

  function tick() {
    currentX += (targetX - currentX) * LERP;
    img.style.transform = `translate3d(${currentX}px, 0, 0)`;
    requestAnimationFrame(tick);
  }

  hero.addEventListener('mousemove', (e) => setTarget(e.clientX));
  hero.addEventListener('mouseleave', () => {
    targetX = 0;
  });

  requestAnimationFrame(tick);
}
