'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { PageLayout } from '@/components/PageLayout'
import { GlassCard } from '@/components/GlassCard'
import { GlassButton } from '@/components/GlassButton'

export default function Home() {
  return (
    <PageLayout>
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-6 gradient-text">
            Liquid Glass Blog
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl">
            A modern technical blog with stunning liquid glass design and smooth animations
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/blog">
              <GlassButton variant="primary">
                Explore Posts
              </GlassButton>
            </Link>
            <Link href="/about">
              <GlassButton variant="secondary">
                Learn More
              </GlassButton>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl"
        >
          <GlassCard>
            <div className="text-center">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-xl font-semibold mb-2">Beautiful Design</h3>
              <p className="text-white/70">
                Stunning liquid glass aesthetics with smooth gradients
              </p>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="text-center">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-semibold mb-2">Performance</h3>
              <p className="text-white/70">
                Built with Next.js 15 for optimal speed and SEO
              </p>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="text-center">
              <div className="text-4xl mb-4">💫</div>
              <h3 className="text-xl font-semibold mb-2">Animations</h3>
              <p className="text-white/70">
                Rich animations powered by Framer Motion
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </PageLayout>
  )
}
