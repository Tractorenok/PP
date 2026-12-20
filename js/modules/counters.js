// Счётчики: число растёт от 0 до своего значения, когда блок появился на экране.
export function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  // Кто отключил анимации в системе, сразу видит готовые числа
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const animate = (el) => {
    const text = el.textContent;
    const target = Number(text.replace(/\D/g, '')); // «600+» → 600
    const suffix = text.replace(/[\d\s]/g, ''); // «600+» → «+»
    const duration = 1500;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * progress) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animate(entry.target);
      observer.unobserve(entry.target); // считаем один раз
    });
  }, { threshold: 0.5 });

  counters.forEach((el) => observer.observe(el));
}
