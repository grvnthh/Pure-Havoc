(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sections = Array.from(document.querySelectorAll('#MainContent > .shopify-section'));

  if (reducedMotion || !('IntersectionObserver' in window) || sections.length === 0) return;

  document.documentElement.classList.add('ph-motion-ready');

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('ph-is-visible');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });

  sections.forEach((section) => {
    if (section.querySelector('.ph-hero')) return;
    section.dataset.phReveal = '';
    observer.observe(section);
  });
})();
