<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from "vue";

const props = defineProps<{
  src: string;
  speed?: number;
  loop?: boolean;
  autoplay?: boolean;
}>();

const box = ref<HTMLDivElement | null>(null);
let anim: any = null;
let observer: IntersectionObserver | null = null;
let reduceMotion = false;

const destroy = () => {
  try {
    observer?.disconnect();
    observer = null;
    anim?.destroy?.();
    anim = null;
  } catch {
    /* noop */
  }
};

onMounted(async () => {
  const el = box.value;
  if (!el) return;
  try {
    reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { default: lottie } = await import("lottie-web");
    anim = lottie.loadAnimation({
      container: el,
      renderer: "svg",
      loop: props.loop ?? true,
      autoplay: (props.autoplay ?? true) && !reduceMotion,
      path: props.src
    });
    anim.setSpeed?.(props.speed ?? 1);

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!anim) return;
          if (entry.isIntersecting) {
            if (!(props.autoplay === false || reduceMotion)) {
              anim.play();
            }
          } else {
            anim.pause?.();
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(el);

    if (reduceMotion) {
      anim.pause?.();
    }
  } catch (error) {
    console.error("[LottieBg] Failed to initialise animation:", error);
  }
});

onBeforeUnmount(() => destroy());
</script>

<template>
  <div ref="box" class="pointer-events-none w-full h-full"></div>
</template>
