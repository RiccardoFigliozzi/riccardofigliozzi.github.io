(() => {
  const search = document.querySelector('#search');
  const cards = [...document.querySelectorAll('.card')];
  const empty = document.querySelector('.no-results');
  const hero = document.querySelector('.hero');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (search && empty) {
    search.addEventListener('input', () => {
      const query = search.value.trim().toLocaleLowerCase('it');
      let visible = 0;
      cards.forEach(card => {
        const match = card.dataset.search.includes(query);
        card.hidden = !match;
        if (match) visible++;
      });
      empty.hidden = visible !== 0;
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        if (!reducedMotion.matches) entry.target.classList.add('is-entering');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1 });
    cards.forEach(card => observer.observe(card));
  }

  if (hero && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    hero.addEventListener('pointermove', event => {
      if (reducedMotion.matches) return;
      const bounds = hero.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 55;
      const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 35;
      hero.style.setProperty('--hero-x', `${x}px`);
      hero.style.setProperty('--hero-y', `${y}px`);
    });
    hero.addEventListener('pointerleave', () => {
      hero.style.removeProperty('--hero-x');
      hero.style.removeProperty('--hero-y');
    });
  }
})();
