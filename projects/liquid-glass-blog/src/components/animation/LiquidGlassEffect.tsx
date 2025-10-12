'use client'

import { useRef, useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import gsap from 'gsap'

interface LiquidGlassEffectProps {
  children: React.ReactNode
  className?: string
}

/**
 * Liquid glass effect with animated blob background
 * Uses GSAP for morphing animations and Framer Motion for mouse tracking
 */
export default function LiquidGlassEffect({
  children,
  className = '',
}: LiquidGlassEffectProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const blobRef = useRef<SVGPathElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 25, stiffness: 150 }
  const x = useSpring(mouseX, springConfig)
  const y = useSpring(mouseY, springConfig)

  useEffect(() => {
    if (!blobRef.current) return

    // GSAP morphing animation
    gsap.to(blobRef.current, {
      duration: 20,
      attr: {
        d: 'M443.5,325Q407,400,332,426Q257,452,170,438.5Q83,425,62,337.5Q41,250,73.5,174Q106,98,183.5,65Q261,32,334,73.5Q407,115,438.5,182.5Q470,250,443.5,325Z',
      },
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    })
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return

    const rect = containerRef.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
    >
      {/* Liquid blob background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ x, y }}
      >
        <svg
          viewBox="0 0 500 500"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full opacity-30"
        >
          <defs>
            <linearGradient id="liquidGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.6" />
            </linearGradient>
            <filter id="goo">
              <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
                result="goo"
              />
              <feBlend in="SourceGraphic" in2="goo" />
            </filter>
          </defs>
          <path
            ref={blobRef}
            d="M427.5,315Q392,380,327,420Q262,460,185,432.5Q108,405,67.5,327.5Q27,250,81,182.5Q135,115,201.5,86Q268,57,335.5,85.5Q403,114,438,182Q473,250,427.5,315Z"
            fill="url(#liquidGradient)"
            filter="url(#goo)"
          />
        </svg>
      </motion.div>

      {/* Glass overlay */}
      <div className="absolute inset-0 backdrop-blur-3xl bg-white/10 dark:bg-black/10" />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
