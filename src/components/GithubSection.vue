<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useGitHub } from '@/composables/useGitHub'
import { langColors } from '@/data/githubMock'

const { t } = useI18n()
const { displayRepos, ghRepoCount, ghFollowers, topLangs, isMockData } = useGitHub()
</script>

<template>
  <section id="github" class="section section-surface">
    <div class="section-inner">
      <div class="fade-section">
        <p class="section-label">github</p>
        <div class="gh-heading-row">
          <h2 class="section-heading" style="margin-bottom: 0">{{ t('gh_heading') }}</h2>
          <span v-if="isMockData" class="mock-note">{{ t('gh_mock_note') }}</span>
        </div>
      </div>

      <div class="gh-stats fade-section d1">
        <div class="gh-stat">
          <div class="gh-stat-icon"><i class="pi pi-folder-open" /></div>
          <div>
            <p class="num">{{ ghRepoCount }}</p>
            <p class="lbl">{{ t('gh_repos') }}</p>
          </div>
        </div>
        <div class="gh-stat">
          <div class="gh-stat-icon"><i class="pi pi-users" /></div>
          <div>
            <p class="num">{{ ghFollowers }}</p>
            <p class="lbl">{{ t('gh_followers') }}</p>
          </div>
        </div>
        <div class="gh-stat">
          <div style="flex: 1">
            <p class="lbl" style="margin-bottom: 10px">{{ t('gh_top_langs') }}</p>
            <div class="lang-bars">
              <div v-for="lang in topLangs" :key="lang.lang">
                <div class="lang-row">
                  <span>{{ lang.lang }}</span>
                  <span>{{ lang.pct }}%</span>
                </div>
                <div class="lang-track">
                  <div
                    class="lang-fill"
                    :style="{ width: lang.pct + '%', background: lang.color }"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="repo-grid fade-section d2">
        <a
          v-for="repo in displayRepos"
          :key="repo.name"
          class="repo-card"
          :href="repo.html_url"
          target="_blank"
          rel="noopener"
        >
          <p class="rname">{{ repo.name }}</p>
          <p class="rdesc">{{ repo.description || '—' }}</p>
          <div class="repo-meta">
            <span v-if="repo.language">
              <span
                class="lang-dot"
                :style="{ background: langColors[repo.language] || '#888' }"
              />
              {{ repo.language }}
            </span>
            <span><i class="pi pi-star" /> {{ repo.stargazers_count }}</span>
            <span><i class="pi pi-share-alt" /> {{ repo.forks_count }}</span>
          </div>
        </a>
      </div>

      <a
        class="btn-ghost gh-view-all"
        href="https://github.com/sirioneto-bling"
        target="_blank"
        rel="noopener"
      >
        <i class="pi pi-github" />
        {{ t('gh_view_all') }}
      </a>
    </div>
  </section>
</template>
