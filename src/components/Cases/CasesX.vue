<script setup>
import ButtonX from '@/ui/Button/ButtonX.vue'
import { onMounted, ref } from 'vue'
const selectedCase = ref(0)
const isOpen = ref(false)
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const cases = [
  {
    title: 'Ai Consult',
    description: 'Консультации юр.лиц',
    img: '/assets/images/logotypes/ai.png',
    inProcess: false,
    info: {
      sphere: 'Юридические консультации для бизнеса',
      type: 'Корпоративный сайт с услугами',
      price: '',
      img: '/assets/images/workSpace.png',
      task: 'Разработка сайта для компании, предоставляющей юридические консультации: создание удобного и профессионального онлайн-пространства для взаимодействия с клиентами и презентации услуг.',
      results:
        'Готовый сайт с четкой структурой, современным дизайном, акцентом на экспертность и функционалом для упрощения запросов от юридических лиц.',
    },
  },
  {
    title: 'Gamechanger',
    description: 'Автоматизация',
    img: '/assets/images/logotypes/gc.png',
    inProcess: false,
    info: {
      sphere: 'автоматизация',
      type: 'корпоративный',
      price: '',
      bigImg: '',
      task: 'Создание корпоративного сайта для привлечения лидов из B2B сегмента. Знакомство пользователей с Bitrix24 и продажа услуг по автоматизации бизнеса.',
      results:
        'После запуска сайта привлекли 17 лидов за первые 5 дней в достаточно сложной с точки зрения SEO нише. Оптимизировали скорость сайта, даже при наличии внутри 3D-фигур и высококачественных видео.',
    },
  },
  {
    title: 'Howe Medical',
    description: 'Каталог одежды',
    img: '/assets/images/logotypes/howe.png',
    inProcess: true,
    info: {
      sphere: 'Интернет-продажи',
      type: 'интернет-магазин',
      price: '',
      bigImg: '',
      task: 'В разработке',
      results: '',
    },
  },
  // {
  //   title: 'AI Consult',
  //   description: 'Кредитование и банковские гарантии',
  //   img: '',
  //   inProcess: true,
  //   info: {
  //     sphere: 'Консультации юр.лиц',
  //     type: 'корпоративный сайт с услугами',
  //     price: '',
  //     bigImg: '',
  //     task: '',
  //     results: '',
  //   },
  // },

  // {
  //   title: '',
  //   description: '',
  //   img: '',
  //   info: {
  //     sphere: '',
  //     type: '',
  //     price: '',
  //     bigImg: '',
  //     task: '',
  //     results: '',
  //   },
  // },
  // {
  //   title: '',
  //   description: '',
  //   img: '',
  //   info: {
  //     sphere: '',
  //     type: '',
  //     price: '',
  //     bigImg: '',
  //     task: '',
  //     results: '',
  //   },
  // },
]

const openCase = index => {
  selectedCase.value = index
  isOpen.value = true
}

const closeCase = () => {
  isOpen.value = false
  const element = document.getElementById('price')
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

onMounted(() => {
  gsap.utils.toArray('.cases__card').forEach((el, index) => {
    gsap.from(el, {
      opacity: 0,
      y: 100,
      filter: 'blur(10px)',
      scrollTrigger: {
        trigger: '.cases__list',
        start: 'top 40%',
      },
      duration: 1,
      delay: `0.${index - 1}`,
    })
  })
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
  <div class="cases" id="cases">
    <div class="container">
      <h2 class="animated-text">
        <span class="animated-word">Реализованные </span>
        <span class="animated-word">кейсы </span>
        <span class="animated-word">за </span>
        <span class="animated-word">2025г</span>
      </h2>
      <ul class="cases__list">
        <li class="cases__card" v-for="(item, index) in cases" :key="index">
          <h3>{{ item.title }}</h3>
          <ButtonX :text="item.description" @click="openCase(index)" />
          <img class="cases__card__bg-img" :src="item.img" :alt="item.title" />
        </li>
      </ul>
    </div>
    <div
      class="popup cases__popup"
      data-lenis-prevent="true"
      :class="{ active: isOpen }"
    >
      <div class="cases__popup__wrapper">
        <h4>{{ cases[selectedCase].title }}</h4>
        <div class="cases__popup__header">
          <p>
            <span>Сфера</span>
            {{ cases[selectedCase].info.sphere }}
          </p>
          <p>
            <span>Тип сайта</span>
            {{ cases[selectedCase].info.type }}
          </p>
        </div>
        <div class="cases__popup__img-wrapper">
          <div class="cases__popup__img-wrapper-bg"></div>
          <div class="cases__popup__img-wrapper-front"></div>
          <img
            :src="cases[selectedCase].img"
            :alt="cases[selectedCase].title"
          />
        </div>
        <h4 v-if="cases[selectedCase].inProcess">В разработке</h4>
        <template v-else>
          <h4>Задача</h4>
          <p class="cases__popup__text">{{ cases[selectedCase].info.task }}</p>
          <h4>Результаты</h4>
          <p class="cases__popup__text">
            {{ cases[selectedCase].info.results }}
          </p>
          <ButtonX text="Связаться с нами" @click="closeCase" />
        </template>
        <img
          src="/public/assets/images/close.png"
          class="cases__popup__close"
          alt="Закрыть окно"
          @click="isOpen = false"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
@import "./cases.scss"
</style>
