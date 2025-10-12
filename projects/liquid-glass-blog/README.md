# Liquid Glass Blog

A modern technical blog built with Next.js 15 featuring stunning liquid glass (glassmorphism) design aesthetics and rich animations.

## Features

- **Liquid Glass Design**: Beautiful glassmorphic UI components with backdrop blur effects
- **Smooth Animations**: Powered by Framer Motion for engaging user interactions
- **Modern Stack**: Built with Next.js 15, TypeScript, and Tailwind CSS
- **MDX Support**: Write blog posts in MDX with full React component support
- **Responsive**: Fully responsive design that works on all devices
- **Performance**: Optimized for speed with Next.js static generation

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Content**: MDX
- **Testing**: Jest + React Testing Library

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
liquid-glass-blog/
├── src/
│   ├── app/                 # Next.js app directory
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page
│   │   ├── blog/            # Blog pages
│   │   └── about/           # About page
│   ├── components/          # React components
│   │   ├── GlassCard.tsx
│   │   ├── GlassButton.tsx
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── PageLayout.tsx
│   └── lib/                 # Utility functions
│       └── blog.ts          # Blog post utilities
├── content/
│   └── posts/               # MDX blog posts
├── public/                  # Static assets
└── tests/                   # Test files
```

## Testing

Run tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## Creating Blog Posts

Create new blog posts as MDX files in `content/posts/`:

```mdx
---
title: Your Post Title
date: 2024-01-15
excerpt: Brief description of your post
tags: [tag1, tag2]
---

# Your Post Title

Your content here...
```

## Customization

### Colors

Edit the gradient colors in `tailwind.config.ts`:

```typescript
extend: {
  colors: {
    // Add your custom colors
  }
}
```

### Glass Effects

Customize glass effects in `src/app/globals.css`:

```css
:root {
  --glass-bg: rgba(255, 255, 255, 0.1);
  --glass-border: rgba(255, 255, 255, 0.2);
}
```

## Deployment

Build for production:

```bash
npm run build
```

Start production server:

```bash
npm start
```

## License

MIT
