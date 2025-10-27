import { onMounted } from "vue";
import { gsap, ScrollTrigger } from "@/plugins/gsap";

export function useScrollReveal() {
  onMounted(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    document.querySelectorAll(".reveal").forEach((el) => {
      gsap.from(el, {
        y: 18,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 80%" }
      });
    });
  });
}
