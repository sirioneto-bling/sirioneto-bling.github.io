import { createI18n } from 'vue-i18n'
import pt from './pt'
import en from './en'

export type MessageSchema = typeof pt

export const i18n = createI18n<[MessageSchema], 'pt' | 'en'>({
  legacy: false,
  locale: 'pt',
  fallbackLocale: 'en',
  messages: { pt, en },
})
