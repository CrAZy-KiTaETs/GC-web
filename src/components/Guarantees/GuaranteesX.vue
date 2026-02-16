<script setup>
// import Arrow from '@/assets/icons/arrow-right.svg'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/all'
// import { onMounted } from 'vue'
const items = [
  'Исследование целевой аудитории',
  'Интуитивная структура и удобная навигация',
  'Привлекательный и уникальный дизайн',
  'Качественные, продающие текста',
  'Базовая SEO-оптимизация',
  'Оптимизация скорости загрузки',
  'Адаптивность для мобильных устройств',
  'Настройка аналитики и рекламных инструментов',
  'Высокий уровень безопасности и защиты данных',
]

// onMounted(() => {
//   if (window.innerWidth <= 960) {
//     gsap.utils.toArray('.guarantees__item').forEach(el => {
//       ScrollTrigger.create({
//         trigger: el,
//         start: 'top 50%',
//         end: 'bottom 51%',
//         onEnter: () => el.classList.add('active'),
//         onLeave: () => el.classList.remove('active'),
//         onEnterBack: () => el.classList.add('active'),
//         onLeaveBack: () => el.classList.remove('active'),
//       })
//     })
//   }
// })
</script>

<template>
  <div class="guarantees section" id="guarantees">
    <h2 class="guarantees__h2 guarantees__h2--pc">
      <div class="container animated-text">
        <span class="animated-word">Обгоните </span>
        <span class="animated-word">своих</span>
        <br />
        <span class="animated-word">ключевых </span>
        <span class="animated-word">конкурентов</span>
      </div>
    </h2>

    <h2 class="guarantees__h2 guarantees__h2--mobile">
      <div class="container">Вы получите</div>
    </h2>
    <ul class="guarantees__list">
      <li class="guarantees__item" v-for="(item, index) in items" :key="index">
        <div class="container">
          <p>{{ item }}</p>
          <div class="guarantees__carousel">
            <div class="guarantees__carousel__wrapper">
              <span
                class="guarantees__carousel__item"
                v-for="n in 2"
                :key="item + n"
              >
                {{ item }}
                <img
                  class="guarantees__carousel__arrow"
                  src="../../../public/assets/images/arroy_right.png"
                  alt="arrow png"
                />
              </span>
              <span
                class="guarantees__carousel__item"
                v-for="n in 2"
                :key="item + n"
              >
                {{ item }}
                <img
                  class="guarantees__carousel__arrow"
                  src="../../../public/assets/images/arroy_right.png"
                  alt="arrow png"
                />
              </span>
            </div>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>
<style>
@import "./guarantees.scss";
</style>
