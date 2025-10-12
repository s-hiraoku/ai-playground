'use client'

import { PageLayout } from '@/components/PageLayout'
import { GlassCard } from '@/components/GlassCard'
import { motion } from 'framer-motion'

export default function AboutPage() {
  return (
    <PageLayout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-5xl font-bold mb-8 gradient-text">About</h1>

        <GlassCard className="mb-8">
          <h2 className="text-3xl font-semibold mb-4">Welcome to Liquid Glass Blog</h2>
          <p className="text-white/80 text-lg leading-relaxed mb-4">
            This is a modern technical blog built with the latest web technologies,
            featuring a stunning liquid glass design aesthetic with smooth animations
            throughout.
          </p>
          <p className="text-white/80 text-lg leading-relaxed">
            Our mission is to share insights, tutorials, and thoughts on web development,
            design, and modern technologies in an engaging and visually appealing way.
          </p>
        </GlassCard>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <GlassCard>
            <h3 className="text-2xl font-semibold mb-4 gradient-text">Technologies</h3>
            <ul className="space-y-2 text-white/70">
              <li>Next.js 15 (App Router)</li>
              <li>TypeScript</li>
              <li>Tailwind CSS</li>
              <li>Framer Motion</li>
              <li>MDX for content</li>
            </ul>
          </GlassCard>

          <GlassCard>
            <h3 className="text-2xl font-semibold mb-4 gradient-text">Features</h3>
            <ul className="space-y-2 text-white/70">
              <li>Liquid glass design</li>
              <li>Smooth animations</li>
              <li>Responsive layout</li>
              <li>Fast performance</li>
              <li>SEO optimized</li>
            </ul>
          </GlassCard>
        </div>
      </motion.div>
    </PageLayout>
  )
}
