// Photos still load with native lazy-loading and remain visible without JavaScript.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('reveal-armed');
      entry.target.classList.add('reveal-seen');
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.12});
  for (const node of document.querySelectorAll('.feature-media[data-reveal]')) {
    if (node.getBoundingClientRect().top <= window.innerHeight) continue;
    observer.observe(node);
    node.classList.add('reveal-armed');
  }
}
