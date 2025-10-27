import { createApp } from "vue";
import App from "./App.vue";
import "./styles/tailwind.css";

/* fontes locais */
import "@fontsource/inter/variable.css";
import "@fontsource/cormorant-garamond/600.css";

import Lenis from "@studio-freight/lenis";

/* monta app */
createApp(App).mount("#app");

/* scroll suave (respeita prefers-reduced-motion) */
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduce) {
  const lenis = new Lenis({ duration: 1.1 });
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}
