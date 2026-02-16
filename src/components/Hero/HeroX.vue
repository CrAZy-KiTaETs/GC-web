<script setup>
import CircleText from '@/assets/icons/circle-text.svg'
import Arrow from '@/assets/icons/arrow.svg'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { onMounted } from 'vue'
gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  gsap
    .timeline({ repeatDelay: 2, duration: 2 })
    .from('.hero__contact-us__text', {
      scale: 0,
      opacity: 0,
    })
    .from('.hero__contact-us__arrow', {
      scale: 0,
      opacity: 0,
    })
})
</script>

<template>
  <div class="hero" id="hero">
    <div class="container">
      <h1 class="animated-text">
        <span class="animated-word"> Разрабатываем </span>
        <br />
        <span class="animated-word"> сайты, </span>
        <span class="animated-word"> которые </span>
        <br />
        <span class="animated-word"> говорят </span>
        <span class="animated-word"> за </span>
        <span class="animated-word"> вас</span>
        <span class="animated-word">.</span>
      </h1>
      <p>
        Индивидуальный подход, эффектный <br />
        дизайн и продуманная стратегия.
      </p>
      <div class="hero__btn-wrapper">
        <a
          href="https://wa.me/77752214996?text=Здравствуйте%2C+пишу+на+счет+сайта"
          class="hero__contact-us"
          target="_blank"
        >
          <CircleText class="hero__contact-us__text" />
          <Arrow class="hero__contact-us__arrow" />
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import "./hero.scss";
.lol {
  width: 200px;
  height: 200px;
  position: fixed;
  background-color: red;
}
</style>
