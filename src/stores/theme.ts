import { ref, watch } from 'vue'
import { defineStore } from 'pinia'

export type AppTheme = 'light' | 'dark'

const STORAGE_KEY = 'portfolio_theme'
const DEFAULT_THEME: AppTheme = 'dark'

function applyTheme(theme: AppTheme) {
  document.documentElement.setAttribute('data-theme', theme)
}

export const useThemeStore = defineStore('theme', () => {
  const stored = localStorage.getItem(STORAGE_KEY) as AppTheme | null
  const theme = ref<AppTheme>(stored === 'light' || stored === 'dark' ? stored : DEFAULT_THEME)

  applyTheme(theme.value)

  function setTheme(next: AppTheme) {
    theme.value = next
    localStorage.setItem(STORAGE_KEY, next)
    applyTheme(next)
  }

  function toggleTheme() {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  watch(theme, (t) => applyTheme(t))

  return { theme, setTheme, toggleTheme }
})
