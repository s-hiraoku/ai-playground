'use client'

import { PageLayout } from '@/components/PageLayout'
import { PostCard } from '@/components/PostCard'
import { motion } from 'framer-motion'

// Sample posts data - in production, this would come from getAllPosts()
const samplePosts = [
  {
    slug: 'getting-started-nextjs',
    title: 'Getting Started with Next.js 15',
    excerpt: 'Learn how to build modern web applications with the latest version of Next.js',
    date: '2024-01-15',
    tags: ['Next.js', 'React', 'Web Development'],
    readingTime: '5 min read',
  },
  {
    slug: 'liquid-glass-design',
    title: 'Mastering Liquid Glass Design',
    excerpt: 'Create stunning glassmorphic user interfaces with modern CSS techniques',
    date: '2024-01-12',
    tags: ['CSS', 'Design', 'UI/UX'],
    readingTime: '8 min read',
  },
  {
    slug: 'framer-motion-guide',
    title: 'Animation with Framer Motion',
    excerpt: 'A comprehensive guide to creating smooth animations in React applications',
    date: '2024-01-10',
    tags: ['React', 'Animation', 'Framer Motion'],
    readingTime: '10 min read',
  },
]

export default function BlogPage() {
  return (
    <PageLayout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-5xl font-bold mb-4 gradient-text">Blog</h1>
        <p className="text-xl text-white/70 mb-12">
          Insights, tutorials, and thoughts on web development
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {samplePosts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <PostCard post={post} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </PageLayout>
  )
}
