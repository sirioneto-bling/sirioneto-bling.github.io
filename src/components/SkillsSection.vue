<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { skillCategories } from '@/data/skills'
import { useLangStore } from '@/stores/lang'

const { t } = useI18n()
const langStore = useLangStore()
const { lang } = storeToRefs(langStore)

const expandedCategory = ref<string | null>(null)
const highlightedCategory = ref<string | null>(null)
let highlightTimer: ReturnType<typeof setTimeout> | null = null

const cats = computed(() => skillCategories)

function levelStyle(level: string): { bg: string; color: string } {
  const m: Record<string, [string, string]> = {
    Expert: ['rgba(43,200,102,0.12)', '#2BC866'],
    Advanced: ['rgba(22,129,202,0.12)', '#1681CA'],
    Intermediate: ['rgba(254,144,55,0.12)', '#FE9037'],
  }
  const [bg, color] = m[level] || m.Intermediate
  return { bg, color }
}

function toggle(key: string) {
  expandedCategory.value = expandedCategory.value === key ? null : key
}

function onGotoSkill(e: Event) {
  const catKey = (e as CustomEvent<{ catKey: string }>).detail.catKey
  expandedCategory.value = catKey
  highlightedCategory.value = catKey
  if (highlightTimer) clearTimeout(highlightTimer)
  highlightTimer = setTimeout(() => {
    highlightedCategory.value = null
  }, 2500)
}

onMounted(() => window.addEventListener('portfolio:goto-skill', onGotoSkill))
onUnmounted(() => {
  window.removeEventListener('portfolio:goto-skill', onGotoSkill)
  if (highlightTimer) clearTimeout(highlightTimer)
})

const iconMap: Record<string, string> = {
  'git-branch-outline': 'pi-share-alt',
  'server-outline': 'pi-server',
  'layers-outline': 'pi-database',
  'cloud-outline': 'pi-cloud',
  'pulse-outline': 'pi-chart-line',
  'desktop-outline': 'pi-desktop',
  'sparkles-outline': 'pi-sparkles',
}
</script>

<template>
  <section id="skills" class="section section-dots">
    <div class="mouse-glow" />
    <div class="section-inner">
      <div class="fade-section">
        <p class="section-label">{{ t('skills_label') }}</p>
        <h2 class="section-heading">{{ t('skills_heading') }}</h2>
      </div>

      <div class="fade-section d1">
        <div
          v-for="cat in cats"
          :id="'skill-' + cat.key"
          :key="cat.key"
          class="skill-cat"
          :class="{
            open: expandedCategory === cat.key,
            'cat-highlight': highlightedCategory === cat.key,
          }"
        >
          <button type="button" class="skill-cat-btn" @click="toggle(cat.key)">
            <div
              class="skill-cat-icon"
              :style="{ background: cat.accentBg, color: cat.accentColor }"
            >
              <i class="pi" :class="iconMap[cat.icon] || 'pi-box'" />
            </div>
            <div class="skill-cat-meta">
              <p class="clabel">{{ lang === 'pt' ? cat.label_pt : cat.label_en }}</p>
              <div class="skill-tags">
                <span v-for="tag in cat.tags" :key="tag.label" class="skill-tag">
                  {{ tag.label }}
                </span>
              </div>
            </div>
            <div class="skill-cat-action">
              <span>
                {{
                  expandedCategory === cat.key ? t('skills_collapse') : t('skills_expand')
                }}
              </span>
              <i
                class="pi"
                :class="expandedCategory === cat.key ? 'pi-chevron-up' : 'pi-chevron-down'"
              />
            </div>
          </button>

          <div v-if="expandedCategory === cat.key" class="tech-grid-wrap">
            <div class="tech-grid">
              <div v-for="tech in cat.techs" :key="tech.name" class="tech-card skill-chip">
                <div class="tech-card-top">
                  <div
                    class="tech-initials"
                    :style="{ background: tech.displayColor }"
                  >
                    {{ tech.initials }}
                  </div>
                  <span class="tech-name">{{ tech.name }}</span>
                  <span
                    class="tech-level"
                    :style="{
                      background: levelStyle(tech.level).bg,
                      color: levelStyle(tech.level).color,
                    }"
                  >
                    {{ tech.level }}
                  </span>
                </div>
                <p class="tech-desc">
                  {{ lang === 'pt' ? tech.desc_pt : tech.desc_en }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
