import { render, screen } from '@testing-library/react'
import { PostCard } from '../PostCard'

describe('PostCard', () => {
  const mockPost = {
    slug: 'test-post',
    title: 'Test Post Title',
    excerpt: 'This is a test excerpt',
    date: '2024-01-15',
    tags: ['test', 'react'],
    readingTime: '5 min read',
  }

  it('renders post title', () => {
    render(<PostCard post={mockPost} />)
    expect(screen.getByText('Test Post Title')).toBeInTheDocument()
  })

  it('renders post excerpt', () => {
    render(<PostCard post={mockPost} />)
    expect(screen.getByText('This is a test excerpt')).toBeInTheDocument()
  })

  it('renders post date', () => {
    render(<PostCard post={mockPost} />)
    expect(screen.getByText('2024-01-15')).toBeInTheDocument()
  })

  it('renders reading time', () => {
    render(<PostCard post={mockPost} />)
    expect(screen.getByText('5 min read')).toBeInTheDocument()
  })

  it('renders tags', () => {
    render(<PostCard post={mockPost} />)
    expect(screen.getByText('test')).toBeInTheDocument()
    expect(screen.getByText('react')).toBeInTheDocument()
  })

  it('links to correct post url', () => {
    render(<PostCard post={mockPost} />)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/blog/test-post')
  })

  it('applies glass card styling', () => {
    const { container } = render(<PostCard post={mockPost} />)
    expect(container.querySelector('.glass-card')).toBeInTheDocument()
  })
})
