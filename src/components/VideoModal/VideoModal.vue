<script setup>
import { onMounted, ref } from 'vue'

const ready = ref(false)
const video = ref(null)
const startRender = ref(false)

onMounted(() => {
  setTimeout(() => {
    startRender.value = true
  }, 5000)
  setTimeout(() => {
    ready.value = true
  }, 6000)
})

const closeVideo = () => {
  ready.value = false
  video.value.pause()
}
</script>

<template>
  <div v-if="startRender" class="video-modal" :class="{ active: ready }">
    <img
      :src="'/assets/icons/cross.svg'"
      alt="close video"
      @click="closeVideo"
    />
    <video ref="video" autoPlay muted playsInline controls loop>
      <source src="/assets/videos/Hello.mp4" type="video/mp4" />
    </video>
  </div>
</template>

<style scoped>
@import "./videoModal.scss";
</style>
