import { useEffect, useRef } from 'react'

// The particle field stays behind the whole page, independent of the hero.
export default function NeuralCloudVanilla() {
  const canvas = useRef(null)

  useEffect(() => {
    const el = canvas.current
    const ctx = el.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const particles = Array.from({ length: 1200 }, () => ({
      x: Math.random(), y: Math.random(), depth: Math.random(),
    }))
    let width, height, frame
    let x = 0, y = 0, targetX = 0, targetY = 0

    function draw(time = 0) {
      const t = reduced.matches ? 0 : time / 1000
      x += (targetX - x) * 0.045
      y += (targetY - y) * 0.045
      ctx.clearRect(0, 0, width, height)
      const count = Math.min(particles.length, Math.round(width * height / 1600))
      for (let i = 0; i < count; i++) {
        const p = particles[i]
        const dx = x + 24 * Math.sin(t * 0.18 + i)
        const dy = y + 16 * Math.cos(t * 0.15 + i)
        const size = 0.7 + p.depth * 1.8
        ctx.fillRect(p.x * width + dx * p.depth, p.y * height + dy * p.depth, size, size)
      }
      if (!reduced.matches) frame = requestAnimationFrame(draw)
    }

    function resize() {
      cancelAnimationFrame(frame)
      width = window.innerWidth
      height = window.innerHeight
      const ratio = Math.min(window.devicePixelRatio, 2)
      el.width = width * ratio
      el.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.fillStyle = 'rgba(0,0,0,0.14)'
      draw(performance.now())
    }
    function move(e) {
      targetX = (e.clientX / width - 0.5) * 45
      targetY = (e.clientY / height - 0.5) * 45
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', move)
    reduced.addEventListener('change', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', move)
      reduced.removeEventListener('change', resize)
    }
  }, [])

  return <canvas ref={canvas} aria-hidden="true" className="fixed inset-0 h-full w-full" />
}
