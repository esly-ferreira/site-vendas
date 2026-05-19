const header = document.querySelector('.header');

if (header) {
  const onScroll = () => {
    const scrolled = window.scrollY > 40;
    header.classList.toggle('is-scrolled', scrolled);
    header.style.boxShadow = scrolled ? '0 4px 24px rgba(0, 0, 0, 0.35)' : 'none';
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
