/**
 * Fit a single-line wordmark cleanly to its container width by measuring at a probe size.
 * Adapted from Scrolltide patterns/type.md.
 */
export function fitText(el: HTMLElement): () => void {
  const parent = el.parentElement;
  if (!parent) return () => {};
  const PROBE = 100;

  const fit = () => {
    el.style.fontSize = `${PROBE}px`;
    const cs = getComputedStyle(parent);
    const available =
      parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const natural = el.offsetWidth;
    if (natural > 0 && available > 0) {
      el.style.fontSize = `${(PROBE * available) / natural}px`;
    }
  };

  fit();
  document.fonts?.ready.then(fit);

  const ro = new ResizeObserver(fit);
  ro.observe(parent);
  return () => ro.disconnect();
}

/**
 * Reveal elements marked [data-reveal] once as they enter the viewport.
 * Adapted from Scrolltide patterns/reveals.md.
 */
export function watchReveals(root: ParentNode = document): () => void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealAll = () => {
    root.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
  };

  if (reduced || !('IntersectionObserver' in window)) {
    revealAll();
    return () => {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.04 },
  );

  const watch = () => {
    root
      .querySelectorAll('[data-reveal]:not(.is-in)')
      .forEach((el) => io.observe(el));
  };

  watch();

  const mo = new MutationObserver(watch);
  mo.observe(root === document ? document.body : (root as Node), {
    childList: true,
    subtree: true,
  });

  // Safety fallback so nothing stays hidden if an observer edge case occurs
  const fallbackTimer = window.setTimeout(() => {
    root.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.1) {
        el.classList.add('is-in');
      }
    });
  }, 1400);

  return () => {
    window.clearTimeout(fallbackTimer);
    mo.disconnect();
    io.disconnect();
  };
}
