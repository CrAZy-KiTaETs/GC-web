<script setup>
const props = defineProps({
  popupIsActive: Boolean,
  close: Function,
})

import { ref } from 'vue'

const nextStep = ref(false)
const name = ref('')
const phone = ref('')
const formIsValid = ref(false)
const sendingForm = ref(false)
const success = ref(false)

const checkForm = () => {
  if ((name.value && phone.value) !== '') {
    formIsValid.value = true
  } else {
    formIsValid.value = false
  }
}

const sendForm = async () => {
  if (!formIsValid.value) return
  const data = {
    fields: {
      TITLE: `${name.value} / ${phone.value}`,
    },
    params: { REGISTER_SONET_EVENT: 'Y' },
  }

  try {
    sendingForm.value = true
    const req = await fetch(
      'https://gamechanger.bitrix24.kz/rest/1026/6b4wmnj9xawfd074/crm.lead.add.json',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      },
    )

    const res = await req.json()
    sendingForm.value = false

    if (res.result) {
      console.log('Сделка успешно создана с ID:', res.result)
      success.value = true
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
  <section
    :class="['popup-close-page ', { active: props.popupIsActive }]"
    id="popupClosePage"
  >
    <div class="popup-close-page__wrapper">
      <div v-if="!nextStep" class="popup-close-page__step">
        <h2>Уходите?</h2>
        <p>Может быть, персональная скидка в размере 15% Вас остановит?</p>
        <button @click="nextStep = true">
          Может быть...
          <img
            src="/assets/images/circle-arrow.png"
            alt="circle-arrow png icon"
          />
        </button>
      </div>
      <div v-else class="popup-close-page__step">
        <p class="popup-close-page__second-title">
          Пожалуйста, отправьте нам контакты, чтобы мы могли с Вами связаться
        </p>
        <div class="popup-close-page__input-wrapper">
          <input
            type="text"
            id="name"
            name="name"
            placeholder=" "
            v-model="name"
            @input="checkForm"
          />
          <label for="name">Имя</label>
        </div>
        <div class="popup-close-page__input-wrapper">
          <input
            type="number"
            id="phone"
            name="phone"
            placeholder=" "
            v-model="phone"
            @input="checkForm"
          />
          <label for="phone">Номер телефона</label>
        </div>

        <button v-if="success" @click="close">
          Закрыть
          <img
            src="/assets/images/circle-arrow.png"
            alt="circle-arrow png icon"
          />
        </button>

        <button
          v-else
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
      </div>
      <img
        src="/public/assets/images/close.png"
        class="popup-close-page__close"
        alt="Закрыть окно"
        @click="close"
      />
      <img src="/assets/videos/jhon.gif" alt="Останьтесь...(" />
    </div>
  </section>
</template>

<style scoped>
@import "./popupClosePage.scss"
</style>
