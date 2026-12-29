/**
 * main.js — Composition Root.
 * Único punto donde se instancian y conectan los módulos (DIP/LSP en acción):
 * cada módulo recibe sus dependencias y no conoce a los demás.
 * La comunicación cruzada pasa por el EventBus (bajo acoplamiento).
 */
import { EventBus, Events } from "./core/event-bus.js";
import { ThemeManager } from "./modules/theme.js";
import { NavController } from "./modules/nav.js";
import { MobileMenu } from "./modules/menu.js";
import { RevealController } from "./modules/reveal.js";
import { CounterAnimator } from "./modules/counters.js";
import { ScrollSpy } from "./modules/scrollspy.js";
import { Toast } from "./modules/toast.js";
import { ContactForm } from "./modules/form.js";

const bus = new EventBus();

/* --- Infraestructura --- */
const toast = new Toast({ el: document.getElementById("toast") });
const theme = new ThemeManager({
  root: document.documentElement,
  toggle: document.getElementById("themeToggle"),
  storageKey: "dv-theme",
  bus,
});

/* --- UI --- */
const nav = new NavController({ nav: document.getElementById("nav") });
const menu = new MobileMenu({
  burger: document.getElementById("burger"),
  links: document.getElementById("navLinks"),
});
const spy = new ScrollSpy({
  links: document.querySelectorAll(".nav__link:not(.nav__link--cta)"),
  sections: document.querySelectorAll("main section[id]"),
});
const reveal = new RevealController({ selector: ".reveal" });
const counters = new CounterAnimator({ selector: "[data-count]" });
const form = new ContactForm({ form: document.getElementById("formCita"), bus });

/* --- Wiring vía bus: el formulario no conoce al Toast --- */
bus.on(Events.FORM_SUBMITTED, () => {
  toast.show("Solicitud recibida. Te confirmaremos en menos de 24 h.");
});

bus.on(Events.THEME_CHANGED, (themeName) => {
  document.body.dataset.theme = themeName; // punto de extensión futuro (p. ej. analytics)
});

/* --- Arranque --- */
theme.init();
nav.init();
menu.init();
spy.init();
reveal.init();
counters.init();
form.init();