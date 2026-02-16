import { createApp } from 'vue'
import App from './App.vue'
import './styles/reset.css'
import './styles/main.scss'

// LENIS

import 'lenis/dist/lenis.css'
import Lenis from 'lenis'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'
const lenis = new Lenis()

lenis.on('scroll', ScrollTrigger.update)

gsap.ticker.add(time => {
  lenis.raf(time * 700)
})

gsap.ticker.lagSmoothing(0)

// LENIS

createApp(App).mount('#app')
