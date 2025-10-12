import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

interface UIState {
  // Mobile menu
  isMobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
  toggleMobileMenu: () => void

  // Search
  isSearchOpen: boolean
  setSearchOpen: (open: boolean) => void
  toggleSearch: () => void
  searchQuery: string
  setSearchQuery: (query: string) => void

  // Scroll
  scrollProgress: number
  setScrollProgress: (progress: number) => void

  // Animation
  prefersReducedMotion: boolean
  setPrefersReducedMotion: (prefers: boolean) => void
}

export const useUIStore = create<UIState>()(
  devtools(
    (set) => ({
      // Mobile menu
      isMobileMenuOpen: false,
      setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
      toggleMobileMenu: () =>
        set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),

      // Search
      isSearchOpen: false,
      setSearchOpen: (open) => set({ isSearchOpen: open }),
      toggleSearch: () =>
        set((state) => ({ isSearchOpen: !state.isSearchOpen })),
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),

      // Scroll
      scrollProgress: 0,
      setScrollProgress: (progress) => set({ scrollProgress: progress }),

      // Animation
      prefersReducedMotion: false,
      setPrefersReducedMotion: (prefers) =>
        set({ prefersReducedMotion: prefers }),
    }),
    { name: 'ui-store' }
  )
)
