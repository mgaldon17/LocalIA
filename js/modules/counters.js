/**
 * counters.js — contadores numéricos animados.
 * SRP: solo anima [data-count] cuando son visibles.
 */
export class CounterAnimator {
  #selector;
  #io;

  constructor({ selector = "[data-count]", duration = 1600, locale = "es-ES" } = {}) {
    this.#selector = selector;
    this.#duration = duration;
    this.#locale = locale;
  }

  #duration;
  #locale;

  init() {
    const els = document.querySelectorAll(this.#selector);
    if (!els.length) return;

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => (el.textContent = this.#format(+el.dataset.count)));
      return;
    }

    this.#io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.#animate(entry.target);
            this.#io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.6 }
    );

    els.forEach((el) => this.#io.observe(el));
  }

  #format(n) {
    return new Intl.NumberFormat(this.#locale).format(n);
  }

  #animate(el) {
    const target = parseInt(el.dataset.count, 10);
    if (!Number.isFinite(target) || target === 0) {
      el.textContent = this.#format(0);
      return;
    }
    const start = performance.now();
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    const tick = (now) => {
      const p = Math.min((now - start) / this.#duration, 1);
      el.textContent = this.#format(Math.round(easeOut(p) * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}