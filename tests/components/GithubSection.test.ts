import { describe, expect, it } from 'vitest'
import { mountWithPlugins } from '../utils/mount'
import GithubSection from '@/components/GithubSection.vue'

describe('GithubSection', () => {
  it('renders github section with surface class and heading', () => {
    const wrapper = mountWithPlugins(GithubSection)

    expect(wrapper.find('#github.section-surface').exists()).toBe(true)
    expect(wrapper.text()).toContain('Atividade no GitHub.')
  })
})
