/**
 * Usage Examples for similarity-ts Library
 * These examples demonstrate practical use cases for the Liquid Glass Blog
 */

import { SimilaritySearch, createSemanticRecommender, type ContentItem } from './index';
import type { PostMetadata } from '../blog';

/**
 * Example 1: Basic Blog Search
 */
export function exampleBasicSearch() {
  const posts: PostMetadata[] = [
    {
      slug: 'typescript-intro',
      title: 'Introduction to TypeScript',
      excerpt: 'Learn the fundamentals of TypeScript',
      date: '2024-01-01',
      tags: ['typescript', 'programming'],
      readingTime: '5 min read',
    },
    {
      slug: 'react-hooks',
      title: 'React Hooks Deep Dive',
      excerpt: 'Mastering React Hooks for state management',
      date: '2024-01-15',
      tags: ['react', 'javascript'],
      readingTime: '5 min read',
    },
  ];

  // Create search index
  const search = new SimilaritySearch<PostMetadata>(
    ['title', 'excerpt', 'tags'],
    {
      algorithm: 'hybrid',
      threshold: 0.1,
      boost: {
        title: 3,
        tags: 2,
        excerpt: 1,
      },
    }
  );

  search.addDocuments(posts);

  // Search for posts
  const results = search.search('TypeScript programming', 5);

  console.log('Search Results:');
  results.forEach((result) => {
    console.log(`- ${result.item.title} (score: ${result.score.toFixed(2)})`);
  });

  return results;
}

/**
 * Example 2: Find Related Posts
 */
export function exampleRelatedPosts() {
  const posts: PostMetadata[] = [
    {
      slug: 'typescript-advanced',
      title: 'Advanced TypeScript Patterns',
      excerpt: 'Deep dive into advanced TypeScript features',
      date: '2024-02-01',
      tags: ['typescript', 'advanced', 'patterns'],
      readingTime: '5 min read',
    },
    {
      slug: 'typescript-basics',
      title: 'TypeScript Basics',
      excerpt: 'Getting started with TypeScript',
      date: '2024-01-10',
      tags: ['typescript', 'beginner'],
      readingTime: '5 min read',
    },
    {
      slug: 'javascript-es6',
      title: 'ES6 Features',
      excerpt: 'Modern JavaScript features',
      date: '2024-01-20',
      tags: ['javascript', 'es6'],
      readingTime: '5 min read',
    },
  ];

  const currentPost = posts[0]; // Advanced TypeScript Patterns

  // Find related posts using semantic similarity
  const contentItems: ContentItem<PostMetadata>[] = posts.map((post) => ({
    id: post.slug,
    content: `${post.title} ${post.excerpt} ${post.tags.join(' ')}`,
    metadata: post,
  }));

  const recommender = createSemanticRecommender(contentItems);

  // Find similar posts
  const query = `${currentPost.title} ${currentPost.excerpt}`;
  const related = recommender.findSimilar(query, 3, [currentPost.slug]);

  console.log('\nRelated Posts:');
  related.forEach((item) => {
    console.log(`- ${item.item.metadata?.title} (similarity: ${item.score.toFixed(2)})`);
  });

  return related.map((r) => r.item.metadata!);
}

/**
 * Example 3: Tag-Based Recommendations with Semantic Enhancement
 */
export function exampleTagBasedRecommendations() {
  const posts: PostMetadata[] = [
    {
      slug: 'post-1',
      title: 'React State Management',
      excerpt: 'Managing state in React applications',
      date: '2024-01-01',
      tags: ['react', 'state-management', 'javascript'],
      readingTime: '5 min read',
    },
    {
      slug: 'post-2',
      title: 'Redux Toolkit Guide',
      excerpt: 'Modern Redux with Redux Toolkit',
      date: '2024-01-05',
      tags: ['redux', 'state-management', 'javascript'],
      readingTime: '5 min read',
    },
    {
      slug: 'post-3',
      title: 'Zustand for State',
      excerpt: 'Lightweight state management with Zustand',
      date: '2024-01-10',
      tags: ['zustand', 'state-management', 'react'],
      readingTime: '5 min read',
    },
  ];

  // Find posts with similar tags
  const targetTags = ['react', 'state-management'];

  const search = new SimilaritySearch<PostMetadata>(
    ['tags'],
    {
      algorithm: 'jaccard', // Good for set-based comparison
      threshold: 0.3,
    }
  );

  search.addDocuments(posts);

  // Search by tags
  const results = search.search(targetTags.join(' '), 5);

  console.log('\nTag-Based Recommendations:');
  results.forEach((result) => {
    console.log(`- ${result.item.title}`);
    console.log(`  Tags: ${result.item.tags.join(', ')}`);
    console.log(`  Score: ${result.score.toFixed(2)}`);
  });

  return results.map((r) => r.item);
}

/**
 * Example 4: Diversified Recommendations
 */
export function exampleDiversifiedRecommendations() {
  const posts: PostMetadata[] = [
    {
      slug: 'react-1',
      title: 'React Basics',
      excerpt: 'Introduction to React',
      date: '2024-01-01',
      tags: ['react', 'frontend'],
      readingTime: '5 min read',
    },
    {
      slug: 'react-2',
      title: 'React Advanced',
      excerpt: 'Advanced React concepts',
      date: '2024-01-02',
      tags: ['react', 'frontend'],
      readingTime: '5 min read',
    },
    {
      slug: 'vue-1',
      title: 'Vue.js Guide',
      excerpt: 'Getting started with Vue',
      date: '2024-01-03',
      tags: ['vue', 'frontend'],
      readingTime: '5 min read',
    },
    {
      slug: 'backend-1',
      title: 'Node.js APIs',
      excerpt: 'Building REST APIs with Node',
      date: '2024-01-04',
      tags: ['nodejs', 'backend'],
      readingTime: '5 min read',
    },
  ];

  const userReadPosts = ['react-1', 'react-2']; // User has read two React posts

  const contentItems: ContentItem<PostMetadata>[] = posts.map((post) => ({
    id: post.slug,
    content: `${post.title} ${post.excerpt} ${post.tags.join(' ')}`,
    metadata: post,
  }));

  const recommender = createSemanticRecommender(contentItems);

  // Get diversified recommendations (not just more React posts)
  const diversified = recommender.findDiversifiedSimilar(
    userReadPosts,
    3,
    userReadPosts
  );

  console.log('\nDiversified Recommendations:');
  diversified.forEach((item) => {
    console.log(`- ${item.item.metadata?.title}`);
    console.log(`  Tags: ${item.item.metadata?.tags.join(', ')}`);
  });

  return diversified.map((r) => r.item.metadata!);
}

/**
 * Example 5: Search with Suggestions
 */
export function exampleSearchWithSuggestions() {
  const posts: PostMetadata[] = [
    {
      slug: 'typescript-intro',
      title: 'TypeScript Introduction',
      excerpt: 'Learn TypeScript basics',
      date: '2024-01-01',
      tags: ['typescript', 'programming'],
      readingTime: '5 min read',
    },
    {
      slug: 'typescript-advanced',
      title: 'TypeScript Advanced Topics',
      excerpt: 'Deep dive into TypeScript',
      date: '2024-01-05',
      tags: ['typescript', 'advanced'],
      readingTime: '5 min read',
    },
  ];

  const search = new SimilaritySearch<PostMetadata>(
    ['title', 'excerpt', 'tags'],
    {
      algorithm: 'hybrid',
    }
  );

  search.addDocuments(posts);

  // Get search suggestions as user types
  const partialQuery = 'type';
  const suggestions = search.getSuggestions(partialQuery, 5);

  console.log('\nSearch Suggestions for "type":');
  suggestions.forEach((suggestion) => {
    console.log(`- ${suggestion}`);
  });

  return suggestions;
}

/**
 * Example 6: Content Clustering
 */
export function exampleContentClustering() {
  const posts: PostMetadata[] = [
    // Frontend posts
    {
      slug: 'react-1',
      title: 'React Fundamentals',
      excerpt: 'Learn React basics',
      date: '2024-01-01',
      tags: ['react', 'frontend'],
      readingTime: '5 min read',
    },
    {
      slug: 'vue-1',
      title: 'Vue.js Guide',
      excerpt: 'Vue framework overview',
      date: '2024-01-02',
      tags: ['vue', 'frontend'],
      readingTime: '5 min read',
    },
    // Backend posts
    {
      slug: 'node-1',
      title: 'Node.js Basics',
      excerpt: 'Server-side JavaScript',
      date: '2024-01-03',
      tags: ['nodejs', 'backend'],
      readingTime: '5 min read',
    },
    {
      slug: 'python-1',
      title: 'Python API Development',
      excerpt: 'Building APIs with Python',
      date: '2024-01-04',
      tags: ['python', 'backend'],
      readingTime: '5 min read',
    },
  ];

  const contentItems: ContentItem<PostMetadata>[] = posts.map((post) => ({
    id: post.slug,
    content: `${post.title} ${post.excerpt} ${post.tags.join(' ')}`,
    metadata: post,
  }));

  const recommender = createSemanticRecommender(contentItems);

  // Cluster posts into 2 groups (frontend vs backend)
  const clusters = recommender.clusterItems(2);

  console.log('\nContent Clusters:');
  clusters.forEach((cluster, index) => {
    console.log(`\nCluster ${index + 1}:`);
    cluster.forEach((item) => {
      console.log(`  - ${item.metadata?.title} [${item.metadata?.tags.join(', ')}]`);
    });
  });

  return clusters;
}

/**
 * Run all examples
 */
export function runAllExamples() {
  console.log('=== similarity-ts Library Examples ===\n');

  console.log('1. Basic Search');
  exampleBasicSearch();

  console.log('\n2. Related Posts');
  exampleRelatedPosts();

  console.log('\n3. Tag-Based Recommendations');
  exampleTagBasedRecommendations();

  console.log('\n4. Diversified Recommendations');
  exampleDiversifiedRecommendations();

  console.log('\n5. Search with Suggestions');
  exampleSearchWithSuggestions();

  console.log('\n6. Content Clustering');
  exampleContentClustering();

  console.log('\n=== Examples Complete ===');
}
