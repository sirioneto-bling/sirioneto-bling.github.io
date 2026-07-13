import { describe, expect, it } from 'vitest'
import { mountWithPlugins } from '../utils/mount'
import SkillsSection from '@/components/SkillsSection.vue'

describe('SkillsSection', () => {
  it('renders categories and expands tech grid', async () => {
    const wrapper = mountWithPlugins(SkillsSection)

    expect(wrapper.find('#skills.section-dots').exists()).toBe(true)
    expect(wrapper.findAll('.skill-cat').length).toBeGreaterThan(0)

    await wrapper.find('.skill-cat-btn').trigger('click')
    expect(wrapper.find('.tech-grid-wrap').exists()).toBe(true)
    expect(wrapper.findAll('.tech-card').length).toBeGreaterThan(0)
  })
})
