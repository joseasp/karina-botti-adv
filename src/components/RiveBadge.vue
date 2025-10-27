<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from "vue";

const props = defineProps<{
  src: string;
  artboard?: string;
  stateMachine?: string;
}>();

const canvas = ref<HTMLCanvasElement | null>(null);

let riveInstance: any = null;
let intersectionObserver: IntersectionObserver | null = null;
let resizeHandler: (() => void) | null = null;
let pointerHandler: ((event: MouseEvent) => void) | null = null;
let leaveHandler: (() => void) | null = null;
let reduceMotion = false;

const cleanup = () => {
  try {
    intersectionObserver?.disconnect();
    intersectionObserver = null;
    if (resizeHandler) {
      window.removeEventListener("resize", resizeHandler);
      resizeHandler = null;
    }
    const el = canvas.value;
    if (el && pointerHandler) {
      el.removeEventListener("mousemove", pointerHandler);
      pointerHandler = null;
    }
    if (el && leaveHandler) {
      el.removeEventListener("mouseleave", leaveHandler);
      leaveHandler = null;
    }
    riveInstance?.cleanup?.();
    riveInstance = null;
  } catch {
    /* noop */
  }
};

onMounted(async () => {
  const el = canvas.value;
  if (!el) return;

  try {
    reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mod = await import("@rive-app/canvas");
    const { Rive, Layout, Fit, Alignment } = mod;

    const resize = () => {
      if (!el || !riveInstance) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = el.getBoundingClientRect();
      el.width = rect.width * dpr;
      el.height = rect.height * dpr;
      riveInstance.resizeDrawingSurfaceToCanvas();
    };

    const stateMachines = props.stateMachine ? [props.stateMachine] : undefined;

    riveInstance = new Rive({
      src: props.src,
      canvas: el,
      autoplay: !reduceMotion,
      artboard: props.artboard,
      stateMachines,
      layout: new Layout({ fit: Fit.Contain, alignment: Alignment.Center }),
      onLoad: () => {
        resize();
        if (reduceMotion) {
          riveInstance?.pause?.();
        }
      }
    });

    resizeHandler = resize;
    window.addEventListener("resize", resize);

    intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!riveInstance) return;
          if (entry.isIntersecting) {
            if (!reduceMotion) {
              riveInstance.play?.();
            }
          } else {
            riveInstance.pause?.();
          }
        });
      },
      { threshold: 0.1 }
    );
    intersectionObserver.observe(el);

    if (!reduceMotion && stateMachines?.length) {
      const stateMachineName = stateMachines[0];
      pointerHandler = (event: MouseEvent) => {
        if (!riveInstance || !stateMachineName) return;
        const rect = el.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const inputs = riveInstance.stateMachineInputs?.(stateMachineName) || [];
        const setValue = (namePart: string, value: number | boolean) => {
          const input = inputs.find((i: any) =>
            typeof i.name === "string" && i.name.toLowerCase().includes(namePart)
          );
          if (input) input.value = value;
        };
        setValue("x", x);
        setValue("y", y);
        setValue("hover", true);
      };
      leaveHandler = () => {
        if (!riveInstance || !stateMachineName) return;
        const inputs = riveInstance.stateMachineInputs?.(stateMachineName) || [];
        const hover = inputs.find(
          (i: any) => typeof i.name === "string" && i.name.toLowerCase().includes("hover")
        );
        if (hover) hover.value = false;
      };
      el.addEventListener("mousemove", pointerHandler);
      el.addEventListener("mouseleave", leaveHandler);
    }
  } catch (error) {
    console.error("[RiveBadge] Failed to initialise animation:", error);
  }
});

onBeforeUnmount(() => cleanup());
</script>

<template>
  <canvas ref="canvas" class="w-24 h-24"></canvas>
</template>
