<script setup>
import { onMounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  gsap.from('.contactUs__h2', {
    opacity: 0,
    filter: 'blur(10px)',
    y: 100,
    scrollTrigger: '.contactUs__h2',
    duration: 1,
  })
  gsap.from('.contactUs__btn', {
    opacity: 0,
    x: 500,
    scrollTrigger: {
      trigger: '.contactUs__h2',
      start: 'top 60%',
    },
    duration: 1,
  })
})
</script>

<template>
  <div class="contactUs" id="contactUs">
    <div class="container">
      <div class="contactUs__card">
        <div class="contactUs__carousel">
          <div class="contactUs__carousel__wrapper">
            <div class="contactUs__carousel__item" v-for="i in 6" :key="i">
              <span>Связаться с нами</span>
              <span class="contactUs__carousel__item--line"></span>
            </div>
          </div>
        </div>
        <div class="contactUs__main">
          <a href="https://www.instagram.com/gamechanger_kz" target="_blank"
            >Instagram</a
          >
          <a href="mailto:Gamechangerkz2023@mail.ru" target="_blank">Email</a>
          <a
            href="https://wa.me/77752214996?text=Здравствуйте+хочу+заказать+сайт"
            target="_blank"
            >WhatsApp</a
          >
          <span>Алалыкина 12</span>
          <span>230940024402</span>
          <a href="#form" class="contactUs__main__btn">
            Связаться с нами
            <img
              src="/assets/images/circle-arrow.png"
              alt="circle-arrow png icon"
            />
          </a>
        </div>

        <a href="#" class="contactUs__footer">GameChangerWeb</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import "./contactUs.scss"
</style>
