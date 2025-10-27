<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
const show = ref(false);
function onScroll(){ show.value = window.scrollY > 400; }
function goTop(){ window.scrollTo({ top:0, behavior:'smooth' }); }
onMounted(()=> { window.addEventListener('scroll', onScroll, { passive:true }); onScroll(); });
onBeforeUnmount(()=> window.removeEventListener('scroll', onScroll));
</script>

<template>
  <button v-show="show"
          @click="goTop"
          class="fixed bottom-5 right-5 md:bottom-8 md:right-8 rounded-full h-11 w-11 grid place-items-center
                 bg-brand-burgundy text-white shadow-soft hover:opacity-95"
          aria-label="Voltar ao topo">↑</button>
</template>
