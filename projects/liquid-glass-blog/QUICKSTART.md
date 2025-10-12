# Quick Start Guide

Get your Liquid Glass Blog up and running in minutes!

## Prerequisites

- Node.js 18 or higher
- npm or yarn package manager

## Installation Steps

### 1. Navigate to the project directory

```bash
cd /Volumes/SSD/development/ai-playgorund/projects/liquid-glass-blog
```

### 2. Install dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 15
- React 19
- Framer Motion
- Tailwind CSS
- MDX support
- Testing libraries

### 3. Start the development server

```bash
npm run dev
```

The application will start at [http://localhost:3000](http://localhost:3000)

### 4. Explore the application

- **Home Page**: `/` - Hero section with feature cards
- **Blog**: `/blog` - List of all blog posts
- **Individual Posts**: `/blog/[slug]` - Full blog post pages
- **About**: `/about` - Information about the blog

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests |
| `npm run test:watch` | Run tests in watch mode |

## Project Structure Overview

```
liquid-glass-blog/
├── src/app/           # Pages and routes
├── src/components/    # Reusable components
├── src/lib/          # Utility functions
├── content/posts/    # Your blog posts (MDX)
└── public/           # Static files
```

## Creating Your First Blog Post

1. Create a new `.mdx` file in `content/posts/`:

```bash
touch content/posts/my-first-post.mdx
```

2. Add frontmatter and content:

```mdx
---
title: My First Post
date: 2024-01-15
excerpt: This is my first blog post
tags: [tutorial, nextjs]
---

# My First Post

This is the content of my first post!

## Subheading

You can use all Markdown features here.

```javascript
console.log('Hello World!')
```
```

3. The post will automatically appear in your blog!

## Customization Tips

### Change Colors

Edit `tailwind.config.ts` to modify the color scheme:

```typescript
extend: {
  colors: {
    // Your custom colors
  }
}
```

### Modify Glass Effect

Update the glass effect in `src/app/globals.css`:

```css
:root {
  --glass-bg: rgba(255, 255, 255, 0.1);
  --glass-border: rgba(255, 255, 255, 0.2);
}
```

### Add New Pages

Create new pages in the `src/app/` directory. Next.js will automatically create routes based on the file structure.

## Testing

Run the test suite:

```bash
npm test
```

All core components have test coverage to ensure reliability.

## Building for Production

1. Build the application:

```bash
npm run build
```

2. Start the production server:

```bash
npm start
```

## Deployment Options

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Other Platforms
- **Netlify**: Connect your repo and deploy
- **AWS Amplify**: Use the Amplify console
- **Docker**: Build a Docker image from the production build

## Common Issues

### Port already in use

If port 3000 is busy, start on a different port:

```bash
PORT=3001 npm run dev
```

### Module not found errors

Clear the cache and reinstall:

```bash
rm -rf node_modules .next
npm install
```

### Styling not working

Make sure Tailwind is processing your files. Check `tailwind.config.ts` content paths.

## Need Help?

- Check the [README.md](README.md) for detailed documentation
- Review the [IMPLEMENTATION.md](IMPLEMENTATION.md) for technical details
- All components have TypeScript types and inline documentation

## Next Steps

1. **Customize the content** - Update the About page and sample posts
2. **Add your own posts** - Create new MDX files in `content/posts/`
3. **Adjust the design** - Modify colors, animations, and layouts
4. **Add features** - Extend with search, comments, or analytics
5. **Deploy** - Share your blog with the world!

Enjoy building with Liquid Glass Blog! ✨
