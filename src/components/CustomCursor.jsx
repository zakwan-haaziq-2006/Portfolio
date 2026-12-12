import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function CustomCursor() {
  const cursor = useRef(null)
  useEffect(() => {
    const el = cursor.current
    const ring = el.firstElementChild
    const x = gsap.quickTo(ring, 'x', { duration: 0.28 })
    const y = gsap.quickTo(ring, 'y', { duration: 0.28 })
    const move = (event) => {
      if (event.pointerType !== 'mouse') return
      el.style.visibility = 'visible'
      el.lastElementChild.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`
      x(event.clientX)
      y(event.clientY)
    }
    const hide = () => { el.style.visibility = 'hidden' }
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', hide)
      gsap.killTweensOf(ring)
    }
  }, [])

  return (
    <div ref={cursor} aria-hidden="true" className="custom-cursor invisible fixed inset-0 z-[9999] pointer-events-none mix-blend-difference">
      <div className="absolute -top-[15px] -left-[15px] w-[30px] h-[30px] rounded-full border border-white/40" />
      <div className="absolute -top-1 -left-1 w-2 h-2 rounded-full bg-white" />
    </div>
  )
}
