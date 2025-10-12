'use client'

import { PageLayout } from '@/components/PageLayout'
import { GlassCard } from '@/components/GlassCard'
import { motion } from 'framer-motion'
import { useParams } from 'next/navigation'

// Sample post data - in production, this would come from getPostBySlug()
const getPostData = (slug: string) => {
  const posts: Record<string, any> = {
    'getting-started-nextjs': {
      title: 'Getting Started with Next.js 15',
      date: '2024-01-15',
      readingTime: '5 min read',
      tags: ['Next.js', 'React', 'Web Development'],
      content: `
# Getting Started with Next.js 15

Next.js 15 brings exciting new features and improvements to the React framework.

## Key Features

- **App Router**: A new way to build applications with improved performance
- **Server Components**: Better performance with less JavaScript
- **Improved TypeScript Support**: Enhanced type safety throughout your application

## Getting Started

First, create a new Next.js application:

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

## Conclusion

Next.js 15 is a powerful framework for building modern web applications.
      `,
    },
    'liquid-glass-design': {
      title: 'Mastering Liquid Glass Design',
      date: '2024-01-12',
      readingTime: '8 min read',
      tags: ['CSS', 'Design', 'UI/UX'],
      content: `
# Mastering Liquid Glass Design

Glassmorphism, or liquid glass design, is a modern UI trend that creates depth and visual interest.

## What is Glassmorphism?

Glassmorphism is characterized by:
- Semi-transparent backgrounds
- Backdrop blur effects
- Subtle borders
- Layered shadows

## Implementation

Here's a basic example using Tailwind CSS:

\`\`\`css
.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
\`\`\`

## Best Practices

- Use sparingly for important UI elements
- Ensure sufficient contrast for accessibility
- Test on different backgrounds
      `,
    },
    'framer-motion-guide': {
      title: 'Animation with Framer Motion',
      date: '2024-01-10',
      readingTime: '10 min read',
      tags: ['React', 'Animation', 'Framer Motion'],
      content: `
# Animation with Framer Motion

Framer Motion is a production-ready motion library for React.

## Why Framer Motion?

- **Simple API**: Easy to learn and use
- **Powerful**: Can handle complex animations
- **Performance**: Hardware accelerated
- **TypeScript**: Full type support

## Basic Usage

\`\`\`jsx
import { motion } from 'framer-motion'

function Component() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      Hello World
    </motion.div>
  )
}
\`\`\`

## Advanced Techniques

Learn about variants, gestures, and layout animations.
      `,
    },
  }

  return posts[slug] || null
}

export default function BlogPostPage() {
  const params = useParams()
  const slug = params?.slug as string
  const post = getPostData(slug)

  if (!post) {
    return (
      <PageLayout>
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
          <p className="text-white/70">The post you are looking for does not exist.</p>
        </div>
      </PageLayout>
    )
  }

  return (
    <PageLayout>
      <motion.article
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        <GlassCard>
          <header className="mb-8">
            <h1 className="text-5xl font-bold mb-4 gradient-text">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-white/60 mb-4">
              <time>{post.date}</time>
              <span>•</span>
              <span>{post.readingTime}</span>
            </div>
            <div className="flex gap-2">
              {post.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-sm rounded-full glass text-white/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div className="prose prose-invert prose-lg max-w-none">
            <div
              className="text-white/80 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />') }}
            />
          </div>
        </GlassCard>
      </motion.article>
    </PageLayout>
  )
}
