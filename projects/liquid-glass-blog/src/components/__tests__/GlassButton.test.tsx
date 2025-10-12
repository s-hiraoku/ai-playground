import { render, screen, fireEvent } from '@testing-library/react'
import { GlassButton } from '../GlassButton'

describe('GlassButton', () => {
  it('renders button with text', () => {
    render(<GlassButton>Click me</GlassButton>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('calls onClick handler when clicked', () => {
    const handleClick = jest.fn()
    render(<GlassButton onClick={handleClick}>Click me</GlassButton>)
    fireEvent.click(screen.getByText('Click me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('applies glass button styling', () => {
    const { container } = render(<GlassButton>Click me</GlassButton>)
    const button = container.firstChild as HTMLElement
    expect(button).toHaveClass('glass')
  })

  it('can be disabled', () => {
    render(<GlassButton disabled>Click me</GlassButton>)
    const button = screen.getByText('Click me')
    expect(button).toBeDisabled()
  })

  it('applies variant styles correctly', () => {
    const { rerender, container } = render(
      <GlassButton variant="primary">Primary</GlassButton>
    )
    let button = container.firstChild as HTMLElement
    expect(button.className).toContain('bg-gradient-to-r')

    rerender(<GlassButton variant="secondary">Secondary</GlassButton>)
    button = container.firstChild as HTMLElement
    expect(button.className).toContain('glass')
  })

  it('accepts custom className', () => {
    const { container } = render(
      <GlassButton className="custom-class">Click me</GlassButton>
    )
    const button = container.firstChild as HTMLElement
    expect(button).toHaveClass('custom-class')
  })
})
