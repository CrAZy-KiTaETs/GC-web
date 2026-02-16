<script setup>
import { onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  gsap.from('.workSpace__p', {
    opacity: 0,
    filter: 'blur(10px)',
    y: 100,
    scrollTrigger: '.workSpace__h2',
    duration: 1,
    delay: 1.5,
  })

  gsap.from('.workSpace__btn', {
    opacity: 0,
    filter: 'blur(10px)',
    y: 100,
    scrollTrigger: '.workSpace__h2',
    duration: 1,
    delay: 2,
  })

  // if (window.innerWidth < 1440) {
  //   gsap.to('.header', {
  //     opacity: 1,
  //     y: 0,
  //     scrollTrigger: '.workSpace__h2',
  //     duration: 0.5,
  //   })
  // }
})
</script>

<template>
  <div class="workSpace" id="workSpace">
    <div class="container">
      <div class="workSpace__card">
        <h2 class="workSpace__h2 animated-text">
          <span class="animated-word">Предоставим </span>
          <span class="animated-word">доступ </span>
          <span class="animated-word">к </span>
          <span class="animated-word">нашему </span>
          <span class="animated-word">рабочему </span>
          <span class="animated-word">пространству </span>
          <span class="animated-word">для </span>
          <span class="animated-word">наблюдения </span>
          <span class="animated-word">за </span>
          <span class="animated-word">ходом </span>
          <span class="animated-word">работ</span>
        </h2>
        <p class="workSpace__p">
          Мы понимаем ваши переживания — поэтому с нами вы всегда видите, как
          идет работа, и уверены, что проект будет завершен вовремя.
        </p>
        <a href="#form" class="workSpace__btn">
          Заказать
          <img
            src="/assets/images/circle-arrow.png"
            alt="circle-arrow png icon"
          />
        </a>
      </div>
    </div>
    <!-- <img src="/assets/images/header.png" alt="" srcset="" /> -->
  </div>
</template>

<style scoped>
@import "./workSpace.scss";
</style>
