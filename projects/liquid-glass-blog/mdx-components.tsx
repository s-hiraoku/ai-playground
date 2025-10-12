import type { MDXComponents } from 'mdx/types'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="text-4xl font-bold mb-4 gradient-text">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-3xl font-semibold mb-3 mt-8 text-white">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-2xl font-semibold mb-2 mt-6 text-white">{children}</h3>
    ),
    p: ({ children }) => (
      <p className="mb-4 text-white/80 leading-relaxed">{children}</p>
    ),
    ul: ({ children }) => (
      <ul className="list-disc list-inside mb-4 space-y-2 text-white/80">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-inside mb-4 space-y-2 text-white/80">
        {children}
      </ol>
    ),
    li: ({ children }) => <li className="text-white/80">{children}</li>,
    code: ({ children }) => (
      <code className="px-2 py-1 rounded bg-white/10 text-pink-300 text-sm">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre className="glass rounded-lg p-4 mb-4 overflow-x-auto">
        {children}
      </pre>
    ),
    a: ({ href, children }) => (
      <a
        href={href}
        className="text-purple-400 hover:text-purple-300 underline transition-colors"
      >
        {children}
      </a>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-purple-500 pl-4 italic my-4 text-white/70">
        {children}
      </blockquote>
    ),
    ...components,
  }
}
