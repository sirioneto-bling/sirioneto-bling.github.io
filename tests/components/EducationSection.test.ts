import { describe, expect, it } from 'vitest'
import { mountWithPlugins } from '../utils/mount'
import EducationSection from '@/components/EducationSection.vue'

describe('EducationSection', () => {
  it('renders education heading and cards', () => {
    const wrapper = mountWithPlugins(EducationSection)

    expect(wrapper.find('#education').exists()).toBe(true)
    expect(wrapper.text()).toContain('Educação.')
    expect(wrapper.findAll('.edu-card').length).toBeGreaterThan(0)
  })
})
