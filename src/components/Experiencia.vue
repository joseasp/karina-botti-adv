<script setup>
import data from "../content/data.json";
import { useScrollReveal } from "../composables/useScrollReveal";

useScrollReveal();
</script>

<template>
  <section id="experiencia" class="py-16 bg-brand-sand">
    <div class="container mx-auto px-6">
      <h2 class="reveal text-3xl md:text-4xl font-semibold text-brand-burgundy mb-6">
        Experiência com o Poder Público
      </h2>
      <p class="reveal text-brand-ink/80 text-[17px] leading-7 max-w-4xl mb-6">{{ data.experienciaTexto }}</p>
      <ul class="reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <li v-for="(e,i) in data.experiencia" :key="i"
            class="rounded-2xl border border-brand-gold/30 bg-brand-paper p-4 flex items-center gap-3">
          <img v-if="e.logo" :src="e.logo" alt="" class="h-8 w-8 object-contain" loading="lazy">
          <div v-else class="h-8 w-8 rounded-full bg-brand-burgundy/10 grid place-items-center text-brand-burgundy">
            {{ e.nome.split('/')[0].slice(0,1) }}
          </div>
          <span class="text-brand-ink">{{ e.tipo }} - {{ e.nome }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
