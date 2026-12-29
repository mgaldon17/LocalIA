/**
 * dom.js — utilidades DOM puras (SRP: solo acceso al documento).
 * Mantiene el resto de módulos libres de `document` disperso.
 */

/** @param {string} selector @param {ParentNode} [scope] */
export const $ = (selector, scope = document) => scope.querySelector(selector);

/** @param {string} selector @param {ParentNode} [scope] */
export const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

/**
 * IntersectionObserver con fallback declarativo.
 * @param {(entries: IntersectionObserverEntry[]) => void} callback
 * @param {IntersectionObserverInit} options
 * @returns {{ observe: (el: Element) => void, disconnect: () => void }}
 */
export function observeElements(callback, options) {
  if (!("IntersectionObserver" in window)) {
    // Fallback: todo visible de inmediato
    const all = $$("[data-observe-fallback]");
    all.forEach(callback);
    return { observe: () => {}, disconnect: () => {} };
  }
  const io = new IntersectionObserver(callback, options);
  return {
    observe: (el) => io.observe(el),
    disconnect: () => io.disconnect(),
  };
}