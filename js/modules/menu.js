/**
 * menu.js — menú móvil (burger).
 * SRP: solo apertura/cierre del menú y su ARIA.
 */
export class MobileMenu {
  #burger;
  #links;

  /** @param {{ burger: HTMLButtonElement, links: HTMLElement }} deps */
  constructor({ burger, links }) {
    this.#burger = burger;
    this.#links = links;
  }

  init() {
    this.#burger.addEventListener("click", () => this.toggle());

    // Cerrar al navegar
    this.#links.addEventListener("click", (e) => {
      if (e.target.matches("a")) this.close();
    });

    // Cerrar con Escape (accesibilidad)
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") this.close();
    });
  }

  toggle() {
    const open = this.#links.classList.toggle("open");
    this.#burger.classList.toggle("open", open);
    this.#burger.setAttribute("aria-expanded", String(open));
  }

  close() {
    this.#links.classList.remove("open");
    this.#burger.classList.remove("open");
    this.#burger.setAttribute("aria-expanded", "false");
  }
}