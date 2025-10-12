# Technical Design Document: Liquid Glass Blog

**Project**: Liquid Glass Technical Blog
**Version**: 1.0.0
**Date**: 2025-10-12
**Location**: `/Volumes/SSD/development/ai-playgorund/projects/liquid-glass-blog/`

---

## Table of Contents

1. [System Architecture](#1-system-architecture)
2. [Technology Stack](#2-technology-stack)
3. [Project Structure](#3-project-structure)
4. [Component Architecture](#4-component-architecture)
5. [Animation System](#5-animation-system)
6. [Data Flow & State Management](#6-data-flow--state-management)
7. [Styling Architecture](#7-styling-architecture)
8. [Content Management](#8-content-management)
9. [Performance Optimization](#9-performance-optimization)
10. [Build & Deployment](#10-build--deployment)
11. [Implementation Patterns](#11-implementation-patterns)

---

## 1. System Architecture

### 1.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Client Browser                       │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌───────────────────────────────────────────────────┐  │
│  │           Next.js 15 App Router                    │  │
│  │  ┌─────────────────────────────────────────────┐  │  │
│  │  │  React Server Components (RSC)              │  │  │
│  │  │  - Blog List Page                           │  │  │
│  │  │  - Blog Detail Page                         │  │  │
│  │  │  - About Page                               │  │  │
│  │  └─────────────────────────────────────────────┘  │  │
│  │  ┌─────────────────────────────────────────────┐  │  │
│  │  │  Client Components                          │  │  │
│  │  │  - Interactive UI Components                │  │  │
│  │  │  - Animation Controllers                    │  │  │
│  │  │  - Form Handlers                            │  │  │
│  │  └─────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────┘  │
│                                                           │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌───────────────────────────────────────────────────┐  │
│  │           Animation Layer                         │  │
│  │  - Framer Motion                                  │  │
│  │  - GSAP (GreenSock)                              │  │
│  │  - Lenis (Smooth Scroll)                         │  │
│  │  - Three.js (3D Effects)                         │  │
│  └───────────────────────────────────────────────────┘  │
│                                                           │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌───────────────────────────────────────────────────┐  │
│  │           State Management                        │  │
│  │  - Zustand (Global State)                        │  │
│  │  - React Context (Theme, UI State)              │  │
│  └───────────────────────────────────────────────────┘  │
│                                                           │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌───────────────────────────────────────────────────┐  │
│  │           Content Layer                           │  │
│  │  - MDX Processing (next-mdx-remote)              │  │
│  │  - Code Highlighting (Shiki)                     │  │
│  │  - Reading Time Calculation                      │  │
│  └───────────────────────────────────────────────────┘  │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

### 1.2 Rendering Strategy

| Page Type | Rendering Method | Reason |
|-----------|-----------------|---------|
| Home Page | Static Generation (SSG) | Fast load, SEO optimized |
| Blog List | Incremental Static Regeneration (ISR) | Balance between fresh content and performance |
| Blog Detail | Static with Dynamic Paths | Pre-render popular posts, generate on-demand for others |
| About Page | Static Generation (SSG) | Content rarely changes |
| Search | Client-Side Rendering | Interactive, requires user input |

---

## 2. Technology Stack

### 2.1 Core Framework

```json
{
  "next": "^15.0.0",
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "typescript": "^5.3.0"
}
```

### 2.2 Animation Libraries

```json
{
  "framer-motion": "^11.0.0",
  "gsap": "^3.12.0",
  "@studio-freight/lenis": "^1.0.0",
  "three": "^0.160.0",
  "@react-three/fiber": "^8.15.0",
  "@react-three/drei": "^9.95.0",
  "locomotive-scroll": "^5.0.0-beta.13"
}
```

### 2.3 Styling

```json
{
  "tailwindcss": "^3.4.0",
  "clsx": "^2.1.0",
  "tailwind-merge": "^2.2.0",
  "autoprefixer": "^10.4.0",
  "postcss": "^8.4.0"
}
```

### 2.4 Content Management

```json
{
  "next-mdx-remote": "^4.4.0",
  "gray-matter": "^4.0.3",
  "remark": "^15.0.0",
  "remark-gfm": "^4.0.0",
  "remark-prism": "^1.3.0",
  "rehype-slug": "^6.0.0",
  "rehype-autolink-headings": "^7.1.0",
  "shiki": "^1.0.0",
  "reading-time": "^1.5.0"
}
```

### 2.5 State & Data Management

```json
{
  "zustand": "^4.5.0",
  "swr": "^2.2.0",
  "zod": "^3.22.0"
}
```

### 2.6 UI Components & Icons

```json
{
  "lucide-react": "^0.344.0",
  "react-icons": "^5.0.0",
  "@radix-ui/react-dialog": "^1.0.0",
  "@radix-ui/react-dropdown-menu": "^2.0.0",
  "@radix-ui/react-tooltip": "^1.0.0"
}
```

### 2.7 Utilities

```json
{
  "date-fns": "^3.0.0",
  "class-variance-authority": "^0.7.0",
  "nanoid": "^5.0.0"
}
```

---

## 3. Project Structure

```
projects/liquid-glass-blog/
├── src/
│   ├── app/
│   │   ├── (root)/
│   │   │   ├── page.tsx                    # Home page
│   │   │   ├── layout.tsx                  # Root layout
│   │   │   └── loading.tsx                 # Loading state
│   │   ├── blog/
│   │   │   ├── page.tsx                    # Blog list page
│   │   │   ├── [slug]/
│   │   │   │   ├── page.tsx                # Blog detail page
│   │   │   │   └── loading.tsx
│   │   │   └── layout.tsx
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── api/
│   │   │   ├── search/
│   │   │   │   └── route.ts
│   │   │   └── posts/
│   │   │       └── route.ts
│   │   ├── globals.css
│   │   └── layout.tsx                      # Root layout with providers
│   │
│   ├── components/
│   │   ├── ui/                             # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── GlassCard.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── Tooltip.tsx
│   │   ├── layout/                         # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navigation.tsx
│   │   │   └── MobileMenu.tsx
│   │   ├── blog/                           # Blog-specific components
│   │   │   ├── BlogCard.tsx
│   │   │   ├── BlogGrid.tsx
│   │   │   ├── BlogPost.tsx
│   │   │   ├── BlogHeader.tsx
│   │   │   ├── TableOfContents.tsx
│   │   │   ├── RelatedPosts.tsx
│   │   │   └── ShareButtons.tsx
│   │   ├── animation/                      # Animation components
│   │   │   ├── LiquidGlassEffect.tsx
│   │   │   ├── ParallaxSection.tsx
│   │   │   ├── ScrollReveal.tsx
│   │   │   ├── TextReveal.tsx
│   │   │   ├── MorphingBlob.tsx
│   │   │   ├── GlassOrb.tsx
│   │   │   └── PageTransition.tsx
│   │   ├── three/                          # Three.js components
│   │   │   ├── GlassScene.tsx
│   │   │   ├── FloatingParticles.tsx
│   │   │   └── BackgroundGradient.tsx
│   │   ├── mdx/                            # MDX components
│   │   │   ├── MDXComponents.tsx
│   │   │   ├── CodeBlock.tsx
│   │   │   ├── Callout.tsx
│   │   │   └── ImageZoom.tsx
│   │   └── shared/                         # Shared components
│   │       ├── SearchBar.tsx
│   │       ├── ThemeToggle.tsx
│   │       └── ScrollToTop.tsx
│   │
│   ├── lib/
│   │   ├── mdx/
│   │   │   ├── mdx.ts                      # MDX processing utilities
│   │   │   ├── plugins.ts                  # Remark/Rehype plugins
│   │   │   └── shiki-config.ts             # Syntax highlighting config
│   │   ├── animation/
│   │   │   ├── variants.ts                 # Framer Motion variants
│   │   │   ├── gsap-utils.ts               # GSAP utilities
│   │   │   └── scroll.ts                   # Scroll animation utilities
│   │   ├── utils/
│   │   │   ├── cn.ts                       # Class name utility
│   │   │   ├── date.ts                     # Date formatting
│   │   │   └── reading-time.ts
│   │   ├── api/
│   │   │   └── blog.ts                     # Blog API functions
│   │   └── constants.ts
│   │
│   ├── hooks/
│   │   ├── useScrollProgress.ts
│   │   ├── useMousePosition.ts
│   │   ├── useMediaQuery.ts
│   │   ├── useIntersectionObserver.ts
│   │   ├── usePrefersReducedMotion.ts
│   │   └── useWindowSize.ts
│   │
│   ├── store/
│   │   ├── ui-store.ts                     # UI state (Zustand)
│   │   └── theme-store.ts                  # Theme state
│   │
│   ├── context/
│   │   ├── ThemeProvider.tsx
│   │   └── AnimationProvider.tsx
│   │
│   ├── types/
│   │   ├── blog.ts
│   │   ├── animation.ts
│   │   └── index.ts
│   │
│   └── styles/
│       ├── animations.css                  # Custom animations
│       └── glass-effects.css               # Glass morphism styles
│
├── content/
│   └── blog/
│       ├── post-1.mdx
│       ├── post-2.mdx
│       └── ...
│
├── public/
│   ├── images/
│   │   └── blog/
│   ├── fonts/
│   └── favicon.ico
│
├── .env.local
├── .env.example
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.js
└── package.json
```

---

## 4. Component Architecture

### 4.1 Core Layout Components

#### 4.1.1 Root Layout (`src/app/layout.tsx`)

```typescript
import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { ThemeProvider } from '@/context/ThemeProvider'
import { AnimationProvider } from '@/context/AnimationProvider'
import SmoothScroll from '@/components/animation/SmoothScroll'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk'
})

export const metadata: Metadata = {
  title: 'Liquid Glass Blog',
  description: 'A modern technical blog with liquid glass design',
  metadataBase: new URL('https://yourdomain.com'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        <ThemeProvider>
          <AnimationProvider>
            <SmoothScroll>
              {children}
            </SmoothScroll>
          </AnimationProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
```

**Key Responsibilities**:
- Font loading and configuration
- Global providers setup
- Theme management
- Smooth scroll initialization

#### 4.1.2 Header Component (`src/components/layout/Header.tsx`)

```typescript
'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Menu } from 'lucide-react'
import Navigation from './Navigation'
import ThemeToggle from '@/components/shared/ThemeToggle'
import MobileMenu from './MobileMenu'
import { cn } from '@/lib/utils/cn'

interface HeaderProps {
  className?: string
}

export default function Header({ className }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.8)']
  )

  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ['blur(0px)', 'blur(20px)']
  )

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.header
        style={{
          backgroundColor,
          backdropFilter: backdropBlur,
        }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled && 'shadow-lg',
          className
        )}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                  Liquid Glass
                </h1>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <Navigation />
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
              <ThemeToggle />

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  )
}
```

**Props**:
- `className?: string` - Additional CSS classes

**State**:
- `isScrolled: boolean` - Tracks scroll position
- `isMobileMenuOpen: boolean` - Controls mobile menu visibility

**Features**:
- Scroll-based glass morphism effect
- Smooth animations with Framer Motion
- Responsive design with mobile menu
- Theme toggle integration

#### 4.1.3 Navigation Component (`src/components/layout/Navigation.tsx`)

```typescript
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils/cn'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav>
      <ul className="flex items-center space-x-8">
        {navItems.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== '/' && pathname.startsWith(item.href))

          return (
            <li key={item.href} className="relative">
              <Link
                href={item.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-blue-600',
                  isActive ? 'text-blue-600' : 'text-gray-700 dark:text-gray-300'
                )}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600"
                    initial={false}
                    transition={{
                      type: 'spring',
                      stiffness: 500,
                      damping: 30
                    }}
                  />
                )}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
```

**Features**:
- Active link highlighting
- Smooth underline animation
- Automatic path detection

### 4.2 Glass Morphism UI Components

#### 4.2.1 GlassCard Component (`src/components/ui/GlassCard.tsx`)

```typescript
'use client'

import { forwardRef, HTMLAttributes } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils/cn'

export interface GlassCardProps extends HTMLMotionProps<'div'> {
  variant?: 'default' | 'frosted' | 'tinted' | 'bordered'
  intensity?: 'light' | 'medium' | 'heavy'
  animated?: boolean
  hover?: boolean
}

const variants = {
  default: 'bg-white/10 dark:bg-black/10',
  frosted: 'bg-white/30 dark:bg-black/30',
  tinted: 'bg-gradient-to-br from-blue-500/10 to-purple-500/10',
  bordered: 'bg-white/5 dark:bg-black/5 border border-white/20 dark:border-white/10',
}

const intensities = {
  light: 'backdrop-blur-sm',
  medium: 'backdrop-blur-md',
  heavy: 'backdrop-blur-xl',
}

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  (
    {
      className,
      variant = 'default',
      intensity = 'medium',
      animated = true,
      hover = true,
      children,
      ...props
    },
    ref
  ) => {
    const Component = animated ? motion.div : 'div'

    const animationProps = animated
      ? {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5 },
          ...(hover && {
            whileHover: {
              scale: 1.02,
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
            },
          }),
        }
      : {}

    return (
      <Component
        ref={ref}
        className={cn(
          'rounded-2xl p-6',
          'shadow-xl',
          'transition-all duration-300',
          variants[variant],
          intensities[intensity],
          className
        )}
        {...animationProps}
        {...props}
      >
        {children}
      </Component>
    )
  }
)

GlassCard.displayName = 'GlassCard'

export default GlassCard
```

**Props**:
- `variant` - Visual style preset
- `intensity` - Blur intensity level
- `animated` - Enable entrance animations
- `hover` - Enable hover effects

**Usage Example**:
```typescript
<GlassCard variant="frosted" intensity="heavy" hover>
  <h3>Card Title</h3>
  <p>Card content</p>
</GlassCard>
```

#### 4.2.2 Button Component (`src/components/ui/Button.tsx`)

```typescript
'use client'

import { forwardRef, ButtonHTMLAttributes } from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils/cn'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
  {
    variants: {
      variant: {
        default: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
        glass: 'bg-white/10 backdrop-blur-md text-white hover:bg-white/20 border border-white/20',
        gradient: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/50',
        outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20',
        ghost: 'hover:bg-gray-100 dark:hover:bg-gray-800',
      },
      size: {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-4 py-2 text-base',
        lg: 'px-6 py-3 text-lg',
        xl: 'px-8 py-4 text-xl',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  animated?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, animated = true, children, ...props }, ref) => {
    const Component = animated ? motion.button : 'button'

    const animationProps = animated
      ? {
          whileHover: { scale: 1.05 },
          whileTap: { scale: 0.95 },
        }
      : {}

    return (
      <Component
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...animationProps}
        {...props}
      >
        {children}
      </Component>
    )
  }
)

Button.displayName = 'Button'

export default Button
```

### 4.3 Blog Components

#### 4.3.1 BlogCard Component (`src/components/blog/BlogCard.tsx`)

```typescript
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import GlassCard from '@/components/ui/GlassCard'
import Badge from '@/components/ui/Badge'
import { formatDate } from '@/lib/utils/date'
import type { BlogPost } from '@/types/blog'

interface BlogCardProps {
  post: BlogPost
  index?: number
}

export default function BlogCard({ post, index = 0 }: BlogCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Link href={`/blog/${post.slug}`} className="block group">
        <GlassCard
          variant="frosted"
          intensity="medium"
          className="overflow-hidden h-full"
        >
          {/* Featured Image */}
          {post.coverImage && (
            <div className="relative h-48 w-full mb-4 rounded-xl overflow-hidden">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          )}

          {/* Content */}
          <div className="space-y-3">
            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="glass">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors line-clamp-2">
              {post.title}
            </h3>

            {/* Excerpt */}
            <p className="text-gray-600 dark:text-gray-300 line-clamp-3">
              {post.excerpt}
            </p>

            {/* Meta */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(post.date)}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{post.readingTime}</span>
                </div>
              </div>

              {/* Read More */}
              <motion.div
                className="flex items-center space-x-1 text-blue-600 font-medium"
                whileHover={{ x: 5 }}
              >
                <span>Read More</span>
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </Link>
    </motion.div>
  )
}
```

**Props**:
- `post: BlogPost` - Blog post data
- `index?: number` - Card index for staggered animation

**Features**:
- Staggered entrance animation
- Image hover zoom effect
- Responsive layout
- Reading time display

#### 4.3.2 BlogPost Component (`src/components/blog/BlogPost.tsx`)

```typescript
'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Calendar, Clock, Share2 } from 'lucide-react'
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote'
import GlassCard from '@/components/ui/GlassCard'
import Badge from '@/components/ui/Badge'
import TableOfContents from './TableOfContents'
import ShareButtons from './ShareButtons'
import { mdxComponents } from '@/components/mdx/MDXComponents'
import { formatDate } from '@/lib/utils/date'
import type { BlogPost as BlogPostType } from '@/types/blog'

interface BlogPostProps {
  post: BlogPostType
  mdxSource: MDXRemoteSerializeResult
}

export default function BlogPost({ post, mdxSource }: BlogPostProps) {
  const contentRef = useRef<HTMLDivElement>(null)

  return (
    <article className="relative">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <GlassCard variant="frosted" className="p-8">
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="gradient">
                {tag}
              </Badge>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {post.title}
          </h1>

          {/* Meta */}
          <div className="flex items-center space-x-6 text-gray-600 dark:text-gray-300">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>{formatDate(post.date)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>{post.readingTime}</span>
            </div>
          </div>
        </GlassCard>

        {/* Featured Image */}
        {post.coverImage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative h-[400px] rounded-2xl overflow-hidden mt-8"
          >
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        )}
      </motion.div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="lg:col-span-8"
        >
          <GlassCard variant="default" className="p-8">
            <div
              ref={contentRef}
              className="prose prose-lg dark:prose-invert max-w-none"
            >
              <MDXRemote {...mdxSource} components={mdxComponents} />
            </div>
          </GlassCard>
        </motion.div>

        {/* Sidebar */}
        <motion.aside
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="lg:col-span-4"
        >
          <div className="sticky top-24 space-y-6">
            {/* Table of Contents */}
            <TableOfContents contentRef={contentRef} />

            {/* Share Buttons */}
            <ShareButtons post={post} />
          </div>
        </motion.aside>
      </div>
    </article>
  )
}
```

---

## 5. Animation System

### 5.1 Animation Architecture

```
Animation System
├── Scroll-Based Animations
│   ├── Lenis (Smooth Scroll)
│   ├── Intersection Observer (Reveal)
│   └── Scroll Progress (Header, TOC)
├── Component Animations
│   ├── Framer Motion (UI Transitions)
│   ├── Page Transitions
│   └── Micro-interactions
├── Advanced Effects
│   ├── GSAP (Complex Timelines)
│   ├── Three.js (3D Elements)
│   └── Liquid Glass Morphing
└── Performance
    ├── Reduced Motion Support
    ├── Animation Throttling
    └── GPU Acceleration
```

### 5.2 Framer Motion Variants

**File**: `src/lib/animation/variants.ts`

```typescript
import { Variants } from 'framer-motion'

// Page transition variants
export const pageVariants: Variants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
      ease: 'easeIn',
    },
  },
}

// Stagger children animation
export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

// Fade in up animation
export const fadeInUp: Variants = {
  initial: {
    opacity: 0,
    y: 60,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  },
}

// Scale in animation
export const scaleIn: Variants = {
  initial: {
    opacity: 0,
    scale: 0.8,
  },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
}

// Slide in from left
export const slideInLeft: Variants = {
  initial: {
    opacity: 0,
    x: -100,
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

// Slide in from right
export const slideInRight: Variants = {
  initial: {
    opacity: 0,
    x: 100,
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

// Glass morphing effect
export const glassMorph: Variants = {
  initial: {
    opacity: 0,
    backdropFilter: 'blur(0px)',
    scale: 0.95,
  },
  animate: {
    opacity: 1,
    backdropFilter: 'blur(20px)',
    scale: 1,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
}

// Text reveal animation
export const textReveal: Variants = {
  initial: {
    y: '100%',
  },
  animate: {
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.6, 0.01, 0.05, 0.95],
    },
  },
}
```

### 5.3 Liquid Glass Effect Component

**File**: `src/components/animation/LiquidGlassEffect.tsx`

```typescript
'use client'

import { useRef, useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import gsap from 'gsap'

interface LiquidGlassEffectProps {
  children: React.ReactNode
  className?: string
}

export default function LiquidGlassEffect({
  children,
  className,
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
```

### 5.4 Scroll Animation Hooks

**File**: `src/hooks/useScrollProgress.ts`

```typescript
'use client'

import { useState, useEffect } from 'react'

export function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = window.scrollY
      const progress = (scrolled / scrollHeight) * 100
      setProgress(progress)
    }

    window.addEventListener('scroll', updateProgress, { passive: true })
    updateProgress()

    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  return progress
}
```

**File**: `src/hooks/useIntersectionObserver.ts`

```typescript
'use client'

import { useEffect, useRef, useState } from 'react'

interface UseIntersectionObserverOptions {
  threshold?: number | number[]
  root?: Element | null
  rootMargin?: string
  freezeOnceVisible?: boolean
}

export function useIntersectionObserver(
  options: UseIntersectionObserverOptions = {}
) {
  const {
    threshold = 0,
    root = null,
    rootMargin = '0px',
    freezeOnceVisible = false,
  } = options

  const ref = useRef<HTMLElement>(null)
  const [entry, setEntry] = useState<IntersectionObserverEntry>()

  const frozen = entry?.isIntersecting && freezeOnceVisible

  useEffect(() => {
    const node = ref.current
    const hasIOSupport = !!window.IntersectionObserver

    if (!hasIOSupport || frozen || !node) return

    const observer = new IntersectionObserver(
      ([entry]) => setEntry(entry),
      { threshold, root, rootMargin }
    )

    observer.observe(node)

    return () => observer.disconnect()
  }, [threshold, root, rootMargin, frozen])

  return { ref, entry, isIntersecting: !!entry?.isIntersecting }
}
```

### 5.5 Smooth Scroll Implementation

**File**: `src/components/animation/SmoothScroll.tsx`

```typescript
'use client'

import { useEffect, useRef } from 'react'
import Lenis from '@studio-freight/lenis'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

interface SmoothScrollProps {
  children: React.ReactNode
}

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
```

### 5.6 Three.js Background Scene

**File**: `src/components/three/GlassScene.tsx`

```typescript
'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, MeshTransmissionMaterial, Environment } from '@react-three/drei'
import * as THREE from 'three'

function GlassOrb() {
  const meshRef = useRef<THREE.Mesh>(null)

  const geometry = useMemo(() => {
    return new THREE.IcosahedronGeometry(1, 16)
  }, [])

  useFrame((state) => {
    if (!meshRef.current) return

    const time = state.clock.getElapsedTime()
    meshRef.current.rotation.x = time * 0.2
    meshRef.current.rotation.y = time * 0.3

    // Morphing effect
    meshRef.current.scale.setScalar(1 + Math.sin(time * 0.5) * 0.1)
  })

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <MeshTransmissionMaterial
        backside
        samples={16}
        resolution={512}
        transmission={1}
        roughness={0.2}
        thickness={1.5}
        ior={1.5}
        chromaticAberration={0.5}
        anisotropy={1}
        distortion={0.3}
        distortionScale={0.5}
        temporalDistortion={0.1}
      />
    </mesh>
  )
}

export default function GlassScene() {
  return (
    <div className="fixed inset-0 -z-10 opacity-40">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
        <GlassOrb />
        <Environment preset="city" />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  )
}
```

---

## 6. Data Flow & State Management

### 6.1 State Architecture

```
State Management
├── Server State (Next.js Data Fetching)
│   ├── Blog Posts (File System)
│   ├── Static Generation
│   └── ISR for Blog List
├── Client State (Zustand)
│   ├── UI State (Menu, Modal, etc.)
│   ├── Theme State
│   └── Animation State
└── URL State
    ├── Search Params
    ├── Current Page
    └── Filters
```

### 6.2 Zustand Store Implementation

**File**: `src/store/ui-store.ts`

```typescript
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

interface UIState {
  // Mobile menu
  isMobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
  toggleMobileMenu: () => void

  // Search
  isSearchOpen: boolean
  setSearchOpen: (open: boolean) => void
  toggleSearch: () => void
  searchQuery: string
  setSearchQuery: (query: string) => void

  // Scroll
  scrollProgress: number
  setScrollProgress: (progress: number) => void

  // Animation
  prefersReducedMotion: boolean
  setPrefersReducedMotion: (prefers: boolean) => void
}

export const useUIStore = create<UIState>()(
  devtools(
    (set) => ({
      // Mobile menu
      isMobileMenuOpen: false,
      setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
      toggleMobileMenu: () =>
        set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),

      // Search
      isSearchOpen: false,
      setSearchOpen: (open) => set({ isSearchOpen: open }),
      toggleSearch: () =>
        set((state) => ({ isSearchOpen: !state.isSearchOpen })),
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),

      // Scroll
      scrollProgress: 0,
      setScrollProgress: (progress) => set({ scrollProgress: progress }),

      // Animation
      prefersReducedMotion: false,
      setPrefersReducedMotion: (prefers) =>
        set({ prefersReducedMotion: prefers }),
    }),
    { name: 'ui-store' }
  )
)
```

**File**: `src/store/theme-store.ts`

```typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Theme = 'light' | 'dark' | 'system'

interface ThemeState {
  theme: Theme
  setTheme: (theme: Theme) => void
  resolvedTheme: 'light' | 'dark'
  setResolvedTheme: (theme: 'light' | 'dark') => void
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'system',
      setTheme: (theme) => set({ theme }),
      resolvedTheme: 'light',
      setResolvedTheme: (theme) => set({ resolvedTheme: theme }),
    }),
    {
      name: 'theme-storage',
    }
  )
)
```

### 6.3 Blog Data Fetching

**File**: `src/lib/api/blog.ts`

```typescript
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import { serialize } from 'next-mdx-remote/serialize'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import type { BlogPost, BlogPostMetadata } from '@/types/blog'

const postsDirectory = path.join(process.cwd(), 'content/blog')

export function getPostSlugs(): string[] {
  return fs.readdirSync(postsDirectory)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => file.replace(/\.mdx$/, ''))
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.mdx`)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    const mdxSource = await serialize(content, {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [rehypeAutolinkHeadings, { behavior: 'wrap' }],
        ],
      },
    })

    const readingStats = readingTime(content)

    return {
      slug,
      title: data.title,
      excerpt: data.excerpt || '',
      content,
      mdxSource,
      date: data.date,
      coverImage: data.coverImage || null,
      tags: data.tags || [],
      readingTime: readingStats.text,
      author: data.author || 'Anonymous',
    }
  } catch (error) {
    console.error(`Error reading post ${slug}:`, error)
    return null
  }
}

export async function getAllPosts(): Promise<BlogPostMetadata[]> {
  const slugs = getPostSlugs()
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const post = await getPostBySlug(slug)
      if (!post) return null

      return {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        date: post.date,
        coverImage: post.coverImage,
        tags: post.tags,
        readingTime: post.readingTime,
        author: post.author,
      }
    })
  )

  return posts
    .filter((post): post is BlogPostMetadata => post !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export async function getPostsByTag(tag: string): Promise<BlogPostMetadata[]> {
  const allPosts = await getAllPosts()
  return allPosts.filter((post) => post.tags.includes(tag))
}

export function getAllTags(): string[] {
  const slugs = getPostSlugs()
  const tagsSet = new Set<string>()

  slugs.forEach((slug) => {
    const fullPath = path.join(postsDirectory, `${slug}.mdx`)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data } = matter(fileContents)

    if (data.tags && Array.isArray(data.tags)) {
      data.tags.forEach((tag: string) => tagsSet.add(tag))
    }
  })

  return Array.from(tagsSet).sort()
}
```

### 6.4 Type Definitions

**File**: `src/types/blog.ts`

```typescript
import { MDXRemoteSerializeResult } from 'next-mdx-remote'

export interface BlogPostMetadata {
  slug: string
  title: string
  excerpt: string
  date: string
  coverImage: string | null
  tags: string[]
  readingTime: string
  author: string
}

export interface BlogPost extends BlogPostMetadata {
  content: string
  mdxSource: MDXRemoteSerializeResult
}

export interface TableOfContentsItem {
  id: string
  text: string
  level: number
}
```

---

## 7. Styling Architecture

### 7.1 Tailwind Configuration

**File**: `tailwind.config.ts`

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        glass: {
          light: 'rgba(255, 255, 255, 0.1)',
          medium: 'rgba(255, 255, 255, 0.2)',
          heavy: 'rgba(255, 255, 255, 0.3)',
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out',
        'slide-in-left': 'slideInLeft 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.6s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)' },
          '100%': { boxShadow: '0 0 40px rgba(139, 92, 246, 0.8)' },
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: 'inherit',
            a: {
              color: '#3b82f6',
              '&:hover': {
                color: '#2563eb',
              },
            },
            code: {
              backgroundColor: 'rgba(0, 0, 0, 0.05)',
              padding: '0.25rem 0.4rem',
              borderRadius: '0.25rem',
              fontWeight: '500',
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}

export default config
```

### 7.2 Glass Effects CSS

**File**: `src/styles/glass-effects.css`

```css
/* Glass Morphism Base Styles */
.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.glass-frosted {
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.glass-heavy {
  background: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
  border: 1px solid rgba(255, 255, 255, 0.4);
}

/* Dark mode variants */
.dark .glass {
  background: rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.dark .glass-frosted {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.dark .glass-heavy {
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

/* Liquid Glass Animation */
@keyframes liquidMorph {
  0%, 100% {
    border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
  }
  50% {
    border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%;
  }
}

.liquid-blob {
  animation: liquidMorph 8s ease-in-out infinite;
  will-change: border-radius;
}

/* Gradient Glass */
.gradient-glass {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.2),
    rgba(255, 255, 255, 0.05)
  );
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

/* Shimmer Effect */
@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

.shimmer {
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.3) 50%,
    transparent 100%
  );
  background-size: 1000px 100%;
  animation: shimmer 3s infinite;
}

/* Glass Reflection */
.glass-reflection::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 50%;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.3) 0%,
    transparent 100%
  );
  pointer-events: none;
}
```

### 7.3 Custom Animations CSS

**File**: `src/styles/animations.css`

```css
/* Scroll Reveal */
.scroll-reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.scroll-reveal.revealed {
  opacity: 1;
  transform: translateY(0);
}

/* Text Reveal */
.text-reveal-container {
  overflow: hidden;
}

.text-reveal {
  display: inline-block;
  transform: translateY(100%);
  animation: textReveal 0.8s cubic-bezier(0.6, 0.01, 0.05, 0.95) forwards;
}

@keyframes textReveal {
  to {
    transform: translateY(0);
  }
}

/* Parallax Layers */
.parallax-slow {
  transform: translateY(calc(var(--scroll) * 0.3));
}

.parallax-medium {
  transform: translateY(calc(var(--scroll) * 0.5));
}

.parallax-fast {
  transform: translateY(calc(var(--scroll) * 0.7));
}

/* Magnetic Button Effect */
.magnetic-button {
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.magnetic-button:hover {
  transform: scale(1.1);
}

/* Loading Spinner */
@keyframes spin-slow {
  to {
    transform: rotate(360deg);
  }
}

.spinner {
  animation: spin-slow 2s linear infinite;
}

/* Blob Animation */
@keyframes blob {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(30px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
}

.animated-blob {
  animation: blob 7s infinite;
}

/* Glow Pulse */
@keyframes glowPulse {
  0%, 100% {
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
  }
  50% {
    box-shadow: 0 0 40px rgba(139, 92, 246, 0.6);
  }
}

.glow-pulse {
  animation: glowPulse 3s ease-in-out infinite;
}

/* Page Transition */
@keyframes pageEnter {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.page-enter {
  animation: pageEnter 0.4s ease-out;
}
```

---

## 8. Content Management

### 8.1 MDX Configuration

**File**: `src/lib/mdx/plugins.ts`

```typescript
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypePrettyCode from 'rehype-pretty-code'

export const remarkPlugins = [remarkGfm]

export const rehypePlugins = [
  rehypeSlug,
  [
    rehypeAutolinkHeadings,
    {
      behavior: 'wrap',
      properties: {
        className: ['anchor'],
      },
    },
  ],
  [
    rehypePrettyCode,
    {
      theme: 'one-dark-pro',
      onVisitLine(node: any) {
        if (node.children.length === 0) {
          node.children = [{ type: 'text', value: ' ' }]
        }
      },
      onVisitHighlightedLine(node: any) {
        node.properties.className.push('highlighted')
      },
      onVisitHighlightedWord(node: any) {
        node.properties.className = ['word']
      },
    },
  ],
]
```

### 8.2 MDX Components

**File**: `src/components/mdx/MDXComponents.tsx`

```typescript
import Image from 'next/image'
import Link from 'next/link'
import CodeBlock from './CodeBlock'
import Callout from './Callout'
import type { MDXComponents } from 'mdx/types'

export const mdxComponents: MDXComponents = {
  // Headings
  h1: ({ children }) => (
    <h1 className="text-4xl font-bold mb-6 mt-8">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-3xl font-bold mb-4 mt-8">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-2xl font-semibold mb-3 mt-6">{children}</h3>
  ),

  // Paragraph
  p: ({ children }) => (
    <p className="mb-4 leading-relaxed">{children}</p>
  ),

  // Links
  a: ({ href, children }) => {
    const isExternal = href?.startsWith('http')
    return (
      <Link
        href={href || '#'}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className="text-blue-600 hover:text-blue-700 underline decoration-blue-600/30 hover:decoration-blue-600 transition-colors"
      >
        {children}
      </Link>
    )
  },

  // Images
  img: ({ src, alt }) => (
    <div className="my-8 rounded-xl overflow-hidden">
      <Image
        src={src || ''}
        alt={alt || ''}
        width={800}
        height={400}
        className="w-full h-auto"
      />
    </div>
  ),

  // Code
  code: ({ children, className }) => {
    const language = className?.replace('language-', '')

    if (language) {
      return <CodeBlock code={String(children)} language={language} />
    }

    return (
      <code className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-sm font-mono">
        {children}
      </code>
    )
  },

  // Lists
  ul: ({ children }) => (
    <ul className="list-disc list-inside mb-4 space-y-2">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-inside mb-4 space-y-2">{children}</ol>
  ),

  // Blockquote
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-blue-500 pl-4 py-2 my-4 italic text-gray-700 dark:text-gray-300">
      {children}
    </blockquote>
  ),

  // Custom components
  Callout,
}
```

### 8.3 Blog Post Frontmatter Schema

```yaml
---
title: "Your Blog Post Title"
excerpt: "A brief description of your post that appears in cards and meta tags"
date: "2025-10-12"
coverImage: "/images/blog/post-cover.jpg"
tags: ["Next.js", "React", "Animation"]
author: "Your Name"
---
```

---

## 9. Performance Optimization

### 9.1 Next.js Configuration

**File**: `next.config.js`

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,

  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Experimental features
  experimental: {
    optimizeCss: true,
    optimizePackageImports: [
      'framer-motion',
      'lucide-react',
      '@radix-ui/react-dialog',
    ],
  },

  // Headers for security and caching
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },

  // Webpack configuration
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      }
    }
    return config
  },
}

module.exports = nextConfig
```

### 9.2 Performance Optimization Strategies

#### Image Optimization
- Use Next.js Image component with automatic optimization
- Implement lazy loading for below-the-fold images
- Use AVIF/WebP formats with fallbacks
- Implement blur placeholders

#### Code Splitting
- Dynamic imports for heavy components
- Route-based code splitting (automatic with App Router)
- Component-level code splitting for animations

```typescript
// Example: Dynamic import for Three.js scene
import dynamic from 'next/dynamic'

const GlassScene = dynamic(() => import('@/components/three/GlassScene'), {
  ssr: false,
  loading: () => <div>Loading 3D scene...</div>,
})
```

#### Animation Performance
- Use `will-change` CSS property sparingly
- Prefer `transform` and `opacity` for animations
- Use GPU-accelerated properties
- Implement reduced motion preferences

#### Bundle Size Optimization
- Tree shaking for unused code
- Analyze bundle with `@next/bundle-analyzer`
- Use `dynamic` imports for large dependencies
- Minimize third-party script impact

### 9.3 Accessibility Considerations

```typescript
// Reduced motion hook
export function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches)
    }

    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  return prefersReducedMotion
}
```

---

## 10. Build & Deployment

### 10.1 Environment Variables

**File**: `.env.example`

```bash
# Site Configuration
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_SITE_NAME=Liquid Glass Blog
NEXT_PUBLIC_SITE_DESCRIPTION=A modern technical blog with liquid glass design

# Analytics (optional)
NEXT_PUBLIC_GA_TRACKING_ID=

# Development
NODE_ENV=development
```

### 10.2 Build Scripts

**File**: `package.json` (scripts section)

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "format": "prettier --write \"src/**/*.{js,jsx,ts,tsx,json,css,md}\"",
    "analyze": "ANALYZE=true next build"
  }
}
```

### 10.3 Deployment Configuration

#### Vercel (Recommended)

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "installCommand": "npm ci",
  "framework": "nextjs",
  "regions": ["iad1"]
}
```

#### Docker (Optional)

**File**: `Dockerfile`

```dockerfile
FROM node:20-alpine AS base

FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV production
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
ENV PORT 3000
CMD ["node", "server.js"]
```

---

## 11. Implementation Patterns

### 11.1 Page Implementation Example

**File**: `src/app/page.tsx` (Home Page)

```typescript
import { Suspense } from 'react'
import { getAllPosts } from '@/lib/api/blog'
import Hero from '@/components/sections/Hero'
import FeaturedPosts from '@/components/sections/FeaturedPosts'
import GlassScene from '@/components/three/GlassScene'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Liquid Glass Blog - Modern Tech Blog',
  description: 'A beautiful technical blog with liquid glass design',
}

export default async function HomePage() {
  const posts = await getAllPosts()
  const featuredPosts = posts.slice(0, 3)

  return (
    <main className="relative min-h-screen">
      {/* Background Scene */}
      <Suspense fallback={null}>
        <GlassScene />
      </Suspense>

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center">
        <Hero />
      </section>

      {/* Featured Posts */}
      <section className="relative z-10 py-20">
        <div className="container mx-auto px-4">
          <FeaturedPosts posts={featuredPosts} />
        </div>
      </section>
    </main>
  )
}
```

**File**: `src/app/blog/[slug]/page.tsx` (Blog Detail Page)

```typescript
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { getPostBySlug, getPostSlugs } from '@/lib/api/blog'
import BlogPost from '@/components/blog/BlogPost'

interface PageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  const slugs = getPostSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = await getPostBySlug(params.slug)

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [post.coverImage] : [],
      type: 'article',
      publishedTime: post.date,
      tags: post.tags,
    },
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const post = await getPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  return (
    <main className="py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        <BlogPost post={post} mdxSource={post.mdxSource} />
      </div>
    </main>
  )
}
```

### 11.2 Animation Implementation Pattern

```typescript
// ScrollReveal wrapper component
'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

interface ScrollRevealProps {
  children: React.ReactNode
  delay?: number
}

export default function ScrollReveal({ children, delay = 0 }: ScrollRevealProps) {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    freezeOnceVisible: true,
  })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isIntersecting ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ delay, duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
```

### 11.3 Error Handling Pattern

**File**: `src/app/error.tsx`

```typescript
'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import GlassCard from '@/components/ui/GlassCard'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <GlassCard variant="frosted" className="max-w-md text-center">
          <h2 className="text-3xl font-bold mb-4">Something went wrong!</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            We apologize for the inconvenience. Please try again.
          </p>
          <Button onClick={reset} variant="gradient">
            Try again
          </Button>
        </GlassCard>
      </motion.div>
    </div>
  )
}
```

---

## 12. Testing Strategy

### 12.1 Testing Libraries

```json
{
  "@testing-library/react": "^14.0.0",
  "@testing-library/jest-dom": "^6.1.0",
  "vitest": "^1.0.0",
  "@vitejs/plugin-react": "^4.0.0"
}
```

### 12.2 Component Testing Example

```typescript
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Button from '@/components/ui/Button'

describe('Button', () => {
  it('renders with text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('applies variant styles', () => {
    render(<Button variant="gradient">Gradient Button</Button>)
    const button = screen.getByText('Gradient Button')
    expect(button).toHaveClass('bg-gradient-to-r')
  })
})
```

---

## 13. Development Workflow

### 13.1 Initial Setup Commands

```bash
# Navigate to projects directory
cd /Volumes/SSD/development/ai-playgorund/projects

# Create project directory
mkdir liquid-glass-blog
cd liquid-glass-blog

# Initialize Next.js project
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"

# Install dependencies
npm install framer-motion gsap @studio-freight/lenis three @react-three/fiber @react-three/drei
npm install zustand next-mdx-remote gray-matter reading-time
npm install remark remark-gfm rehype-slug rehype-autolink-headings rehype-pretty-code
npm install lucide-react @radix-ui/react-dialog @radix-ui/react-dropdown-menu
npm install clsx tailwind-merge class-variance-authority date-fns

# Install dev dependencies
npm install -D @types/three @tailwindcss/typography
```

### 13.2 Development Checklist

1. **Setup Phase**
   - [ ] Initialize Next.js project
   - [ ] Install all dependencies
   - [ ] Configure Tailwind CSS
   - [ ] Setup folder structure
   - [ ] Create environment files

2. **Foundation Phase**
   - [ ] Implement layout components (Header, Footer)
   - [ ] Create UI component library (Button, Card, etc.)
   - [ ] Setup theme system
   - [ ] Configure animation providers
   - [ ] Implement smooth scroll

3. **Content Phase**
   - [ ] Setup MDX processing
   - [ ] Create blog API functions
   - [ ] Implement blog listing page
   - [ ] Implement blog detail page
   - [ ] Create sample blog posts

4. **Animation Phase**
   - [ ] Implement scroll-based animations
   - [ ] Create liquid glass effects
   - [ ] Add Three.js background scene
   - [ ] Implement page transitions
   - [ ] Add micro-interactions

5. **Optimization Phase**
   - [ ] Optimize images
   - [ ] Implement code splitting
   - [ ] Add loading states
   - [ ] Optimize animations
   - [ ] Test performance

6. **Polish Phase**
   - [ ] Add error handling
   - [ ] Implement accessibility features
   - [ ] Test responsive design
   - [ ] SEO optimization
   - [ ] Final testing

---

## 14. Implementation Priority

### Phase 1: Core Infrastructure (Days 1-2)
1. Project setup and dependencies
2. Folder structure creation
3. Basic layout components
4. Theme system
5. UI component library

### Phase 2: Content System (Days 3-4)
1. MDX configuration
2. Blog API implementation
3. Blog listing page
4. Blog detail page
5. Sample content creation

### Phase 3: Animations & Effects (Days 5-6)
1. Smooth scroll setup
2. Framer Motion animations
3. Liquid glass effects
4. Three.js scene
5. Scroll-based reveals

### Phase 4: Polish & Optimization (Days 7-8)
1. Performance optimization
2. Accessibility improvements
3. Error handling
4. Responsive testing
5. Final touches

---

## 15. Key Implementation Notes

### 15.1 Critical Success Factors

1. **Performance First**: Always consider performance impact of animations
2. **Progressive Enhancement**: Core functionality works without JavaScript
3. **Accessibility**: Support keyboard navigation and screen readers
4. **Responsive Design**: Mobile-first approach
5. **SEO**: Proper meta tags and semantic HTML

### 15.2 Common Pitfalls to Avoid

1. **Over-animation**: Don't animate everything - be selective
2. **Heavy Dependencies**: Watch bundle size with Three.js and GSAP
3. **Layout Shift**: Ensure animations don't cause CLS
4. **Missing Fallbacks**: Always provide fallbacks for WebGL/animations
5. **Hydration Errors**: Be careful with client-only components

### 15.3 Best Practices

1. Use TypeScript for type safety
2. Implement proper loading states
3. Add error boundaries
4. Use semantic HTML
5. Follow Next.js App Router conventions
6. Optimize for Core Web Vitals
7. Test on multiple devices
8. Use git for version control

---

## Conclusion

This technical design document provides a comprehensive blueprint for implementing the Liquid Glass Blog. Follow the implementation phases sequentially, referring to the code examples and patterns provided. The design prioritizes performance, accessibility, and visual appeal while maintaining a clean, maintainable codebase.

For questions or clarifications during implementation, refer back to specific sections of this document. Each component and pattern is designed to work together cohesively while remaining modular and reusable.

**Next Steps**: Begin with Phase 1 (Core Infrastructure) and proceed systematically through each phase, testing thoroughly at each stage.
