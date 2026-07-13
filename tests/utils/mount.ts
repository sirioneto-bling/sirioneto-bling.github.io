import { mount, type ComponentMountingOptions, type VueWrapper } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import type { Component } from 'vue'
import pt from '@/i18n/pt'
import en from '@/i18n/en'

if (!(globalThis as { fetch?: unknown }).fetch) {
  ;(globalThis as { fetch: typeof fetch }).fetch = (() =>
    Promise.resolve({
      ok: false,
      json: async () => ({}),
    })) as unknown as typeof fetch
}

export function createTestI18n(locale: 'pt' | 'en' = 'pt') {
  return createI18n({
    legacy: false,
    locale,
    messages: { pt, en },
  })
}

export function mountWithPlugins<C extends Component>(
  component: C,
  options: ComponentMountingOptions<C> = {},
): VueWrapper {
  const i18n = createTestI18n()
  const pinia = createPinia()

  return mount(component, {
    ...options,
    global: {
      ...options.global,
      plugins: [pinia, i18n, ...(options.global?.plugins ?? [])],
      stubs: {
        transition: false,
        ...options.global?.stubs,
      },
    },
  })
}
