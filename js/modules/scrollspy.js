/**
 * scrollspy.js — resalta el enlace de navegación de la sección visible.
 * SRP: solo navegación activa.
 */
export class ScrollSpy {
  #links;
  #sections;

  /** @param {{ links: NodeListOf<HTMLAnchorElement>, sections: NodeListOf<HTMLElement> }} deps */
  constructor({ links, sections }) {
    this.#links = [...links];
    this.#sections = [...sections];
  }

  init() {
    if (!("IntersectionObserver" in window) || !this.#sections.length) return;

    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          this.#links.forEach((link) =>
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`)
          );
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    this.#sections.forEach((s) => spy.observe(s));
  }
}