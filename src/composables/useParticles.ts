import { onMounted, onUnmounted, type Ref } from 'vue'
import { useThemeStore } from '@/stores/theme'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
}

export function useParticles(canvasRef: Ref<HTMLCanvasElement | null>) {
  const themeStore = useThemeStore()
  let particles: Particle[] = []
  let mouseX = 0
  let mouseY = 0
  let animFrame = 0
  let resizeHandler: (() => void) | null = null
  let mouseHandler: ((e: MouseEvent) => void) | null = null

  function init() {
    const canvas = canvasRef.value
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    resizeHandler = resize
    window.addEventListener('resize', resize)

    particles = Array.from({ length: 140 }, () => ({
      x: Math.random() * (canvas.width || 800),
      y: Math.random() * (canvas.height || 600),
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: Math.random() * 2.2 + 0.9,
    }))

    mouseX = (canvas.width || 800) / 2
    mouseY = (canvas.height || 600) / 2

    mouseHandler = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect()
      if (r.top < window.innerHeight && r.bottom > 0) {
        mouseX = e.clientX - r.left
        mouseY = e.clientY - r.top
      }
    }
    window.addEventListener('mousemove', mouseHandler)

    const animate = () => {
      if (!canvas.isConnected) return
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)
      const dark = themeStore.theme === 'dark'
      const [r, g, b] = dark ? [22, 129, 202] : [0, 81, 157]

      particles.forEach((p) => {
        const dx = mouseX - p.x
        const dy = mouseY - p.y
        const d = Math.sqrt(dx * dx + dy * dy)
        if (d < 170) {
          p.vx += (dx / d) * 0.016
          p.vy += (dy / d) * 0.016
        }
        p.vx *= 0.97
        p.vy *= 0.97
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) {
          p.x = 0
          p.vx *= -1
        }
        if (p.x > w) {
          p.x = w
          p.vx *= -1
        }
        if (p.y < 0) {
          p.y = 0
          p.vy *= -1
        }
        if (p.y > h) {
          p.y = h
          p.vy *= -1
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${r},${g},${b},0.9)`
        ctx.fill()
      })

      const maxD = 125
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b2 = particles[j]
          const dx = a.x - b2.x
          const dy = a.y - b2.y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < maxD) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b2.x, b2.y)
            ctx.strokeStyle = `rgba(${r},${g},${b},${(1 - d / maxD) * 0.5})`
            ctx.lineWidth = 1.1
            ctx.stroke()
          }
        }
      }
      animFrame = requestAnimationFrame(animate)
    }
    animate()
  }

  function destroy() {
    cancelAnimationFrame(animFrame)
    if (resizeHandler) window.removeEventListener('resize', resizeHandler)
    if (mouseHandler) window.removeEventListener('mousemove', mouseHandler)
  }

  onMounted(() => {
    requestAnimationFrame(init)
  })
  onUnmounted(destroy)

  return { destroy }
}
