import { useEffect, useRef, useState } from 'react'

/**
 * Hook that triggers a fade-in animation when an element enters the viewport.
 * Returns a ref to attach to the element and a boolean indicating visibility.
 */
export function useFadeIn(threshold = 0.15) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return true
    }
    if (typeof window !== 'undefined' && typeof window.IntersectionObserver === 'undefined') {
      return true
    }
    return false
  })

  useEffect(() => {
    if (isVisible) return

    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(element)
        }
      },
      { threshold, rootMargin: '0px 0px -60px 0px' }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, isVisible])

  return [ref, isVisible]
}
