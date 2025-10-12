import { getAllPosts, getPostBySlug, formatDate } from '../blog'
import fs from 'fs'
import path from 'path'

jest.mock('fs')
jest.mock('path')

describe('blog utilities', () => {
  describe('formatDate', () => {
    it('formats date correctly', () => {
      expect(formatDate('2024-01-15')).toBe('January 15, 2024')
    })

    it('handles different date formats', () => {
      expect(formatDate('2024-12-25')).toBe('December 25, 2024')
    })
  })

  describe('getPostBySlug', () => {
    it('returns null if file does not exist', () => {
      (fs.existsSync as jest.Mock).mockReturnValue(false)
      const result = getPostBySlug('nonexistent')
      expect(result).toBeNull()
    })
  })

  describe('getAllPosts', () => {
    it('returns empty array if posts directory does not exist', () => {
      (fs.existsSync as jest.Mock).mockReturnValue(false)
      const result = getAllPosts()
      expect(result).toEqual([])
    })
  })
})
