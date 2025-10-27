<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import data from "../content/data.json";
import VideoBg from "./VideoBg.vue";

gsap.registerPlugin(ScrollTrigger);

const portraitEl = ref<HTMLElement | null>(null);
const headingEl = ref<HTMLElement | null>(null);
const leadEl = ref<HTMLElement | null>(null);
const ctaEl = ref<HTMLElement | null>(null);
const animations: gsap.core.Tween[] = [];
const mm = gsap.matchMedia();

const telefoneRaw = data.contato?.telefoneE164 ?? data.contato?.whatsapp ?? "";
const whatsappNumber = telefoneRaw.replace(/\D/g, "");
const whatsappHref = whatsappNumber ? `https://wa.me/${whatsappNumber}` : "#contato";
const ctaLabel = data.hero?.ctaWhatsApp ?? "Falar no WhatsApp";

const headlineText = data.hero?.headline ?? "Advocacia e Assessoria Jurídica";
const headlineHtml = headlineText.replace(
  / e /i,
  ' e<br class="hidden md:block" /> '
);

const leadText =
  data.hero?.subheadline ??
  "Atuação técnica em Administração Pública, contencioso cível e criminal, redação legislativa e processos administrativos para Prefeituras, Câmaras e cidadãos.";

onMounted(() => {
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    if (headingEl.value) {
      animations.push(
        gsap.from(headingEl.value, {
          opacity: 0,
          y: 20,
          duration: 0.6,
          ease: "power3.out",
        })
      );
    }

    if (leadEl.value) {
      animations.push(
        gsap.from(leadEl.value, {
          opacity: 0,
          y: 24,
          duration: 0.6,
          delay: 0.08,
          ease: "power3.out",
        })
      );
    }

    if (ctaEl.value) {
      animations.push(
        gsap.from(ctaEl.value, {
          opacity: 0,
          y: 28,
          duration: 0.6,
          delay: 0.16,
          ease: "power3.out",
        })
      );
    }

    if (portraitEl.value) {
      animations.push(
        gsap.to(portraitEl.value, {
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: portraitEl.value,
            start: "top+=35% bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        })
      );
    }
  });
});

onBeforeUnmount(() => {
  animations.forEach((tween) => tween.kill());
  mm.revert();
  ScrollTrigger.getAll().forEach((st) => st.kill());
});
</script>

<template>
  <section id="topo" class="relative overflow-hidden">
    <VideoBg
      class="absolute inset-0 -z-10"
      src="/backgrounds/hero-21x9.mp4"
      poster="/backgrounds/hero-21x9-poster.jpg"
      :force="true"
    />
    <!-- TODO: remove :force="true" after validating autoplay -->

    <div class="hero-row">
      <div
        class="container mx-auto max-w-[1080px] px-6 sm:px-8 lg:px-10 py-14 md:py-16 flex flex-col md:flex-row items-center md:items-stretch justify-between gap-8 md:gap-12"
      >
        <div class="w-full md:w-7/12 lg:w-3/5 flex flex-col justify-center z-10 md:pr-8">
          <h1 ref="headingEl" class="hero-title" v-html="headlineHtml"></h1>
          <p ref="leadEl" class="hero-lead">
            {{ leadText }}
          </p>
          <div class="mt-5 md:mt-6">
            <a ref="ctaEl" class="btn-primary" :href="whatsappHref" rel="noopener">
              {{ ctaLabel }}
            </a>
          </div>
        </div>

        <figure
          ref="portraitEl"
          class="hero-portrait w-full md:w-5/12 lg:w-2/5 md:mt-4"
        >
          <img
            src="/images/karina-1080x1920.png"
            alt="Karina Botti"
            class="portrait-img"
            loading="eager"
            decoding="async"
          />
        </figure>
      </div>
    </div>

    <div class="hero-separator" />
  </section>
</template>
