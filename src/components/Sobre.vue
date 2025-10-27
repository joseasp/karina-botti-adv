<script setup>
import data from "../content/data.json";
import { useScrollReveal } from "../composables/useScrollReveal";

useScrollReveal();
</script>

<template>
  <section id="sobre" class="py-16 bg-brand-paper/30">
    <div class="container mx-auto px-6 grid md:grid-cols-3 gap-10 items-center">
      <div class="reveal md:col-span-2">
        <h2 class="text-3xl md:text-4xl font-semibold text-brand-burgundy mb-4">Sobre</h2>
        <p class="text-brand-ink/80 leading-relaxed">{{ data.sobre.bioCurta }}</p>
      </div>
      <div class="reveal rounded-2xl border border-brand-gold/30 p-6 bg-brand-paper">
        <p class="text-sm text-brand-ink/60">Registro</p>
        <p class="text-lg font-medium">{{ data.oab }}</p>
        <p class="mt-3 text-sm text-brand-ink/60">Endereço</p>
        <p class="text-base text-brand-ink/90">{{ data.contato.endereco }}</p>
      </div>
    </div>
  </section>
</template>
