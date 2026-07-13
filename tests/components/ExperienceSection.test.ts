import { describe, expect, it } from 'vitest'
import { mountWithPlugins } from '../utils/mount'
import ExperienceSection from '@/components/ExperienceSection.vue'

describe('ExperienceSection', () => {
  it('shows projects block when role has projects', async () => {
    const wrapper = mountWithPlugins(ExperienceSection)

    expect(wrapper.find('#experience').exists()).toBe(true)
    expect(wrapper.text()).toContain('projetos & entregas')
    expect(wrapper.findAll('.project-card').length).toBeGreaterThan(0)
  })

  it('hides projects block when role has empty projects', async () => {
    const wrapper = mountWithPlugins(ExperienceSection)
    const roleBtns = wrapper.findAll('.exp-role-btn')
    // last roles (Junior / Suporte) have projects: []
    await roleBtns[roleBtns.length - 1].trigger('click')

    expect(wrapper.text()).not.toContain('projetos & entregas')
    expect(wrapper.findAll('.project-card').length).toBe(0)
  })
})
