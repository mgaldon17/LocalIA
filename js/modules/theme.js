/**
 * theme.js — gestión del modo light/dark.
 * SRP: única responsabilidad = tema. No conoce el menú, el formulario ni el nav.
 * DIP: recibe el bus y el toggle por constructor; nunca los busca a sí mismo.
 */
export class ThemeManager {
  #storageKey;
  #root;
  #toggle;
  #bus;

  /**
   * @param {{ root: HTMLElement, toggle: HTMLButtonElement, storageKey: string, bus: import('../core/event-bus.js').EventBus }} deps
   */
  constructor({ root, toggle, storageKey, bus }) {
    this.#root = root;
    this.#toggle = toggle;
    this.#storageKey = storageKey;
    this.#bus = bus;
  }

  init() {
    this.#syncAria(this.#root.dataset.theme === "dark");

    this.#toggle.addEventListener("click", () => this.set(this.#current() === "dark" ? "light" : "dark"));

    // Si el usuario no eligió tema manualmente, seguir al sistema
    matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", (e) => {
      if (!this.#saved()) this.set(e.matches ? "dark" : "light");
    });
  }

  /** @param {"light"|"dark"} theme */
  set(theme) {
    this.#root.dataset.theme = theme;
    try {
      localStorage.setItem(this.#storageKey, theme);
    } catch {
      /* almacenamiento no disponible (modo privado): solo memoria */
    }
    this.#syncAria(theme === "dark");
    this.#bus.emit("theme:changed", theme);
  }

  #current() {
    return this.#saved() ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }

  #saved() {
    try {
      return localStorage.getItem(this.#storageKey);
    } catch {
      return null;
    }
  }

  #syncAria(isDark) {
    this.#toggle.setAttribute("aria-pressed", String(isDark));
  }
}