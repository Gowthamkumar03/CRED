import { useEffect, useRef } from 'react'

export function useScrollReveal(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current

    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1'
          el.style.transform = 'translateY(0)'
          observer.unobserve(el)
        }
      },
      {
        threshold: options.threshold || 0.12,
      }
    )

    el.style.opacity = '0'
    el.style.transform = `translateY(${options.y || 40}px)`
    el.style.transition = `
      opacity ${options.duration || 0.9}s ease,
      transform ${options.duration || 0.9}s ease
    `

    observer.observe(el)

    return () => observer.disconnect()
  }, [])

  return ref
}