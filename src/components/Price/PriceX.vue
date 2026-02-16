<script setup>
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { onMounted, ref } from 'vue'
gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  gsap.from('.price__card', {
    opacity: 0,
    y: 100,
    scrollTrigger: {
      trigger: '.price__cards',
      start: 'top 60%',
    },
    duration: 1,
  })

  gsap.from('.form__input-wrapper', {
    opacity: 0,
    y: 100,
    scrollTrigger: {
      trigger: '.form',
      start: 'top 60%',
    },
    duration: 1,
  })

  gsap.utils.toArray('.price__button--ani').forEach((el, i) => {
    gsap.from(el, {
      opacity: 0,
      y: 50,
      duration: 1,
      delay: i * 0.1,

      scrollTrigger: {
        trigger: '.form',
        start: 'top 60%',
      },
    })
  })

  gsap.from('.form__footer__text', {
    opacity: 0,
    x: 100,
    scrollTrigger: {
      trigger: '.form__footer',
      start: 'top 80%',
    },
    duration: 1,
  })

  // gsap.from('.from__send-form', {
  //   opacity: 0,
  //   x: -100,
  //   scrollTrigger: {
  //     trigger: '.form__footer',
  //     start: 'top 80%',
  //   },
  //   duration: 1,
  // })
})

const props = defineProps({
  showPopup: Function,
})

const prices = ref(['100-150к', '150-300к', '300-600к', '600к+'])
const selectedPrice = ref(null)
const interests = ref(['Лендинг', 'Корпоративный'])
const selectedInterest = ref(null)
const formIsValid = ref(false)
const sendingForm = ref(false)
const inputAbout = ref('')
const inputName = ref('')
const inputNumber = ref('')

const checkForm = () => {
  if (
    (selectedPrice.value && selectedInterest.value) !== null &&
    (inputName.value && inputNumber.value) !== ''
  ) {
    formIsValid.value = true
  } else {
    formIsValid.value = false
  }
}

const selectPrice = price => {
  selectedPrice.value = price
  checkForm()
}

function selectInterest(interest) {
  selectedInterest.value = interest
  checkForm()
}

const sendForm = async () => {
  const data = {
    fields: {
      TITLE: inputName.value,
      PHONE: inputNumber.value,
      COMMENTS: `Комментарий - ${inputAbout.value} / Тип сайта - ${selectedInterest.value} / Бюджет ${selectedPrice.value}`,
      ASSIGNED_BY_ID: 61,
      STATUS_ID: 'UC_9YZAG0',
    },
    params: { REGISTER_SONET_EVENT: 'Y' },
  }

  try {
    sendingForm.value = true
    const req = await fetch('https://corp.gamechanger.kz/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    const res = await req.json()
    sendingForm.value = false
    props.showPopup()

    if (res.result) {
      console.log('Сделка успешно создана с ID:', res.result)
      return true
    } else {
      console.log('Ошибка при запросе:')
      return false
    }
  } catch (error) {
    console.error('ошибка', error)
    sendingForm.value = false
    return false
  }
}
</script>

<template>
  <div class="price" id="price">
    <div class="container">
      <h2 class="animated-text">
        <span class="animated-word gray-text">Цены, </span>
        <span class="animated-word gray-text">как </span>
        <span class="animated-word gray-text">у </span>
        <span class="animated-word gray-text">фрилансеров</span>
        <br />
        <span class="animated-word">качество, </span>
        <span class="animated-word">как </span>
        <span class="animated-word">у </span>
        <span class="animated-word">профессионалов</span>
      </h2>
      <ul class="price__cards">
        <li class="price__card">
          <p class="price__card__title">Лендинг</p>
          <p class="price__card__price">от 100.000₸</p>
          <p class="price__card__days">до 7 рабочих дней</p>
        </li>

        <li class="price__card">
          <p class="price__card__title">
            Корпоративный <span>(Многостраничник)</span>
          </p>
          <p class="price__card__price">от 150.000₸</p>
          <p class="price__card__days">до 20 рабочих дней</p>
        </li>

        <li class="price__card price__card--text">
          <p class="price__card__title">
            Зачем рисковать с фрилансерами, если можно получить надежный
            результат по доступной цене?
          </p>
        </li>
      </ul>
      <div class="form" id="form">
        <div class="form__btns-wrapper">
          <p>Мне интересен</p>
          <button
            v-for="interest in interests"
            :key="interest"
            :class="{ select: interest === selectedInterest }"
            @click="selectInterest(interest)"
            class="price__button--ani"
          >
            {{ interest }}
          </button>
        </div>
        <div class="form__main">
          <div class="form__input-wrapper">
            <input
              type="text"
              name="name"
              id="name"
              placeholder="ㅤ"
              required
              v-model="inputName"
              @input="checkForm"
            />
            <label for="name">Имя</label>
          </div>

          <div class="form__input-wrapper">
            <input
              type="number"
              name="number"
              id="number"
              placeholder="ㅤ"
              required
              v-model="inputNumber"
              @input="checkForm"
            />
            <label for="number">Номер телефона</label>
          </div>

          <div class="form__input-wrapper">
            <input
              type="text"
              name="about"
              id="about"
              placeholder="ㅤ"
              v-model="inputAbout"
            />
            <label for="about">О чем ваш проект?</label>
          </div>
        </div>

        <div class="form__btns-wrapper">
          <p>Бюджет на проект (KZT)</p>
          <button
            v-for="price in prices"
            :key="price"
            @click="selectPrice(price)"
            :class="{ select: selectedPrice === price }"
            class="price__button--ani"
          >
            {{ price }}
          </button>
        </div>

        <div class="form__footer">
          <button
            class="from__send-form"
            :class="{ disabled: !formIsValid || sendingForm }"
            @click="sendForm"
            :disabled="!formIsValid || sendingForm"
          >
            <span>Отправить</span>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 200 200"
              style="opacity: 1"
              v-if="sendingForm"
            >
              <radialGradient
                id="a12"
                cx=".66"
                fx=".66"
                cy=".3125"
                fy=".3125"
                gradientTransform="scale(1.5)"
              >
                <stop offset="0" stop-color="#FFFFFF"></stop>
                <stop offset=".3" stop-color="#FFFFFF" stop-opacity=".9"></stop>
                <stop offset=".6" stop-color="#FFFFFF" stop-opacity=".6"></stop>
                <stop offset=".8" stop-color="#FFFFFF" stop-opacity=".3"></stop>
                <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"></stop>
              </radialGradient>
              <circle
                transform-origin="center"
                fill="none"
                stroke="url(#a12)"
                stroke-width="15"
                stroke-linecap="round"
                stroke-dasharray="200 1000"
                stroke-dashoffset="0"
                cx="100"
                cy="100"
                r="70"
              >
                <animateTransform
                  type="rotate"
                  attributeName="transform"
                  calcMode="spline"
                  dur="2"
                  values="360;0"
                  keyTimes="0;1"
                  keySplines="0 0 1 1"
                  repeatCount="indefinite"
                ></animateTransform>
              </circle>
              <circle
                transform-origin="center"
                fill="none"
                opacity=".2"
                stroke="#FFFFFF"
                stroke-width="15"
                stroke-linecap="round"
                cx="100"
                cy="100"
                r="70"
              ></circle>
            </svg>

            <img
              v-else
              src="/assets/images/circle-arrow.png"
              alt="circle-arrow png icon"
            />
          </button>
          <p class="form__footer__text">
            Нажимая кнопку «Отправить», вы соглашаетесь с
            <span>политикой конфиденциальности</span> и условиями
            <span> предоставления услуг </span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import "./price.scss"
</style>
