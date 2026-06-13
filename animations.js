(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    document.documentElement.classList.add('motion-reduced');
    document.querySelectorAll('.reveal, .reveal-stagger > *').forEach((el) => {
      el.classList.add('is-visible');
    });
    return;
  }

  document.documentElement.classList.add('motion-ready');

  const revealElements = document.querySelectorAll('.reveal, .reveal-stagger > *');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  const heroItems = document.querySelectorAll('.hero-content > *, .hero-panel > *');
  heroItems.forEach((el, index) => {
    el.style.setProperty('--hero-delay', `${index * 90}ms`);
    el.classList.add('hero-enter');
    requestAnimationFrame(() => el.classList.add('is-visible'));
  });

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.section-nav a[href^="#"]');

  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
    });
  };

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    },
    { threshold: 0.35, rootMargin: '-20% 0px -55% 0px' }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  const initialHash = window.location.hash.slice(1);
  if (initialHash && document.getElementById(initialHash)) {
    setActiveNav(initialHash);
  } else {
    setActiveNav('about');
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href')?.slice(1);
      const target = targetId ? document.getElementById(targetId) : null;
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', `#${targetId}`);
      setActiveNav(targetId);
    });
  });

  const glows = document.querySelectorAll('.section-glow');
  let ticking = false;

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        glows.forEach((glow, index) => {
          const speed = index % 2 === 0 ? 0.04 : -0.03;
          glow.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
        });
        ticking = false;
      });
    },
    { passive: true }
  );
})();
