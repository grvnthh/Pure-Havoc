(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sections = Array.from(document.querySelectorAll('#MainContent > .shopify-section'));

  if (!reducedMotion && 'IntersectionObserver' in window && sections.length > 0) {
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
  }

  if (!reducedMotion && 'IntersectionObserver' in window) {
    const cards = Array.from(document.querySelectorAll(
      '#MainContent .resource-list__item, #MainContent .collection-card'
    ));
    if (cards.length) {
      const cardObserver = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('ph-is-visible');
          currentObserver.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -3% 0px' });

      cards.forEach((card, index) => {
        card.dataset.phCardReveal = '';
        card.style.transitionDelay = `${Math.min(index % 4, 3) * 75}ms`;
        cardObserver.observe(card);
      });
    }
  }

  const hero = document.querySelector('.ph-hero');
  if (!hero || reducedMotion) return;

  const layers = Array.from(hero.querySelectorAll('[data-ph-parallax]'));
  const copy = hero.querySelector('.ph-hero__copy');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let pointerX = 0;
  let pointerY = 0;
  let frame = 0;

  const render = () => {
    frame = 0;
    if (finePointer) {
      hero.style.setProperty('--ph-pointer-x', `${(pointerX + 0.5) * 100}%`);
      hero.style.setProperty('--ph-pointer-y', `${(pointerY + 0.5) * 100}%`);
      layers.forEach((layer) => {
        const strength = Number(layer.dataset.phParallax || 0);
        layer.style.setProperty('--ph-shift-x', `${pointerX * strength}px`);
        layer.style.setProperty('--ph-shift-y', `${pointerY * strength}px`);
      });
    }

    const bounds = hero.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, -bounds.top / Math.max(1, bounds.height)));
    if (copy) {
      copy.style.setProperty('--ph-hero-scroll-y', `${progress * -24}px`);
      copy.style.setProperty('--ph-hero-opacity', `${1 - progress * 0.72}`);
    }
  };

  const schedule = () => {
    if (!frame) frame = window.requestAnimationFrame(render);
  };

  if (finePointer) {
    hero.addEventListener('pointermove', (event) => {
      const bounds = hero.getBoundingClientRect();
      pointerX = (event.clientX - bounds.left) / Math.max(1, bounds.width) - 0.5;
      pointerY = (event.clientY - bounds.top) / Math.max(1, bounds.height) - 0.5;
      schedule();
    }, { passive: true });

    hero.addEventListener('pointerleave', () => {
      pointerX = 0;
      pointerY = 0;
      hero.querySelectorAll('.ph-button').forEach((button) => {
        button.style.setProperty('--ph-button-x', '0px');
        button.style.setProperty('--ph-button-y', '0px');
      });
      schedule();
    }, { passive: true });

    hero.querySelectorAll('.ph-button').forEach((button) => {
      button.addEventListener('pointermove', (event) => {
        const bounds = button.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / Math.max(1, bounds.width) - 0.5;
        const y = (event.clientY - bounds.top) / Math.max(1, bounds.height) - 0.5;
        button.style.setProperty('--ph-button-x', `${x * 5}px`);
        button.style.setProperty('--ph-button-y', `${y * 4}px`);
      }, { passive: true });

      button.addEventListener('pointerleave', () => {
        button.style.setProperty('--ph-button-x', '0px');
        button.style.setProperty('--ph-button-y', '0px');
      }, { passive: true });
    });

    hero.querySelectorAll('.ph-feature-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const bounds = card.getBoundingClientRect();
        card.style.setProperty('--ph-card-x', `${event.clientX - bounds.left}px`);
        card.style.setProperty('--ph-card-y', `${event.clientY - bounds.top}px`);
      }, { passive: true });
    });
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  schedule();
})();
