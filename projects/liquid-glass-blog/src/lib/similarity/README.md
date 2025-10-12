# similarity-ts

A comprehensive TypeScript library for text similarity, semantic search, and content recommendations.

## Features

- **Multiple Similarity Algorithms**: Cosine, Jaccard, Dice, Levenshtein, TF-IDF, BM25, Euclidean, Manhattan, and more
- **Text Preprocessing**: Tokenization, stemming, stop word removal, normalization
- **Vector Operations**: Dense and sparse vector support, normalization, distance metrics
- **Semantic Search**: TF-IDF based embeddings and semantic similarity
- **Content Recommendations**: Related content discovery, diversified recommendations
- **Similarity Matrix**: Precomputed similarity matrices for efficient lookups
- **K-Nearest Neighbors**: Fast nearest neighbor search
- **Clustering**: K-means clustering based on semantic similarity

## Installation

The similarity-ts library is already included in this project under `/src/lib/similarity/`.

## Quick Start

### Basic Text Similarity

```typescript
import { cosineSimilarity, jaccardSimilarity } from '@/lib/similarity';

// Cosine similarity with term frequency vectors
const vector1 = { hello: 2, world: 1, typescript: 1 };
const vector2 = { hello: 1, world: 2, javascript: 1 };

const similarity = cosineSimilarity(vector1, vector2);
console.log(`Similarity: ${similarity}`); // 0.75 (example)

// Jaccard similarity with token arrays
const tokens1 = ['hello', 'world', 'typescript'];
const tokens2 = ['hello', 'world', 'javascript'];

const jaccardSim = jaccardSimilarity(tokens1, tokens2);
console.log(`Jaccard Similarity: ${jaccardSim}`); // 0.5
```

### Search with SimilaritySearch

```typescript
import { SimilaritySearch } from '@/lib/similarity';

interface Post {
  title: string;
  excerpt: string;
  tags: string[];
}

const posts: Post[] = [
  {
    title: 'Introduction to TypeScript',
    excerpt: 'Learn the basics of TypeScript',
    tags: ['typescript', 'programming'],
  },
  {
    title: 'Advanced React Patterns',
    excerpt: 'Explore advanced React techniques',
    tags: ['react', 'javascript'],
  },
  // ... more posts
];

// Create search index
const search = new SimilaritySearch<Post>(
  ['title', 'excerpt', 'tags'], // searchable fields
  {
    algorithm: 'hybrid',
    threshold: 0.1,
    stemming: true,
    stopWords: true,
    boost: {
      title: 3,    // Title matches are 3x more important
      tags: 2,     // Tags are 2x more important
      excerpt: 1,  // Excerpt has normal weight
    },
  }
);

search.addDocuments(posts);

// Search
const results = search.search('TypeScript programming', 5);

results.forEach((result) => {
  console.log(`Score: ${result.score.toFixed(2)}`);
  console.log(`Title: ${result.item.title}`);
  console.log(`Matches:`, result.matches);
});
```

### Semantic Recommendations

```typescript
import { createSemanticRecommender, type ContentItem } from '@/lib/similarity';

interface BlogPost {
  slug: string;
  title: string;
  content: string;
}

const posts: BlogPost[] = [
  // ... your blog posts
];

// Convert to content items
const contentItems: ContentItem<BlogPost>[] = posts.map((post) => ({
  id: post.slug,
  content: `${post.title} ${post.content}`,
  metadata: post,
}));

// Create semantic recommender
const recommender = createSemanticRecommender(contentItems);

// Find similar posts to a query
const query = 'machine learning neural networks';
const similar = recommender.findSimilar(query, 5);

console.log('Similar posts:', similar);

// Find similar posts by ID
const similarById = recommender.findSimilarById('my-post-slug', 5);

console.log('Related posts:', similarById);

// Find diversified recommendations
const diversified = recommender.findDiversifiedSimilar(
  ['post-1', 'post-2'], // reference post IDs
  5, // limit
  ['post-3'] // exclude these IDs
);

console.log('Diversified recommendations:', diversified);
```

### Vector Operations

```typescript
import {
  euclideanDistance,
  euclideanSimilarity,
  manhattanDistance,
  normalizeVector,
  dotProduct,
} from '@/lib/similarity';

const vector1 = [1, 2, 3, 4];
const vector2 = [2, 3, 4, 5];

// Distance metrics
const eucDist = euclideanDistance(vector1, vector2);
const manDist = manhattanDistance(vector1, vector2);

// Similarity scores
const eucSim = euclideanSimilarity(vector1, vector2);

// Vector operations
const normalized = normalizeVector(vector1);
const dot = dotProduct(vector1, vector2);

console.log('Euclidean Distance:', eucDist);
console.log('Manhattan Distance:', manDist);
console.log('Euclidean Similarity:', eucSim);
console.log('Normalized Vector:', normalized);
console.log('Dot Product:', dot);
```

### Text Vectorization

```typescript
import {
  buildVocabulary,
  buildDocumentFrequency,
  textToVector,
  createEmbeddings,
} from '@/lib/similarity';

const documents = [
  'The quick brown fox jumps over the lazy dog',
  'A fast brown fox leaps over a sleepy dog',
  'The lazy cat sits on the mat',
];

// Build vocabulary
const vocabulary = buildVocabulary(documents, 1);
console.log('Vocabulary:', vocabulary);

// Build document frequency
const docFreq = buildDocumentFrequency(documents);
console.log('Document Frequency:', docFreq);

// Convert text to vector
const vector = textToVector(
  'The brown fox',
  vocabulary,
  docFreq,
  documents.length
);
console.log('Vector:', vector);

// Create embeddings for all documents
const embeddings = createEmbeddings(documents);
console.log('Embeddings:', embeddings);
```

### Similarity Matrix

```typescript
import { createSemanticRecommender } from '@/lib/similarity';

const contentItems = [
  { id: '1', content: 'TypeScript programming language' },
  { id: '2', content: 'JavaScript web development' },
  { id: '3', content: 'Python data science' },
  { id: '4', content: 'TypeScript and JavaScript frameworks' },
];

const recommender = createSemanticRecommender(contentItems);

// Get similarity matrix
const matrix = recommender.getSimilarityMatrix();

console.log('Items:', matrix.items);
console.log('Similarity Matrix:', matrix.matrix);

// Example output:
// matrix.matrix[0][3] = 0.85 (high similarity between TypeScript and TS/JS frameworks)
// matrix.matrix[0][2] = 0.12 (low similarity between TypeScript and Python)
```

### Clustering

```typescript
import { createSemanticRecommender } from '@/lib/similarity';

const contentItems = [
  // ... many content items
];

const recommender = createSemanticRecommender(contentItems);

// Cluster items into 5 groups
const clusters = recommender.clusterItems(5);

clusters.forEach((cluster, index) => {
  console.log(`Cluster ${index + 1}: ${cluster.length} items`);
  cluster.slice(0, 3).forEach((item) => {
    console.log(`  - ${item.id}`);
  });
});
```

## Algorithms

### Cosine Similarity
Measures the cosine of the angle between two vectors. Range: [0, 1]

### Jaccard Similarity
Ratio of intersection to union of two sets. Range: [0, 1]

### Dice Coefficient
Similar to Jaccard but gives more weight to matches. Range: [0, 1]

### Levenshtein Distance
Edit distance between two strings. Lower is more similar.

### TF-IDF
Term Frequency-Inverse Document Frequency for document ranking.

### BM25
Best Matching 25, an advanced ranking function based on TF-IDF.

### Euclidean Distance
Straight-line distance between two points in vector space.

### Manhattan Distance
Sum of absolute differences between vector components.

### Overlap Coefficient
Ratio of intersection to smaller set size.

## Configuration Options

### SimilaritySearch Config

```typescript
interface SimilarityConfig {
  algorithm?: 'cosine' | 'jaccard' | 'levenshtein' | 'tfidf' | 'hybrid' | 'euclidean' | 'manhattan' | 'dice' | 'overlap';
  threshold?: number;           // Minimum similarity score (0-1)
  caseSensitive?: boolean;      // Case-sensitive matching
  stemming?: boolean;           // Apply word stemming
  stopWords?: boolean;          // Remove stop words
  boost?: Record<string, number>; // Field importance weights
  maxResults?: number;          // Maximum results to return
  includeMetadata?: boolean;    // Include metadata in results
}
```

### Preprocessing Options

```typescript
interface PreprocessOptions {
  toLowerCase?: boolean;         // Convert to lowercase
  removeStopWords?: boolean;     // Remove common words
  stem?: boolean;                // Apply stemming
  removeSpecialChars?: boolean;  // Remove special characters
  removePunctuation?: boolean;   // Remove punctuation
  normalizeWhitespace?: boolean; // Normalize whitespace
  minTokenLength?: number;       // Minimum token length
}
```

## Best Practices

1. **Choose the Right Algorithm**
   - Use `hybrid` for general-purpose search
   - Use `cosine` for document similarity
   - Use `jaccard` for set-based comparisons
   - Use `bm25`/`tfidf` for ranked search results

2. **Tune the Threshold**
   - Higher threshold (0.5-1.0): Only very similar items
   - Medium threshold (0.2-0.5): Moderately similar items
   - Low threshold (0.05-0.2): Include loosely related items

3. **Use Field Boosting**
   - Boost important fields (e.g., title: 3, tags: 2)
   - Helps prioritize matches in specific fields

4. **Preprocessing**
   - Enable stemming for better recall
   - Enable stop word removal for cleaner results
   - Use normalization for consistent matching

5. **Performance**
   - Build index once, search many times
   - Use semantic index for repeated similarity queries
   - Consider precomputing similarity matrix for small datasets

## Use Cases

### Blog Search
```typescript
import { searchBlogPosts } from '@/lib/blogSearch';

const results = searchBlogPosts('TypeScript tips', allPosts, 10);
```

### Related Posts
```typescript
import { findRelatedPostsSemantic } from '@/lib/blogSearch';

const related = findRelatedPostsSemantic(currentPost, allPosts, 3);
```

### Content Clustering
```typescript
const recommender = createSemanticRecommender(contentItems);
const clusters = recommender.clusterItems(5);
```

### Duplicate Detection
```typescript
const search = new SimilaritySearch(fields, { algorithm: 'cosine', threshold: 0.9 });
const duplicates = search.search(item.content, 5);
```

## API Reference

See individual function JSDoc comments for detailed parameter descriptions and return types.

## License

Part of the Liquid Glass Blog project.
