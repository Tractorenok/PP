// счётчики: число растёт от 0, когда блок появился на экране
export function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  function startCounter(el) {
    const text = el.textContent; // например "600+"
    const target = parseInt(text); // 600
    const suffix = text.replace(target, ''); // "+"
    let current = 0;
    const step = Math.ceil(target / 50); // за 50 шагов

    const timer = setInterval(() => {
      current = current + step;

      if (current >= target) {
        current = target;
        clearInterval(timer);
      }

      el.textContent = current + suffix;
    }, 30);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        startCounter(entry.target);
        observer.unobserve(entry.target); // только один раз
      }
    });
  });

  counters.forEach((counter) => {
    observer.observe(counter);
  });
}
