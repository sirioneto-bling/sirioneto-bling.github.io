import { describe, expect, it } from 'vitest'
import { mountWithPlugins } from '../utils/mount'
import AppNavBar from '@/components/AppNavBar.vue'

describe('AppNavBar', () => {
  it('anchors SN to #hero and keeps links on the right', () => {
    const wrapper = mountWithPlugins(AppNavBar)
    const brand = wrapper.find('a.nav-brand')

    expect(brand.exists()).toBe(true)
    expect(brand.attributes('href')).toBe('#hero')
    expect(brand.text()).toBe('SN')
    expect(wrapper.find('.nav-links').exists()).toBe(true)
    expect(wrapper.find('.nav-actions').exists()).toBe(true)
    expect(wrapper.findAll('.nav-link').length).toBeGreaterThanOrEqual(4)
  })
})
