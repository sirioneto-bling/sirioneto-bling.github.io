import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { i18n } from '@/i18n'

export type AppLang = 'pt' | 'en'

const STORAGE_KEY = 'portfolio_lang'
const DEFAULT_LANG: AppLang = 'pt'

export const useLangStore = defineStore('lang', () => {
  const stored = localStorage.getItem(STORAGE_KEY) as AppLang | null
  const lang = ref<AppLang>(stored === 'pt' || stored === 'en' ? stored : DEFAULT_LANG)

  i18n.global.locale.value = lang.value

  const langLabel = computed(() => (lang.value === 'pt' ? 'EN' : 'PT'))

  function setLang(next: AppLang) {
    lang.value = next
    localStorage.setItem(STORAGE_KEY, next)
    i18n.global.locale.value = next
  }

  function toggleLang() {
    setLang(lang.value === 'pt' ? 'en' : 'pt')
  }

  watch(lang, (l) => {
    i18n.global.locale.value = l
  })

  return { lang, langLabel, setLang, toggleLang }
})
