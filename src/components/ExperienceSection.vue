<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { roleData } from '@/data/roles'
import { techToCat } from '@/data/techToCat'
import { useLangStore } from '@/stores/lang'

const { t } = useI18n()
const langStore = useLangStore()
const { lang } = storeToRefs(langStore)

const selectedRole = ref(0)

const roles = computed(() => roleData[lang.value] as unknown as Role[])

interface RoleProject {
  name: string
  desc: string
}

interface Role {
  title: string
  shortTitle: string
  shortPeriod: string
  period: string
  current: boolean
  highlights: readonly string[]
  stacks: readonly string[]
  projects: readonly RoleProject[]
}

const current = computed(() => roles.value[selectedRole.value])

function goToSkillCat(catKey: string) {
  window.dispatchEvent(new CustomEvent('portfolio:goto-skill', { detail: { catKey } }))
  const el = document.getElementById('skills')
  if (el) {
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' })
  }
}

function onStackClick(name: string) {
  const cat = techToCat[name]
  if (cat) goToSkillCat(cat)
}
</script>

<template>
  <section id="experience" class="section section-surface section-surface-edge">
    <div class="section-inner">
      <div class="fade-section">
        <p class="section-label">{{ t('exp_label') }}</p>
        <h2 class="section-heading">{{ t('exp_heading') }}</h2>
      </div>

      <div class="exp-grid fade-section d1">
        <div class="exp-role-list">
          <button
            v-for="(role, idx) in roles"
            :key="role.shortTitle + idx"
            type="button"
            class="exp-role-btn"
            :class="{ active: selectedRole === idx }"
            @click="selectedRole = idx"
          >
            <div class="rt">{{ role.shortTitle }}</div>
            <div class="rp">{{ role.shortPeriod }}</div>
          </button>
        </div>

        <div class="exp-detail">
          <div :key="selectedRole" class="role-detail">
            <div class="role-title-row">
              <h3>{{ current.title }}</h3>
              <span v-if="current.current" class="badge-current">{{ t('role_current') }}</span>
            </div>
            <p class="role-period">{{ current.period }}</p>

            <p class="exp-sublabel">{{ t('exp_highlights') }}</p>
            <div>
              <div v-for="(h, i) in current.highlights" :key="i" class="highlight-row">
                <div class="highlight-dot" />
                <p>{{ h }}</p>
              </div>
            </div>

            <p class="exp-sublabel">{{ t('exp_stacks_label') }}</p>
            <p style="font-size: 11px; color: var(--accent); margin-bottom: 12px">
              {{ t('exp_stacks_hint') }}
            </p>
            <div class="stack-chips" style="margin-bottom: 28px">
              <button
                v-for="name in current.stacks"
                :key="name"
                type="button"
                class="stack-chip"
                @click="onStackClick(name)"
              >
                {{ name }}
              </button>
            </div>

            <template v-if="current.projects?.length">
              <p class="exp-sublabel">{{ t('exp_projects_label') }}</p>
              <div>
                <div v-for="p in current.projects" :key="p.name" class="project-card">
                  <p class="pname">{{ p.name }}</p>
                  <p class="pdesc">{{ p.desc }}</p>
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
