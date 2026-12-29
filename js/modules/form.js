/**
 * form.js — validación y envío del formulario de contacto.
 * SRP: solo el formulario; notifica al resto vía bus (no conoce el Toast).
 */
export class ContactForm {
  #form;
  #bus;

  /** @param {{ form: HTMLFormElement, bus: import('../core/event-bus.js').EventBus }} deps */
  constructor({ form, bus }) {
    this.#form = form;
    this.#bus = bus;
  }

  init() {
    this.#form.addEventListener("submit", (e) => this.#onSubmit(e));

    // Limpiar estado de error al corregir
    this.#form.addEventListener("input", (e) => {
      if (e.target.matches(".invalid")) e.target.classList.remove("invalid");
    });
  }

  #onSubmit(e) {
    e.preventDefault();

    const invalid = [];
    this.#form.querySelectorAll("[required]").forEach((input) => {
      const ok = input.value.trim() !== "";
      input.classList.toggle("invalid", !ok);
      if (!ok) invalid.push(input);
    });

    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    // Aquí iría el fetch() real a un backend; de momento solo notificamos.
    this.#bus.emit("form:submitted", {
      form: this.#form.id,
      at: new Date().toISOString(),
    });

    this.#form.reset();
  }
}