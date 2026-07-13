import { describe, expect, it } from 'vitest'
import { mountWithPlugins } from '../utils/mount'
import ContactSection from '@/components/ContactSection.vue'

describe('ContactSection', () => {
  it('renders contact surface and email CTA', () => {
    const wrapper = mountWithPlugins(ContactSection)

    expect(wrapper.find('#contact.section-surface').exists()).toBe(true)
    expect(wrapper.text()).toContain('Vamos conversar?')
    expect(wrapper.find('a[href="mailto:sirionetooficial@gmail.com"]').exists()).toBe(true)
  })
})
