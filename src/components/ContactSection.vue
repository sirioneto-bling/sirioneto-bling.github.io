<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <section id="contact" class="section section-surface contact-section">
    <div class="section-inner">
      <div class="fade-section">
        <p class="section-label">{{ t('contact_label') }}</p>
        <h2 class="section-heading">{{ t('contact_heading') }}</h2>
        <p class="contact-sub">{{ t('contact_sub') }}</p>
        <div class="hero-btns">
          <a href="mailto:sirionetooficial@gmail.com" class="btn-primary">
            <i class="pi pi-envelope" />
            {{ t('contact_email') }}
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
          <a
            href="https://github.com/sirioneto-bling"
            class="btn-ghost"
            target="_blank"
            rel="noopener"
          >
            <i class="pi pi-github" />
            GitHub
          </a>
        </div>
        <p class="contact-footer">Sirio Neto · Bento Gonçalves, RS · 2026</p>
      </div>
    </div>
  </section>
</template>
