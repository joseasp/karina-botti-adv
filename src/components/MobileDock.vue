<script setup>
import data from "../content/data.json";
const wa = `https://wa.me/${data.contato.whatsapp.replace("+", "")}`;
</script>

<template>
  <div class="fixed bottom-3 inset-x-0 mx-auto w-fit md:hidden z-40">
    <a
      :href="wa"
      class="flex items-center gap-2 rounded-full bg-brand-burgundy px-5 py-3 text-white shadow-soft border border-brand-gold/25"
      target="_blank"
      rel="noopener"
      aria-label="Falar no WhatsApp"
    >
      <span class="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor">
          <path
            d="M12 2a9.93 9.93 0 0 0-8.45 15.1L2 22l4.99-1.54A10 10 0 1 0 12 2Zm5.36 14.26c-.23.64-1.16 1.18-1.72 1.23-.44.04-1 .05-1.62-.1a13.55 13.55 0 0 1-2.32-.82 10.26 10.26 0 0 1-4.8-4.57c-.23-.39-.92-1.8-.92-3.36s.58-2.38.79-2.71.47-.4.62-.4c.16 0 .31 0 .44.01.14.01.33-.05.52.39.23.53.75 1.83.81 1.96s.08.27 0 .43-.12.26-.24.4-.25.29-.36.39c-.12.12-.24.25-.1.49s.62 1.02 1.34 1.65 1.56 1.19 1.8 1.33.39.1.52-.05.6-.69.76-.93.33-.19.55-.11 1.43.67 1.67.78.41.18.47.27a4.1 4.1 0 0 1-.26 1.48Z"
          />
        </svg>
      </span>
      <span class="font-medium tracking-wide">WhatsApp</span>
    </a>
  </div>
</template>
