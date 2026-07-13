import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { useThemeStore } from '@/stores/theme'
import { useLangStore } from '@/stores/lang'

describe('useThemeStore', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
    setActivePinia(createPinia())
  })

  it('defaults to dark', () => {
    const store = useThemeStore()
    expect(store.theme).toBe('dark')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })

  it('toggles theme and persists', () => {
    const store = useThemeStore()
    store.toggleTheme()
    expect(store.theme).toBe('light')
    expect(localStorage.getItem('portfolio_theme')).toBe('light')
    store.toggleTheme()
    expect(store.theme).toBe('dark')
  })
})

describe('useLangStore', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it('defaults to pt and toggles to en', () => {
    const store = useLangStore()
    expect(store.lang).toBe('pt')
    expect(store.langLabel).toBe('EN')
    store.toggleLang()
    expect(store.lang).toBe('en')
    expect(store.langLabel).toBe('PT')
    expect(localStorage.getItem('portfolio_lang')).toBe('en')
  })
})
