<script setup>
import { onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  gsap.from('.section4__h2', {
    opacity: 0,
    filter: 'blur(100px)',
    y: 100,
    scrollTrigger: '.section4__h2',
    duration: 1,
  })

  gsap.utils.toArray('.section4__card').forEach((el, i) => {
    let h3 = el.querySelector('h3')
    let p = el.querySelector('p')
    let isLast = i === 5 ? true : false

    gsap.to([h3, p], {
      opacity: 1,
      scrollTrigger: {
        trigger: el,
        start: 'top 60%',
        end: isLast ? '' : 'top 30%',
        toggleActions: 'play reverse play reverse',
      },
      duration: 0.5,
    })
  })
})
</script>

<template>
  <div class="section4" id="steps">
    <div class="container">
      <h2 class="section4__h2">Этапы работы с нами</h2>
      <!-- <p class="section4__subtitle">
        Наш авторский подход базируется на 18-летнем опыте в структурировании
        бизнес-процессов и гарантирует успешную реализацию вашего запроса
      </p> -->
      <div class="section4__main">
        <h3 class="section4__sticky-text">
          Гарантия <br />
          качества сайта
        </h3>
        <div class="section4__wrapper">
          <div class="section4__sticky-wrapper">
            <div class="section4__sticky-circle--wrapper">
              <div class="section4__sticky-circle"></div>
            </div>
            <div class="section4__sticky-line"></div>
          </div>
          <ul class="section4__list">
            <li class="section4__card">
              <h3>Исследуем ваших потребителей</h3>
              <p>
                Мы анализируем ваших клиентов, чтобы строить структуру и тексты,
                которые действительно резонируют. Такой подход создаёт сайт,
                вызывающий доверие и привлекающий нужных людей.
              </p>
            </li>
            <div class="space"></div>
            <li class="section4__card">
              <h3>Черновые варианты сайта</h3>
              <p>
                Разрабатываем черновые макеты, чтобы вы наглядно видели
                расположение ключевых элементов. Это помогает выбрать
                оптимальный вариант для вашего бизнеса.
              </p>
            </li>
            <div class="space"></div>

            <li class="section4__card">
              <h3>Написание текстов</h3>
              <p>
                Тексты раскрывают уникальность вашего продукта. Мы создаём их
                продающими и эмоциональными, чтобы клиенты видели настоящую
                ценность предложения.
              </p>
            </li>
            <div class="space"></div>

            <li class="section4__card">
              <h3>Базовая SEO-оптимизация</h3>
              <p>
                Сайт будет виден для поисковых систем с первого дня. Мы
                оптимизируем главные элементы, чтобы вы могли быстро занять своё
                место в поиске и привлекать органический трафик.
              </p>
            </li>
            <div class="space"></div>

            <li class="section4__card">
              <h3>Подключение аналитики и рекламы</h3>
              <p>
                Настраиваем аналитические и рекламные инструменты, чтобы вы
                всегда знали, как сайт работает на ваши цели. Это помогает
                контролировать эффективность и управлять продвижением.
              </p>
            </li>
            <div class="space"></div>

            <li class="section4__card">
              <h3>Техническое сопровождение</h3>
              <p>
                В течение первых 14 дней после сдачи сайта обеспечим полное и
                техническое сопровождение.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import "./steps.scss";
</style>
