<script setup>
import gsap from 'gsap'
import { onMounted } from 'vue'
import ScrollTrigger from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  gsap.from('.team__text', {
    opacity: 0,
    filter: 'blur(10px)',
    y: 100,

    scrollTrigger: {
      trigger: '.team__wrapper',
      start: 'top 80%',
    },
    duration: 1,
  })

  gsap.from('.team__button', {
    opacity: 0,
    y: 100,

    scrollTrigger: {
      trigger: '.team__wrapper',
      start: 'top 80%',
    },
    delay: 0.5,
    duration: 1,
  })
})
</script>

<template>
  <div class="team" id="team">
    <div class="container">
      <h2 class="animated-text">
        <span class="animated-word"> Наша </span>
        <span class="animated-word"> команда </span>
        <span class="animated-word"> создает </span>
        <span class="animated-word"> сайты </span>
        <span class="animated-word"> с </span>
        <span class="animated-word"> нуля, </span>
        <span class="animated-word"> избегая </span>
        <span class="animated-word"> шаблонов </span>
        <span class="animated-word"> и </span>
        <span class="animated-word"> конструкторов</span>
        <span class="animated-word">. </span>
      </h2>

      <div class="team__wrapper">
        <!-- <p class="team__text">
          <span
            ><i></i>Каждый элемент, от дизайна до технической реализации</span
          >, разработан специально для вас. Мы верим, что Ваш бизнес уникален, и
          поэтому заслуживает индивидуального подхода.
        </p> -->
        <p class="team__text">
          <i></i>Каждый элемент, от дизайна до технической реализации,
          разработан специально для вас. Мы верим, что Ваш бизнес уникален, и
          поэтому заслуживает индивидуального подхода.
        </p>
        <a href="#form" class="team__button">
          Связаться с нами
          <img
            src="/assets/images/circle-arrow.png"
            alt="circle-arrow png icon"
          />
        </a>
      </div>
      <!-- <img src="/assets/images/header.png" class="img" alt="" /> -->
    </div>
  </div>
</template>

<style scoped>
@import "./team.scss"
</style>
