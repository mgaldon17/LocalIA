/**
 * EventBus — pub/sub mínimo para comunicación desacoplada.
 *
 * SRP: solo publica ysubscribe eventos; no sabe nada de DOM ni de tema.
 * DIP: los módulos se comunican a través de este bus en lugar de
 *      referenciarse entre sí directamente (bajo acoplamiento).
 */
export class EventBus {
  #listeners = new Map();

  /**
   * @param {string} event
   * @param {(payload?: any) => void} handler
   * @returns {() => void} unsubscribe
   */
  on(event, handler) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, new Set());
    this.#listeners.get(event).add(handler);
    return () => this.off(event, handler);
  }

  /** @param {string} event @param {(payload?: any) => void} handler */
  off(event, handler) {
    this.#listeners.get(event)?.delete(handler);
  }

  /** @param {string} event @param {any} [payload] */
  emit(event, payload) {
    this.#listeners.get(event)?.forEach((handler) => {
      try {
        handler(payload);
      } catch (err) {
        // OCP: un listener roto no debe tumbar a los demás
        console.error(`[EventBus] listener failed for "${event}"`, err);
      }
    });
  }
}

/** Eventos de la aplicación (contrato centralizado). */
export const Events = Object.freeze({
  THEME_CHANGED: "theme:changed",
  MENU_TOGGLED: "menu:toggled",
  FORM_SUBMITTED: "form:submitted",
  TOAST_REQUESTED: "toast:requested",
});