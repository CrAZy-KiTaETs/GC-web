<script setup>
import { onMounted, ref, watch } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const stepsText = [
  {
    title: 'Исследуем ваших потребителей',
    text: 'Мы анализируем ваших клиентов, чтобы строить структуру и тексты, которые действительно резонируют. Такой подход создаёт сайт, вызывающий доверие и привлекающий нужных людей.',
  },
  {
    title: 'Черновые варианты сайта',
    text: 'Разрабатываем черновые макеты, чтобы вы наглядно видели расположение ключевых элементов. Это помогает выбрать оптимальный вариант для вашего бизнеса.',
  },
  {
    title: 'Написание текстов',
    text: 'Тексты раскрывают уникальность вашего продукта. Мы создаём их продающими и эмоциональными, чтобы клиенты видели настоящую ценность предложения.',
  },
  {
    title: 'Базовая SEO-оптимизация',
    text: 'Сайт будет виден для поисковых систем с первого дня. Мы оптимизируем главные элементы, чтобы вы могли быстро занять своё место в поиске и привлекать органический трафик.',
  },
  {
    title: 'Подключение аналитики и рекламы',
    text: 'Настраиваем аналитические и рекламные инструменты, чтобы вы всегда знали, как сайт работает на ваши цели. Это помогает контролировать эффективность и управлять продвижением.',
  },
  {
    title: 'Техническое сопровождение',
    text: 'В течение первых 14 дней после сдачи сайта обеспечим полное и техническое сопровождение.',
  },
]

const activeCard = ref(-1)

onMounted(() => {
  gsap.from('.steps__h2', {
    opacity: 0,
    filter: 'blur(100px)',
    y: 100,
    scrollTrigger: '.steps__h2',
    duration: 1,
  })

  if (window.innerWidth < 1440) {
    gsap.fromTo(
      '.header',
      { opacity: 1, y: 0 },
      {
        y: -100,
        duration: 0.5,
        scrollTrigger: {
          trigger: '.steps',
          start: 'top 100px',

          end: 'bottom 100px',
          onEnter: () =>
            gsap.to('.header', {
              y: -100,
              duration: 0.5,
            }),
          onLeaveBack: () =>
            gsap.to('.header', {
              opacity: 1,
              y: 0,
              duration: 0.5,
            }),
        },
      },
    )
  }
  gsap.timeline({
    scrollTrigger: {
      trigger: '.steps__container',
      start: `top ${window.innerWidth >= 1440 ? 50 : 0}px`,
      end: '+=600%',
      pin: true,
      scrub: true,
      id: 'mainTimeline',
      onUpdate: self => {
        let current = (self.progress / 1.6).toFixed(1) * 10
        if (current > activeCard.value || current < activeCard.value) {
          activeCard.value = current
        }
        // if (current === 0) {
        //   activeCard.value = 1
        // }
      },
    },
  })
})

watch(activeCard, (newValue, prevValue) => {
  const cards = document.querySelectorAll('.steps__item')
  if (newValue > prevValue) {
    cards[newValue]?.classList.add('visible')
    cards[prevValue]?.classList.add('visible-out')
  } else {
    cards[prevValue]?.classList.remove('visible')
    cards[newValue]?.classList.remove('visible-out')
  }
})
</script>

<template>
  <div class="steps" id="steps">
    <div class="container steps__container">
      <h2 class="steps__h2">
        <span> Подстроим проект и процессы так,</span>
        чтобы максимально учесть время, приоритеты и бюджеты бизнеса.
      </h2>

      <div class="wrap">
        <div
          class="steps__item"
          v-for="(item, index) in stepsText"
          :key="index"
          :class="`steps__item-${index + 1}`"
          :style="`--i: ${index}%`"
        >
          <svg
            width="719"
            height="454"
            viewBox="0 0 719 454"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            class="steps__card"
            :class="`steps__card-${index + 1}`"
          >
            <g filter="url(#filter0_b_94_119)">
              <path
                d="M2.50049 195C3.48347 195.491 288.583 361.701 436.01 447.143C441.095 450.09 448.079 453.346 453.933 452.825C460.613 452.231 464.962 449.323 470.77 445.969L709.871 307.916C712.622 306.328 715.54 303.848 717.062 301.061C717.608 300.06 717.508 299.427 717.524 298.287L717.911 270.891C717.998 264.708 717.487 257.439 712.043 254.508L277.543 3.50764C269.543 -0.492362 261.543 1.17431 258.543 2.50764C184.385 44.9895 43.8136 125.595 11.3268 144.5C6.67361 147.208 4.59381 152.195 3.87433 157.531C2.63996 166.684 0.794779 181.535 0.501287 190.5C0.45829 192.493 1.50049 194.5 2.50049 195Z"
                fill="#000D00"
                fill-opacity="0.24"
              />
              <path
                d="M2.50049 195C3.48347 195.491 288.583 361.701 436.01 447.143C441.095 450.09 448.079 453.346 453.933 452.825C460.613 452.231 464.962 449.323 470.77 445.969L709.871 307.916C712.622 306.328 715.54 303.848 717.062 301.061C717.608 300.06 717.508 299.427 717.524 298.287L717.911 270.891C717.998 264.708 717.487 257.439 712.043 254.508L277.543 3.50764C269.543 -0.492362 261.543 1.17431 258.543 2.50764C184.385 44.9895 43.8136 125.595 11.3268 144.5C6.67361 147.208 4.59381 152.195 3.87433 157.531C2.63996 166.684 0.794779 181.535 0.501287 190.5C0.45829 192.493 1.50049 194.5 2.50049 195Z"
                stroke="white"
              />
            </g>
            <defs>
              <filter
                id="filter0_b_94_119"
                x="-20"
                y="-19.5"
                width="758.419"
                height="492.881"
                filterUnits="userSpaceOnUse"
                color-interpolation-filters="sRGB"
              >
                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                <feGaussianBlur in="BackgroundImageFix" stdDeviation="10" />
                <feComposite
                  in2="SourceAlpha"
                  operator="in"
                  result="effect1_backgroundBlur_94_119"
                />
                <feBlend
                  mode="normal"
                  in="SourceGraphic"
                  in2="effect1_backgroundBlur_94_119"
                  result="shape"
                />
              </filter>
            </defs>
          </svg>

          <div class="steps__text" :class="`steps__text-${index + 1}`">
            <h3>
              {{ item.title }}
            </h3>
            <p>
              {{ item.text }}
            </p>
          </div>

          <svg
            class="steps__line"
            :class="`steps__line-${index + 1}`"
            id="_Слой_1"
            data-name=" Слой 1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 41.14 205"
          >
            <circle class="steps__line__circle" cx="20.57" cy="20.57" r="6" />
            <line
              class="steps__line__line"
              x1="20.57"
              y1="15.57"
              x2="20.57"
              y2="205"
            />
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import "./steps.scss";
.draw-path {
  stroke-width: 1; /* Толщина линии */
  stroke-linecap: round; /* Скругленные концы */
}
</style>

<!-- const cardAnimationPc = mainTimeline => {
  for (let i = 2; i <= 6; i++) {
    mainTimeline
      .to({}, { duration: animationDuration })
      .to(`.steps__card-${i}`, {
        left: `${i - 0.5}%`,
        top: `-${(i - 1) * 2 * 5}px`,
        opacity: 0.9,
        ease: 'power4.out',
        duration: animationDuration + 3,
      })
      .to(
        `.steps__card-${i - 1}`,
        {
          left: `${i - 1 - 1}%`,
          top: `-${i - 1 * 2 * 5}px`,
          opacity: 0.3,
          duration: animationDuration,
          delay: 1.5,
        },
        '<',
      )
      .to(
        `.steps__line-${i - 1}`,
        {
          opacity: 0,
          duration: 1,
          delay: 1,
        },
        '<',
      )
      .to(
        `.steps__text-${i - 1}`,
        {
          opacity: 0,
          duration: 1,
        },
        '<',
      )
      .to(
        `.steps__line-${i}`,
        {
          opacity: 1,
          duration: 1,
          delay: 2.5,
        },
        '<',
      )
      .to(`.steps__text-${i}`, { opacity: 1, duration: 1, delay: 1 }, '<')

    if (i === 6) {
      mainTimeline.to({}, { duration: animationDuration })
    }
  }
} -->
