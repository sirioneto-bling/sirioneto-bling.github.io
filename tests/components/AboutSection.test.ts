import { describe, expect, it } from 'vitest'
import { mountWithPlugins } from '../utils/mount'
import AboutSection from '@/components/AboutSection.vue'

describe('AboutSection', () => {
  it('renders heading, spherical photo and bottom quote+stats', () => {
    const wrapper = mountWithPlugins(AboutSection)

    expect(wrapper.find('#about').exists()).toBe(true)
    expect(wrapper.find('h2.section-heading').exists()).toBe(true)
    expect(wrapper.find('.photo-frame img').exists()).toBe(true)
    expect(wrapper.find('.about-bottom .about-quote').exists()).toBe(true)
    expect(wrapper.findAll('.about-bottom .stat-cell').length).toBe(3)
  })
})
