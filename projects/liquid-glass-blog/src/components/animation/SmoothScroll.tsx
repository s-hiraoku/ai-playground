'use client'

import { useEffect, useRef } from 'react'
import Lenis from '@studio-freight/lenis'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

interface SmoothScrollProps {
  children: React.ReactNode
}

/**
 * Smooth scroll wrapper using Lenis
 * Provides smooth scrolling experience throughout the app
 */
export default function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    // Don't apply smooth scroll if user prefers reduced motion
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    lenisRef.current = lenis

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [prefersReducedMotion])

  return <>{children}</>
}
