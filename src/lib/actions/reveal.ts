export function reveal(node: HTMLElement) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce) {
    node.classList.add('in');
    return {};
  }

  const inView = () => {
    const r = node.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    return r.top < vh - 40 && r.bottom > 0;
  };

  const show = () => {
    if (!node.classList.contains('in') && inView()) {
      node.classList.add('in');
    }
  };

  window.addEventListener('scroll', show, { passive: true });
  window.addEventListener('resize', show);

  // Run several times — layout/fonts may settle after mount (SPA navigation too)
  show();
  requestAnimationFrame(show);
  [50, 150, 350, 700].forEach((ms) => setTimeout(show, ms));

  return {
    destroy() {
      window.removeEventListener('scroll', show);
      window.removeEventListener('resize', show);
    }
  };
}

export function revealStep(node: HTMLElement) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce) {
    node.classList.add('in');
    return {};
  }

  const check = () => {
    const r = node.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (r.top < vh - 40 && r.bottom > 0) node.classList.add('in');
  };

  window.addEventListener('scroll', check, { passive: true });
  window.addEventListener('resize', check);
  check();
  requestAnimationFrame(check);
  setTimeout(check, 200);

  return {
    destroy() {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    }
  };
}

export function countUp(node: HTMLElement) {
  const target = parseInt(node.dataset.count || '0', 10);
  const valEl = node.querySelector('.val');
  const plain = node.dataset.plain === 'true';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const animate = () => {
    if (node.dataset.done) return;
    node.dataset.done = '1';

    if (plain || reduce || !valEl) {
      if (valEl) valEl.textContent = target.toLocaleString();
      return;
    }

    const dur = 1500;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      if (valEl) valEl.textContent = Math.round(target * eased).toLocaleString();
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const check = () => {
    const r = node.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (r.top < vh - 80 && r.bottom > 0) animate();
  };

  window.addEventListener('scroll', check, { passive: true });
  check();
  setTimeout(check, 300);

  return {
    destroy() {
      window.removeEventListener('scroll', check);
    }
  };
}
