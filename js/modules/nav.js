/**
 * nav.js — estado del header fijo (fondo glass al hacer scroll).
 * SRP: solo el estado de scroll del header.
 */
export class NavController {
  #nav;
  #threshold;

  /** @param {{ nav: HTMLElement, threshold?: number }} deps */
  constructor({ nav, threshold = 24 }) {
    this.#nav = nav;
    this.#threshold = threshold;
  }

  init() {
    let ticking = false;
    const update = () => {
      this.#nav.classList.toggle("scrolled", window.scrollY > this.#threshold);
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }
}