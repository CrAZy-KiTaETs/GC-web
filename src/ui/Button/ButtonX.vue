<script setup>
const props = defineProps({
  text: {
    type: String,
    required: true,
  },
  class: {
    type: String,
  },
})
const emit = defineEmits(['click'])
</script>

<template>
  <button class="button" :class="props.class" @click="emit('click')">
    <slot>
      {{ props.text }}
    </slot>
    <img src="/assets/images/circle-arrow.png" alt="circle-arrow png icon" />
  </button>
</template>

<style>
@import "./button.scss";
</style>
