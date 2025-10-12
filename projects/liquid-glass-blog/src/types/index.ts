export interface Post {
  slug: string
  title: string
  excerpt: string
  date: string
  tags: string[]
  readingTime: string
}

export interface PostData extends Post {
  content: string
}

export interface PostMetadata {
  title: string
  date: string
  excerpt: string
  tags?: string[]
}
