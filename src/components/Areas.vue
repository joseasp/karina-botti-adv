<script setup>
import data from "../content/data.json";
import { useScrollReveal } from "../composables/useScrollReveal";

useScrollReveal();
</script>

<template>
  <section id="areas" class="py-16 bg-brand-paper/40">
    <div class="container mx-auto px-6">
      <h2 class="reveal text-3xl md:text-4xl font-semibold text-brand-burgundy mb-10">Áreas de atuação</h2>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        <article
          v-for="(it, idx) in data.areas"
          :key="idx"
          class="reveal rounded-2xl bg-brand-paper p-6 shadow-soft border border-brand-gold/25 transition-transform hover:-translate-y-0.5"
        >
          <h3 class="text-xl font-medium text-brand-burgundy mb-2">{{ it.titulo }}</h3>
          <p class="text-brand-ink/80">{{ it.descricao }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
