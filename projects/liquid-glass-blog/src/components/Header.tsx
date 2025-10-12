'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { MobileMenu } from './MobileMenu'

export const Header = () => {
  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: 'About', href: '/about' },
  ]

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="glass fixed top-0 left-0 right-0 z-50 backdrop-blur-glass"
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold gradient-text">
            Liquid Glass Blog
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="text-white/80 hover:text-white transition-colors duration-300 hover:underline underline-offset-4"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Navigation */}
          <MobileMenu navItems={navItems} />
        </div>
      </nav>
    </motion.header>
  )
}
