<script setup lang="ts">
import { storeToRefs } from 'pinia'
import AppNavBar from '@/components/AppNavBar.vue'
import ScrollProgress from '@/components/ScrollProgress.vue'
import HeroSection from '@/components/HeroSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import ExperienceSection from '@/components/ExperienceSection.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import GithubSection from '@/components/GithubSection.vue'
import EducationSection from '@/components/EducationSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import { useScrollAnim } from '@/composables/useScrollAnim'
import { useThemeStore } from '@/stores/theme'
import { useLangStore } from '@/stores/lang'

useThemeStore()
useLangStore()
useScrollAnim()

const themeStore = useThemeStore()
const { theme } = storeToRefs(themeStore)
</script>

<template>
  <div class="portfolio-root" :data-theme="theme">
    <ScrollProgress />
    <AppNavBar />
    <main>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <GithubSection />
      <EducationSection />
      <ContactSection />
    </main>
  </div>
</template>
