<template>
  <div class="absolute inset-0 overflow-hidden pointer-events-none -z-10">
    <video
      v-if="useVideo"
      class="w-full h-full object-cover"
      autoplay
      muted
      loop
      playsinline
      :poster="poster"
    >
      <source :src="src" type="video/mp4" />
    </video>

    <img v-else :src="poster" alt="" class="w-full h-full object-cover" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface VideoBgProps {
  src: string
  poster?: string
  force?: boolean
}

interface ConnectionInfo {
  saveData?: boolean
  effectiveType?: string
}

const props = defineProps<VideoBgProps>()

const useVideo = ref(false)

onMounted(() => {
  const prefersReduced = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false
  const connection = navigator.connection as ConnectionInfo | undefined
  const effectiveType =
    typeof connection?.effectiveType === 'string' ? connection.effectiveType : ''
  const save =
    connection?.saveData === true ||
    effectiveType.toLowerCase().includes('2g')
  useVideo.value = props.force === true || !(prefersReduced || save)
})
</script>
