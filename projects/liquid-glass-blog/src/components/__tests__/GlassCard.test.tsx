import { render, screen } from '@testing-library/react'
import { GlassCard } from '../GlassCard'

describe('GlassCard', () => {
  it('renders children correctly', () => {
    render(
      <GlassCard>
        <p>Test content</p>
      </GlassCard>
    )
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('applies glass card styling', () => {
    const { container } = render(
      <GlassCard>
        <p>Test content</p>
      </GlassCard>
    )
    const card = container.firstChild as HTMLElement
    expect(card).toHaveClass('glass-card')
  })

  it('accepts and applies custom className', () => {
    const { container } = render(
      <GlassCard className="custom-class">
        <p>Test content</p>
      </GlassCard>
    )
    const card = container.firstChild as HTMLElement
    expect(card).toHaveClass('custom-class')
    expect(card).toHaveClass('glass-card')
  })

  it('renders as different HTML elements when as prop is provided', () => {
    const { container } = render(
      <GlassCard as="section">
        <p>Test content</p>
      </GlassCard>
    )
    expect(container.firstChild?.nodeName).toBe('SECTION')
  })

  it('applies hover effect class', () => {
    const { container } = render(
      <GlassCard hover>
        <p>Test content</p>
      </GlassCard>
    )
    const card = container.firstChild as HTMLElement
    expect(card.className).toContain('hover:')
  })
})
