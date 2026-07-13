import { describe, expect, it } from 'vitest'
import { mountWithPlugins } from '../utils/mount'
import HeroSection from '@/components/HeroSection.vue'

describe('HeroSection', () => {
  it('renders #hero, brand, canvas and scroll line', () => {
    const wrapper = mountWithPlugins(HeroSection)

    expect(wrapper.find('#hero').exists()).toBe(true)
    expect(wrapper.text()).toContain('Sirio Neto')
    expect(wrapper.text()).toContain('Olá, eu sou')
    expect(wrapper.find('canvas.hero-canvas').exists()).toBe(true)
    expect(wrapper.find('.scroll-line').exists()).toBe(true)
    expect(wrapper.find('a.hero-scroll').attributes('href')).toBe('#about')
  })
})
