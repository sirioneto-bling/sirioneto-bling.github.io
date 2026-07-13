<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <section id="education" class="section">
    <div class="orb orb-1" style="animation: floatE1 14s ease-in-out infinite" />
    <div class="orb orb-2" style="animation: floatE2 16s ease-in-out infinite" />
    <div class="mouse-glow" />

    <div class="section-inner">
      <div class="fade-section">
        <p class="section-label">{{ t('edu_label') }}</p>
        <h2 class="section-heading">{{ t('edu_heading') }}</h2>
      </div>
      <div class="edu-grid fade-section d1">
        <div class="edu-card">
          <div class="edu-icon"><i class="pi pi-book" /></div>
          <div>
            <p class="degree">{{ t('edu1_degree') }}</p>
            <p class="school">FIAP</p>
            <p class="period">Abr 2023 – Mar 2025</p>
          </div>
        </div>
        <div class="edu-card">
          <div class="edu-icon"><i class="pi pi-book" /></div>
          <div>
            <p class="degree">{{ t('edu2_degree') }}</p>
            <p class="school">IFRS — Instituto Federal do Rio Grande do Sul</p>
            <p class="period">2019 – 2022</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
