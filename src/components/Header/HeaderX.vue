<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Cross from '@/assets/icons/cross.svg'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const sections = [
  { name: 'Главная', link: '#' },
  { name: 'Что входит', link: '#guarantees' },
  { name: 'Тарифы', link: '#price' },
  { name: 'Этапы работы', link: '#steps' },
  { name: 'Контакты', link: '#contactUs' },
]

const selector = ref(null)
const selectorIsOpen = ref(false)
const activeSection = ref('Главная')
// const numberCopied = ref(false)
const screenWidth = ref(window.innerWidth)

const openSelector_desktop = () => {
  if (selector.value.style.maxHeight) {
    selector.value.style.maxHeight = null
    selectorIsOpen.value = false
  } else {
    selector.value.style.maxHeight = `${selector.value.scrollHeight}px`
    selectorIsOpen.value = true
  }
}

const openSelector_tablet = () => {
  selectorIsOpen.value = !selectorIsOpen.value
}

const selectorHandler = () => {
  if (screenWidth.value > 768) {
    openSelector_desktop()
  } else {
    openSelector_tablet()
  }
}

const changeSection = name => {
  activeSection.value = name
  setTimeout(() => {
    selectorHandler()
  }, 300)
}

// const copyNumber = () => {
//   numberCopied.value = true
//   navigator.clipboard.writeText('+7 775 221 4996')
//   setTimeout(() => {
//     numberCopied.value = false
//   }, 1000)
// }

function updateScreenWidth() {
  screenWidth.value = window.innerWidth
}

onMounted(() => {
  window.addEventListener('resize', updateScreenWidth)
  gsap.from('.header', {
    opacity: 0,
    filter: 'blur(10px',
    y: -100,
    duration: 2,
  })
})

onUnmounted(() => {
  window.removeEventListener('resize', updateScreenWidth)
})
</script>

<template>
  <header v-if="screenWidth > 768" class="header desktop">
    <div class="container">
      <a href="#" class="header__home">GamechangerWeb</a>
      <div class="header__selector" :class="{ active: selectorIsOpen }">
        <button
          class="header__burger"
          :class="{ active: selectorIsOpen }"
          @click="selectorHandler"
        >
          <p>
            {{ activeSection }}
          </p>
          <div class="header__burger__wrapper">
            <span class="header__burger--top"></span>
            <span class="header__burger--center"></span>
            <span class="header__burger--bottom"></span>
            <Cross />
          </div>
        </button>
        <ul
          ref="selector"
          class="header__selector__list"
          :class="{ active: selectorIsOpen }"
        >
          <li
            v-for="section in sections"
            :key="section.name"
            class="header__selector__item"
            :class="{ active: activeSection === section.name }"
            @click="changeSection(section.name)"
          >
            <a :href="section.link">{{ section.name }}</a>
          </li>
        </ul>
      </div>
      <a
        href="#"
        onclick="window.open('https://wa.me/77752214996?text=Здравствуйте%2C+пишу+на+счет+сайта', '_blank')"
        class="header__number"
      >
        +7 775 221 4996
      </a>
    </div>
  </header>

  <header v-else class="header mobile">
    <div class="container">
      <a href="#" class="header__home">GamechangerWeb</a>

      <button
        class="header__burger"
        :class="{ active: selectorIsOpen }"
        @click="selectorHandler"
      >
        <div class="header__burger__wrapper">
          <span class="header__burger--top"></span>
          <span class="header__burger--center"></span>
          <span class="header__burger--bottom"></span>
          <Cross />
        </div>
      </button>

      <div class="header__selector" :class="{ active: selectorIsOpen }">
        <ul ref="selector" class="header__selector__list">
          <li
            v-for="section in sections"
            :key="section.name"
            class="header__selector__item"
            :class="{ active: activeSection === section.name }"
            @click="changeSection(section.name)"
          >
            <a :href="section.link">{{ section.name }}</a>
          </li>
          <li>
            <a
              href="#"
              onclick="window.open('https://wa.me/77752214996?text=Здравствуйте%2C+пишу+на+счет+сайта', '_blank')"
              class="header__number"
            >
              +7 775 221 4996
            </a>
          </li>
        </ul>
      </div>

      <span
        class="wave"
        :class="{ active: selectorIsOpen }"
        @click="selectorHandler"
      >
      </span>

      <!-- <svg class="wave" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
        <circle
          :class="{ 'wave--animate': selectorIsOpen }"
          cx="15"
          cy="-10"
          :r="waveRadius"
          @click="selectorHandler"
        />
      </svg> -->
    </div>
  </header>
</template>

<style scoped>
@import "./header.scss"
</style>
