import { render, screen, fireEvent } from '@testing-library/react'
import { MobileMenu } from '../MobileMenu'

describe('MobileMenu', () => {
  const mockNavItems = [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: 'About', href: '/about' },
  ]

  it('renders menu button', () => {
    render(<MobileMenu navItems={mockNavItems} />)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('toggles menu on button click', () => {
    render(<MobileMenu navItems={mockNavItems} />)
    const button = screen.getByRole('button')

    fireEvent.click(button)
    expect(screen.getByText('Home')).toBeInTheDocument()

    fireEvent.click(button)
    // Menu should close (items not visible)
  })

  it('renders all navigation items when open', () => {
    render(<MobileMenu navItems={mockNavItems} />)
    const button = screen.getByRole('button')

    fireEvent.click(button)

    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('Blog')).toBeInTheDocument()
    expect(screen.getByText('About')).toBeInTheDocument()
  })
})
