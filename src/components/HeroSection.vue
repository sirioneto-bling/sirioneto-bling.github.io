<script setup lang="ts">
import { ref } from 'vue'
import { useParticles } from '@/composables/useParticles'
import { useTyping } from '@/composables/useTyping'

const canvasRef = ref<HTMLCanvasElement | null>(null)
useParticles(canvasRef)
const { typingText } = useTyping()
</script>

<template>
  <section id="hero" class="hero">
    <canvas ref="canvasRef" class="hero-canvas" />
    <div class="hero-overlay" />

    <div class="hero-content">
      <p class="hero-greeting">{{ $t('hero_greeting') }}</p>
      <h1 class="hero-name">Sirio Neto</h1>
      <div class="hero-typing">
        <span>{{ typingText }}<span class="cursor-blink">|</span></span>
      </div>
      <div class="hero-btns">
        <a href="#contact" class="btn-primary">
          <i class="pi pi-envelope" />
          {{ $t('hero_cta1') }}
        </a>
        <a
          href="https://github.com/sirioneto-bling"
          class="btn-ghost"
          target="_blank"
          rel="noopener"
        >
          <i class="pi pi-github" />
          {{ $t('hero_cta2') }}
        </a>
        <a
          href="https://www.linkedin.com/in/sirio-neto/"
          class="btn-ghost"
          target="_blank"
          rel="noopener"
        >
          <i class="pi pi-linkedin" />
          LinkedIn
        </a>
      </div>
    </div>

    <a href="#about" class="hero-scroll" aria-label="Scroll">
      <span class="scroll-line" />
      <i class="pi pi-chevron-down" />
    </a>
  </section>
</template>
