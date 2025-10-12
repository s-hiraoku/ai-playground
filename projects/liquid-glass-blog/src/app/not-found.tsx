'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { PageLayout } from '@/components/PageLayout'
import { GlassCard } from '@/components/GlassCard'
import { GlassButton } from '@/components/GlassButton'

export default function NotFound() {
  return (
    <PageLayout>
      <div className="flex items-center justify-center min-h-[60vh]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard className="text-center max-w-lg">
            <h1 className="text-8xl font-bold mb-4 gradient-text">404</h1>
            <h2 className="text-3xl font-semibold mb-4">Page Not Found</h2>
            <p className="text-white/70 mb-8">
              The page you are looking for does not exist or has been moved.
            </p>
            <Link href="/">
              <GlassButton variant="primary">
                Back to Home
              </GlassButton>
            </Link>
          </GlassCard>
        </motion.div>
      </div>
    </PageLayout>
  )
}
