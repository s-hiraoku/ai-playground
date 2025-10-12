'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { GlassCard } from './GlassCard'

export interface Post {
  slug: string
  title: string
  excerpt: string
  date: string
  tags: string[]
  readingTime: string
}

interface PostCardProps {
  post: Post
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <Link href={`/blog/${post.slug}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        whileHover={{ y: -5 }}
      >
        <GlassCard>
          <article>
            <h2 className="text-2xl font-bold mb-2 gradient-text">
              {post.title}
            </h2>
            <p className="text-white/70 mb-4">{post.excerpt}</p>
            <div className="flex items-center justify-between text-sm text-white/60">
              <div className="flex gap-4">
                <time>{post.date}</time>
                <span>{post.readingTime}</span>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs rounded-full glass text-white/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        </GlassCard>
      </motion.div>
    </Link>
  )
}
