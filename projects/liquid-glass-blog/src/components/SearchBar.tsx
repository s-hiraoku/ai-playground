'use client'

/**
 * SearchBar Component with Semantic Search
 * Uses similarity-based search for intelligent blog post discovery
 */

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, Sparkles } from 'lucide-react'
import { PostMetadata } from '@/lib/blog'
import { searchBlogPosts, getBlogSearchSuggestions } from '@/lib/blogSearch'
import Link from 'next/link'

interface SearchBarProps {
  posts: PostMetadata[]
  onClose?: () => void
  autoFocus?: boolean
}

export default function SearchBar({ posts, onClose, autoFocus = false }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Array<{ item: PostMetadata; score: number }>>([])
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const searchTimeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus()
    }
  }, [autoFocus])

  useEffect(() => {
    // Debounced search
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current)
    }

    if (query.length < 2) {
      setResults([])
      setSuggestions([])
      setShowResults(false)
      return
    }

    setIsSearching(true)

    searchTimeoutRef.current = setTimeout(() => {
      // Perform semantic search
      const searchResults = searchBlogPosts(query, posts, 5)
      setResults(searchResults)

      // Get suggestions
      const searchSuggestions = getBlogSearchSuggestions(query, posts, 3)
      setSuggestions(searchSuggestions)

      setShowResults(true)
      setIsSearching(false)
    }, 300)

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current)
      }
    }
  }, [query, posts])

  const handleClear = () => {
    setQuery('')
    setResults([])
    setSuggestions([])
    setShowResults(false)
    inputRef.current?.focus()
  }

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion)
    inputRef.current?.focus()
  }

  const highlightMatch = (text: string, query: string): JSX.Element => {
    if (!query) return <>{text}</>

    const lowerText = text.toLowerCase()
    const lowerQuery = query.toLowerCase()
    const index = lowerText.indexOf(lowerQuery)

    if (index === -1) return <>{text}</>

    return (
      <>
        {text.slice(0, index)}
        <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-900 dark:text-blue-100 px-0.5 rounded">
          {text.slice(index, index + query.length)}
        </span>
        {text.slice(index + query.length)}
      </>
    )
  }

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Search Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search posts with semantic search..."
          className="w-full pl-12 pr-12 py-3 rounded-2xl bg-white/10 dark:bg-black/20 backdrop-blur-md border border-white/20 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
        />

        <div className="absolute inset-y-0 right-0 pr-4 flex items-center gap-2">
          {isSearching && (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            >
              <Sparkles className="h-4 w-4 text-blue-500" />
            </motion.div>
          )}

          {query && (
            <button
              onClick={handleClear}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Search Results Dropdown */}
      <AnimatePresence>
        {showResults && (results.length > 0 || suggestions.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute z-50 w-full mt-2 rounded-2xl bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-2xl overflow-hidden"
          >
            {/* Suggestions */}
            {suggestions.length > 0 && (
              <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">
                  Suggestions
                </p>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="px-3 py-1 text-sm rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Search Results */}
            {results.length > 0 && (
              <div className="max-h-96 overflow-y-auto">
                <div className="px-4 py-2">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                    <Sparkles className="h-3 w-3" />
                    Semantic Search Results
                  </p>
                </div>

                {results.map((result, idx) => (
                  <Link
                    key={result.item.slug}
                    href={`/blog/${result.item.slug}`}
                    onClick={onClose}
                    className="block"
                  >
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer border-b border-gray-100 dark:border-gray-800 last:border-b-0"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 dark:text-white mb-1">
                            {highlightMatch(result.item.title, query)}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                            {highlightMatch(result.item.excerpt, query)}
                          </p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {result.item.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="text-xs px-2 py-0.5 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Similarity Score */}
                        <div className="flex-shrink-0">
                          <div className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded-full">
                            {Math.round(result.score * 100)}% match
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            )}

            {/* No Results */}
            {results.length === 0 && query.length >= 2 && !isSearching && (
              <div className="px-4 py-8 text-center">
                <p className="text-gray-500 dark:text-gray-400">
                  No posts found matching &quot;{query}&quot;
                </p>
                <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
                  Try different keywords or check the spelling
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
