import { describe, expect, it } from 'vitest'
import { mountWithPlugins } from '../utils/mount'
import ScrollProgress from '@/components/ScrollProgress.vue'

describe('ScrollProgress', () => {
  it('renders track and scroll bar', () => {
    const wrapper = mountWithPlugins(ScrollProgress)

    expect(wrapper.find('.scroll-progress-track').exists()).toBe(true)
    expect(wrapper.find('#scroll-bar').exists()).toBe(true)
  })
})
