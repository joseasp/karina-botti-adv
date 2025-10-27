<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";

const open = ref(false);
const scrolled = ref(false);
const active = ref("#topo");
const logoHeader = "/images/logoheader.png";

const links = [
  { href: "#areas", label: "Áreas" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" }
] as const;

function toggle() {
  open.value = !open.value;
}
function close() {
  open.value = false;
}

function onScroll() {
  scrolled.value = window.scrollY > 8;
}

let observer: IntersectionObserver | undefined;

onMounted(() => {
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const ids = ["#areas", "#experiencia", "#sobre", "#contato"];
  observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) active.value = `#${entry.target.id}`;
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
  );

  ids.forEach(sel => {
    const el = document.querySelector(sel);
    if (el) observer?.observe(el);
  });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  observer?.disconnect();
});
</script>

<template>
  <header
    :class="[
      'sticky top-0 z-50 transition',
      scrolled ? 'bg-[#3B1515]/95 shadow-lg backdrop-blur' : 'bg-[#451919]'
    ]"
    role="banner"
    aria-label="Barra de navegação"
  >
    <nav
      class="container mx-auto safe-padding h-18 md:h-20 flex items-center justify-between gap-6 py-3 md:py-4"
      role="navigation"
    >
      <a href="#topo" class="flex items-center" aria-label="Ir para o topo">
        <img
          :src="logoHeader"
          alt="Karina Botti Advocacia"
          class="h-11 w-auto object-contain drop-shadow md:h-14"
        />
      </a>

      <ul class="hidden md:flex items-center gap-9 lg:gap-12">
        <li v-for="link in links" :key="link.href">
          <a
            :href="link.href"
            :class="[
              'text-[0.95rem] lg:text-base tracking-[0.08em] uppercase transition-colors',
              active === link.href
                ? 'text-white font-semibold'
                : 'text-white/75 hover:text-white'
            ]"
          >
            {{ link.label }}
          </a>
        </li>
        <li>
          <a
            :href="'https://wa.me/5533998169207'"
            class="px-5 py-2.5 rounded-full bg-brand-gold text-brand-wine shadow-soft text-sm font-medium hover:bg-brand-sand transition"
            aria-label="Abrir WhatsApp"
          >
            WhatsApp
          </a>
        </li>
      </ul>

      <button
        class="md:hidden p-2.5 rounded-lg border border-white/30 text-white"
        @click="toggle"
        :aria-expanded="open"
        aria-controls="menu-mobile"
        aria-label="Abrir menu"
      >
        ☰
      </button>
    </nav>

    <div
      v-show="open"
      id="menu-mobile"
      class="md:hidden border-t border-brand-gold/20 bg-brand-paper shadow-inner"
    >
      <ul class="container mx-auto px-6 py-4 space-y-3 text-base">
        <li v-for="link in links" :key="link.href">
          <a :href="link.href" class="block py-2" @click="close">
            {{ link.label }}
          </a>
        </li>
        <li>
          <a
            :href="'https://wa.me/5533998169207'"
            class="inline-flex items-center px-4 py-2 rounded-xl bg-brand-burgundy text-white shadow-soft"
            @click="close"
          >
            WhatsApp
          </a>
        </li>
      </ul>
    </div>
  </header>
</template>
