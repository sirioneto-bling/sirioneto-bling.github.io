<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useThemeStore } from '@/stores/theme'
import { useLangStore } from '@/stores/lang'

const themeStore = useThemeStore()
const langStore = useLangStore()
const { theme } = storeToRefs(themeStore)
const { langLabel } = storeToRefs(langStore)
</script>

<template>
  <nav class="site-nav">
    <a href="#hero" class="nav-brand">SN</a>
    <div class="nav-links">
      <a href="#about" class="nav-link">{{ $t('nav_about') }}</a>
      <a href="#experience" class="nav-link">{{ $t('nav_exp') }}</a>
      <a href="#skills" class="nav-link">{{ $t('nav_skills') }}</a>
      <a href="#github" class="nav-link">github</a>
      <a href="#contact" class="nav-link">{{ $t('nav_contact') }}</a>
    </div>
    <div class="nav-actions">
      <button type="button" class="nav-icon-btn" @click="langStore.toggleLang()">
        {{ langLabel }}
      </button>
      <button
        type="button"
        class="nav-icon-btn"
        :aria-label="theme === 'dark' ? 'Light theme' : 'Dark theme'"
        @click="themeStore.toggleTheme()"
      >
        <i :class="theme === 'dark' ? 'pi pi-sun' : 'pi pi-moon'" />
      </button>
    </div>
  </nav>
</template>
