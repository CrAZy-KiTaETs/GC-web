<script setup>
import CreateSite from './components/CreateSite/CreateSite.vue'
import Guarantees from './components/Guarantees/GuaranteesX.vue'
import Header from './components/Header/HeaderX.vue'
import Hero from './components/Hero/HeroX.vue'
import Price from './components/Price/PriceX.vue'
import Team from './components/Team/TeamX.vue'
// import Steps from './components/Steps/StepsX.vue'
import ContactUs from './components/ContactUs/ContactUs.vue'
import Popup from './components/Popup/PopupX.vue'
import Steps2 from './components/Steps v2/StepsX.vue'
import WorkSpace from './components/WorkSpace/WorkSpace.vue'

import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { onMounted, ref } from 'vue'

const popupIsActive = ref(false)

const showPopup = () => {
  popupIsActive.value = true
}

const hidePopup = () => {
  popupIsActive.value = false
}

// Модалка попапа при закрытии страницы
const showUserLeavePopup = ref(false)
const showOnce = ref(false)

const setWithExpiry = (key, ttl) => {
  const now = new Date()

  const item = {
    expiry: now.getTime() + ttl,
  }

  localStorage.setItem(key, JSON.stringify(item))
}

const getWithExpiry = key => {
  const itemStr = localStorage.getItem(key)

  if (!itemStr) {
    return null
  }

  const item = JSON.parse(itemStr)
  const now = new Date()

  if (now.getTime() > item.expiry) {
    localStorage.removeItem(key)
    return true
  }

  return false
}

const handleMouseLeave = event => {
  const show = getWithExpiry('GC-15%Sale')
  showUserLeavePopup.value = true

  if (event.clientY <= 0 && !showOnce.value) {
    if (show === null || show) {
      setWithExpiry('GC-15%Sale', 3600000)
      showOnce.value = true
    }
  }
}

onMounted(() => {
  gsap.utils.toArray('.animated-text').forEach(el => {
    ScrollTrigger.create({
      trigger: el,
      onEnter: () => el.classList.add('active'),
    })
  })
  document.addEventListener('mouseleave', handleMouseLeave)
})
</script>

<template>
  <Header />
  <main>
    <Hero />
    <Team />
    <!-- <CasesX /> -->
    <Guarantees />
    <CreateSite />
    <Price :showPopup="showPopup" />
    <Steps2 />
    <WorkSpace />
    <ContactUs />
    <Popup :popupIsActive="popupIsActive" :close="hidePopup" />

    <!-- <VideoModal /> -->
  </main>
</template>

<style scoped></style>
