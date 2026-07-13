import { onMounted, onUnmounted } from 'vue'

export function useScrollAnim() {
  let observer: IntersectionObserver | null = null
  let scrollHandler: (() => void) | null = null

  function initScrollProgress() {
    scrollHandler = () => {
      const el = document.getElementById('scroll-bar')
      if (!el) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      el.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`
    }
    window.addEventListener('scroll', scrollHandler, { passive: true })
    scrollHandler()
  }

  function initScrollAnimations() {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.1 },
    )
    setTimeout(() => {
      document.querySelectorAll('.fade-section').forEach((el) => observer?.observe(el))
    }, 250)
  }

  function initMouseGlow() {
    setTimeout(() => {
      document.querySelectorAll('.mouse-glow').forEach((glow) => {
        const section = glow.closest('section')
        if (!section) return
        section.addEventListener('mousemove', (e) => {
          const ev = e as MouseEvent
          const r = section.getBoundingClientRect()
          ;(glow as HTMLElement).style.setProperty(
            '--mx',
            `${(((ev.clientX - r.left) / r.width) * 100).toFixed(1)}%`,
          )
          ;(glow as HTMLElement).style.setProperty(
            '--my',
            `${(((ev.clientY - r.top) / r.height) * 100).toFixed(1)}%`,
          )
        })
      })
    }, 300)
  }

  onMounted(() => {
    initScrollProgress()
    initScrollAnimations()
    initMouseGlow()
  })

  onUnmounted(() => {
    if (scrollHandler) window.removeEventListener('scroll', scrollHandler)
    observer?.disconnect()
  })
}
