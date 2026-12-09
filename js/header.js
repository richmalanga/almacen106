(() => {
  const header = document.querySelector('.site-header');
  const toggle = header?.querySelector('.menu-toggle');
  const menu = header?.querySelector('#header-menu');
  if (!header || !toggle || !menu) return;

  const mobileQuery = window.matchMedia('(max-width: 767px)');
  let isScrolled = false;
  let framePending = false;

  const setMenuOpen = (open) => {
    header.classList.toggle('is-menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };

  const updateScrollState = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    if (!isScrolled && scrollY > 60) {
      isScrolled = true;
      header.classList.add('is-scrolled');
    } else if (isScrolled && scrollY < 20) {
      isScrolled = false;
      header.classList.remove('is-scrolled');
      setMenuOpen(false);
    }
  };

  window.addEventListener('scroll', () => {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(() => {
      updateScrollState();
      framePending = false;
    });
  }, { passive: true });

  toggle.addEventListener('click', () => {
    setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.classList.contains('is-menu-open')) {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  const handleBreakpointChange = (event) => {
    if (!event.matches) setMenuOpen(false);
  };
  if (mobileQuery.addEventListener) {
    mobileQuery.addEventListener('change', handleBreakpointChange);
  } else {
    mobileQuery.addListener(handleBreakpointChange);
  }

  updateScrollState();
})();
