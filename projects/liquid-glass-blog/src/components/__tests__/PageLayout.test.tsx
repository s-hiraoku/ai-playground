import { render, screen } from '@testing-library/react'
import { PageLayout } from '../PageLayout'

describe('PageLayout', () => {
  it('renders children correctly', () => {
    render(
      <PageLayout>
        <div>Test content</div>
      </PageLayout>
    )
    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  it('renders header component', () => {
    render(
      <PageLayout>
        <div>Content</div>
      </PageLayout>
    )
    expect(screen.getByText('Liquid Glass Blog')).toBeInTheDocument()
  })

  it('renders footer component', () => {
    render(
      <PageLayout>
        <div>Content</div>
      </PageLayout>
    )
    const currentYear = new Date().getFullYear()
    expect(screen.getByText(new RegExp(`${currentYear}`))).toBeInTheDocument()
  })

  it('applies proper spacing for fixed header', () => {
    const { container } = render(
      <PageLayout>
        <div>Content</div>
      </PageLayout>
    )
    const main = container.querySelector('main')
    expect(main).toHaveClass('pt-24')
  })
})
