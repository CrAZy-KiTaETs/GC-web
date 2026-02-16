<script setup>
const props = defineProps({
  popupIsActive: Boolean,
  close: Function,
})
</script>

<template>
  <section :class="['popup', { active: props.popupIsActive }]" id="popup">
    <div class="popup__wrapper">
      <h2>Заявка была успешно отправлена!</h2>
      <button @click="props.close">
        Вернуться на сайт
        <img
          src="/assets/images/circle-arrow.png"
          alt="circle-arrow png icon"
        />
      </button>
    </div>
  </section>
</template>

<style scoped>
@import "./popup.scss"
</style>
