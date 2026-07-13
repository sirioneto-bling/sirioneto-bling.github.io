<script setup lang="ts">
import perfil from '@/assets/perfil.jpg'
import { useGitHub } from '@/composables/useGitHub'

const { ghRepoCount } = useGitHub()
</script>

<template>
  <section id="about" class="section">
    <div class="orb orb-1" />
    <div class="orb orb-2" />
    <div class="orb orb-3" />
    <div class="mouse-glow" />

    <div class="section-inner">
      <div class="about-grid fade-section">
        <p class="section-label about-label">{{ $t('about_label') }}</p>

        <div class="about-text">
          <h2 class="section-heading">{{ $t('about_heading') }}</h2>
          <p>{{ $t('about_p1') }}</p>
          <p>{{ $t('about_p2') }}</p>
        </div>

        <div class="about-photo">
          <div class="photo-frame">
            <img :src="perfil" alt="Sirio Neto" width="200" height="200" />
          </div>
          <div class="photo-meta">
            <p class="name">Sirio Neto</p>
            <p class="loc">Bento Gonçalves, RS · Brasil</p>
          </div>
        </div>

        <div class="about-bottom">
          <div class="about-quote">
            <p>
              "Ninguém é tão grande que não possa aprender, nem tão pequeno que não possa ensinar."
            </p>
            <span>— Esopo</span>
          </div>
          <div class="stat-grid3">
            <div class="stat-cell">
              <p class="num">6+</p>
              <p class="lbl">{{ $t('stat_years') }}</p>
            </div>
            <div class="stat-cell">
              <p class="num">{{ ghRepoCount }}</p>
              <p class="lbl">{{ $t('stat_repos') }}</p>
            </div>
            <div class="stat-cell">
              <p class="num">7</p>
              <p class="lbl">{{ $t('stat_cats') }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
