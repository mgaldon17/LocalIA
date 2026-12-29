/**
 * reveal.js — animaciones de aparición al hacer scroll.
 * SRP: solo revela elementos .reveal cuando entran en viewport.
 */
export class RevealController {
  #selector;
  #io;

  constructor({ selector = ".reveal" } = {}) {
    this.#selector = selector;
  }

  init() {
    const els = document.querySelectorAll(this.#selector);

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }

    this.#io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            this.#io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el) => this.#io.observe(el));
  }
}