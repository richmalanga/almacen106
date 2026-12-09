(() => {
  const textElement = document.querySelector('.shuffle-text');
  if (!textElement) return;

  const prefersReducedMotion = window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const text = textElement.textContent || '';
  const scrambleCharset = '0123456789#%&*+=?';
  const duration = 0.3;
  const stagger = 0.2;
  const shuffleTimes = 14;
  const letters = [];
  const fragment = document.createDocumentFragment();

  Array.from(text).forEach((character) => {
    const letter = document.createElement('span');
    letter.className = 'shuffle-char';
    letter.textContent = character === ' ' ? '\u00a0' : character;
    fragment.appendChild(letter);
    if (character !== ' ') letters.push({ element: letter, character });
  });
  textElement.replaceChildren(fragment);

  let running = false;
  let completed = false;
  let animationFrame = 0;

  const easeExpoOut = (progress) => (
    progress >= 1 ? 1 : (1 - (2 ** (-10 * progress))) / (1 - (2 ** -10))
  );

  const randomGlyph = () => scrambleCharset[Math.floor(Math.random() * scrambleCharset.length)];

  const play = () => {
    if (running || !letters.length) return;
    running = true;
    completed = false;
    const startedAt = performance.now();
    const durationMs = duration * 1000;
    const staggerMs = stagger * 1000;
    const totalDuration = durationMs + (letters.length - 1) * staggerMs;

    letters.forEach(({ element }) => element.classList.add('is-animating'));

    const frame = (now) => {
      let allSettled = true;

      letters.forEach(({ element, character }, index) => {
        const elapsed = now - startedAt - index * staggerMs;
        if (elapsed < 0) {
          allSettled = false;
          return;
        }

        const progress = Math.min(1, elapsed / durationMs);
        if (progress < 1) allSettled = false;
        const eased = easeExpoOut(progress);
        const glyphIndex = Math.floor(eased * (shuffleTimes + 1));
        element.textContent = progress >= 1 || glyphIndex >= shuffleTimes
          ? character
          : randomGlyph();

        const blur = progress >= 1 ? 0 : Math.sin(progress * Math.PI) * 2.5;
        const rise = progress >= 1 ? 0 : (1 - eased) * 0.22;
        element.style.filter = `blur(${blur.toFixed(2)}px)`;
        element.style.transform = `translateY(${rise.toFixed(3)}em)`;
      });

      if (allSettled || now - startedAt >= totalDuration) {
        letters.forEach(({ element, character }) => {
          element.textContent = character;
          element.classList.remove('is-animating');
          element.style.filter = '';
          element.style.transform = '';
        });
        running = false;
        completed = true;
        return;
      }

      animationFrame = requestAnimationFrame(frame);
    };

    animationFrame = requestAnimationFrame(frame);
  };

  textElement.addEventListener('pointerenter', () => {
    if (completed) play();
  });
  textElement.addEventListener('focusin', () => {
    if (completed) play();
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.1)) {
        observer.disconnect();
        play();
      }
    }, { threshold: 0.1 });
    observer.observe(textElement);
  } else {
    play();
  }
})();
