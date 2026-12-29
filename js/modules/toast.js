/**
 * toast.js — notificaciones efímeras.
 * SRP: solo mostrar/ocultar el toast.
 */
export class Toast {
  #el;
  #timer;
  #duration;

  /** @param {{ el: HTMLElement, duration?: number }} deps */
  constructor({ el, duration = 4200 }) {
    this.#el = el;
    this.#duration = duration;
  }

  show(message) {
    if (message) this.#el.textContent = message;
    clearTimeout(this.#timer);
    this.#el.classList.add("show");
    this.#timer = setTimeout(() => this.#el.classList.remove("show"), this.#duration);
  }
}