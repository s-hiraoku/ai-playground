/**
 * Blog-specific search service using SimilaritySearch
 */

import { SimilaritySearch, SearchResult } from './similarity';
import { PostMetadata } from './blog';

/**
 * Initialize search index for blog posts
 */
let searchIndex: SimilaritySearch<PostMetadata> | null = null;

/**
 * Initialize the blog search index
 */
export function initializeBlogSearch(posts: PostMetadata[]): void {
  // Create search index with boosted fields
  // Title and tags are more important than excerpt
  searchIndex = new SimilaritySearch<PostMetadata>(
    ['title', 'excerpt', 'tags'],
    {
      algorithm: 'hybrid',
      threshold: 0.1,
      caseSensitive: false,
      stemming: true,
      stopWords: true,
      boost: {
        title: 3,    // Title matches are 3x more important
        tags: 2,     // Tag matches are 2x more important
        excerpt: 1,  // Excerpt has normal weight
      },
    }
  );

  searchIndex.addDocuments(posts);
}

/**
 * Search blog posts with semantic similarity
 */
export function searchBlogPosts(
  query: string,
  posts: PostMetadata[],
  limit: number = 10
): SearchResult<PostMetadata>[] {
  // Initialize search index if not already done
  if (!searchIndex) {
    initializeBlogSearch(posts);
  }

  return searchIndex!.search(query, limit);
}

/**
 * Get search suggestions based on partial input
 */
export function getBlogSearchSuggestions(
  partialQuery: string,
  posts: PostMetadata[],
  limit: number = 5
): string[] {
  if (!searchIndex) {
    initializeBlogSearch(posts);
  }

  return searchIndex!.getSuggestions(partialQuery, limit);
}

/**
 * Filter posts by tag
 */
export function filterPostsByTag(
  posts: PostMetadata[],
  tag: string
): PostMetadata[] {
  return posts.filter((post) =>
    post.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
  );
}

/**
 * Get all unique tags from posts
 */
export function getAllTags(posts: PostMetadata[]): string[] {
  const tagSet = new Set<string>();

  posts.forEach((post) => {
    post.tags.forEach((tag) => tagSet.add(tag));
  });

  return Array.from(tagSet).sort();
}

/**
 * Find related posts using similarity search
 */
export function findRelatedPosts(
  currentPost: PostMetadata,
  allPosts: PostMetadata[],
  limit: number = 3
): PostMetadata[] {
  // Filter out current post
  const otherPosts = allPosts.filter((p) => p.slug !== currentPost.slug);

  // Create a query from current post's title and tags
  const query = `${currentPost.title} ${currentPost.tags.join(' ')}`;

  // Initialize temporary search index
  const tempSearch = new SimilaritySearch<PostMetadata>(
    ['title', 'excerpt', 'tags'],
    {
      algorithm: 'hybrid',
      threshold: 0.05,
      stemming: true,
      boost: {
        title: 2,
        tags: 3,
        excerpt: 1,
      },
    }
  );

  tempSearch.addDocuments(otherPosts);
  const results = tempSearch.search(query, limit);

  return results.map((result) => result.item);
}

/**
 * Find related posts using semantic similarity
 * This uses the enhanced similarity-ts library for better recommendations
 */
export function findRelatedPostsSemantic(
  currentPost: PostMetadata,
  allPosts: PostMetadata[],
  limit: number = 3
): PostMetadata[] {
  // Import semantic similarity utilities
  const { createSemanticRecommender } = require('./similarity/semantic');

  // Filter out current post
  const otherPosts = allPosts.filter((p) => p.slug !== currentPost.slug);

  // Convert posts to content items
  const contentItems = otherPosts.map((post) => ({
    id: post.slug,
    content: `${post.title} ${post.excerpt} ${post.tags.join(' ')}`,
    metadata: post,
  }));

  // Create semantic recommender
  const recommender = createSemanticRecommender(contentItems);

  // Find similar posts using semantic search
  const query = `${currentPost.title} ${currentPost.excerpt} ${currentPost.tags.join(' ')}`;
  const results = recommender.findSimilar(query, limit);

  return results.map((result) => result.item.metadata);
}

/**
 * Find posts similar to multiple reference posts (for "if you liked these, you might like" feature)
 */
export function findSimilarToMultiplePosts(
  referencePosts: PostMetadata[],
  allPosts: PostMetadata[],
  limit: number = 5
): PostMetadata[] {
  const { createSemanticRecommender } = require('./similarity/semantic');

  const referenceIds = referencePosts.map((p) => p.slug);
  const contentItems = allPosts.map((post) => ({
    id: post.slug,
    content: `${post.title} ${post.excerpt} ${post.tags.join(' ')}`,
    metadata: post,
  }));

  const recommender = createSemanticRecommender(contentItems);

  const results = recommender.findDiversifiedSimilar(referenceIds, limit, referenceIds);

  return results.map((result) => result.item.metadata);
}

/**
 * Search posts by date range
 */
export function searchPostsByDateRange(
  posts: PostMetadata[],
  startDate: Date,
  endDate: Date
): PostMetadata[] {
  return posts.filter((post) => {
    const postDate = new Date(post.date);
    return postDate >= startDate && postDate <= endDate;
  });
}

/**
 * Get trending/popular tags
 */
export function getTrendingTags(posts: PostMetadata[], limit: number = 10): Array<{tag: string, count: number}> {
  const tagCounts = new Map<string, number>();

  posts.forEach((post) => {
    post.tags.forEach((tag) => {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    });
  });

  return Array.from(tagCounts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}
