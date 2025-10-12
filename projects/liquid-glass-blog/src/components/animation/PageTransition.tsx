'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { pageVariants } from '@/lib/animation/variants'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

interface PageTransitionProps {
  children: React.ReactNode
  className?: string
}

/**
 * Page transition wrapper for smooth route changes
 */
export default function PageTransition({ children, className = '' }: PageTransitionProps) {
  const prefersReducedMotion = usePrefersReducedMotion()

  // Skip animations if user prefers reduced motion
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageVariants}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
