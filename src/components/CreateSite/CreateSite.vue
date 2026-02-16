<script setup>
import { onMounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  gsap.from('.createSite__h2', {
    opacity: 0,
    filter: 'blur(10px)',
    x: -200,
    scrollTrigger: '.createSite__h2',
    duration: 1,
  })
  gsap.from('.createSite__btn', {
    opacity: 0,
    x: 200,
    scrollTrigger: '.createSite__h2',

    duration: 1,
  })
})
</script>

<template>
  <div class="createSite" id="createSite">
    <div class="container">
      <h2 class="createSite__h2">
        <span> Обычные сайты — это не про вас. </span>
        Создайте сайт, <br />
        который действительно <br />
        отражает ваш бизнес
      </h2>
      <a href="#form" class="createSite__btn">
        Заказать
        <img
          src="/assets/images/circle-arrow.png"
          alt="circle-arrow png icon"
        />
      </a>
    </div>
  </div>
</template>

<style scoped>
@import "./createsite.scss"
</style>
