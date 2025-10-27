<script setup>
import Navbar from "./components/Navbar.vue";
import Hero from "./components/Hero.vue";
import Areas from "./components/Areas.vue";
import Experiencia from "./components/Experiencia.vue";
import Sobre from "./components/Sobre.vue";
import Contato from "./components/Contato.vue";
import Footer from "./components/Footer.vue";
import MobileDock from "./components/MobileDock.vue";
import BackToTop from "./components/BackToTop.vue";
</script>

<template>
  <Navbar />
  <main id="conteudo" class="font-['InterVariable']">
    <Hero />
    <Areas />
    <Experiencia />
    <Sobre />
    <Contato />
    <Footer />
  </main>
  <MobileDock />
  <BackToTop />
</template>
