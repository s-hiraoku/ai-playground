# similarity-ts Implementation for Liquid Glass Blog

This document summarizes the similarity-ts library implementation for semantic search and content recommendations in the Liquid Glass Blog project.

## Overview

The similarity-ts library is a comprehensive TypeScript-based similarity and semantic search implementation located in `/src/lib/similarity/`. It provides powerful text similarity algorithms, vector operations, and content recommendation features.

## What Has Been Implemented

### 1. Enhanced Type System (`types.ts`)
- Extended `SimilarityAlgorithm` type with additional algorithms: `euclidean`, `manhattan`, `dice`, `overlap`
- Added `Vector` type for flexible vector representations
- Added `DistanceMetric` type for distance calculations
- Enhanced `SearchResult` interface with optional metadata
- Added `Embedding` interface for semantic embeddings
- Added `SimilarityMatrix` interface for precomputed similarities
- Added `RankingOptions` interface for advanced result ranking

### 2. Advanced Algorithms (`algorithms.ts`)

#### Distance Metrics
- `euclideanDistance()` - L2 distance between vectors
- `euclideanSimilarity()` - Normalized Euclidean similarity (0-1)
- `manhattanDistance()` - L1 (Manhattan) distance
- `manhattanSimilarity()` - Normalized Manhattan similarity
- `chebyshevDistance()` - Maximum coordinate distance

#### Vector Operations
- `normalizeVector()` - Convert vector to unit length
- `dotProduct()` - Calculate dot product of two vectors
- `vectorMagnitude()` - Calculate L2 norm

#### Similarity Metrics
- `overlapSimilarity()` - Overlap coefficient for sets
- `weightedCosineSimilarity()` - Cosine similarity with term importance weights

### 3. Text Vectorization (`vectorization.ts`)

#### Core Functions
- `textToVector()` - Convert text to TF-IDF vector
- `buildVocabulary()` - Extract vocabulary from document collection
- `buildDocumentFrequency()` - Calculate document frequencies
- `createEmbedding()` - Create embedding from text
- `createEmbeddings()` - Batch create embeddings

#### Vector Utilities
- `sparseToDense()` - Convert sparse to dense vector representation
- `denseToSparse()` - Convert dense to sparse vector representation
- `calculateCentroid()` - Calculate average of multiple vectors

#### Search Functions
- `findNearestNeighbors()` - K-nearest neighbors search
- `computeSimilarityMatrix()` - Precompute all pairwise similarities

### 4. Semantic Search (`semantic.ts`)

#### SemanticIndex Class
A powerful class for semantic content recommendations:

**Methods:**
- `addItems()` - Index content items
- `findSimilar()` - Find similar items to a query
- `findSimilarById()` - Find similar items by ID (uses precomputed matrix)
- `findDiversifiedSimilar()` - Get diverse recommendations
- `clusterItems()` - K-means clustering of content
- `getSimilarityMatrix()` - Get precomputed similarity matrix
- `size()` - Get number of indexed items
- `clear()` - Clear the index

**Features:**
- Automatic TF-IDF embedding creation
- Precomputed similarity matrix for fast lookups
- Diversified recommendations to avoid similar results
- K-means clustering for content organization

#### Helper Function
- `createSemanticRecommender()` - Quick way to create a semantic index

### 5. Blog Integration (`blogSearch.ts`)

Enhanced with new functions:

- `findRelatedPostsSemantic()` - Find related posts using semantic similarity (better than keyword matching)
- `findSimilarToMultiplePosts()` - Find posts similar to multiple reference posts (for "if you liked these" features)

Existing functions remain unchanged for backward compatibility:
- `searchBlogPosts()` - Search posts with similarity scoring
- `findRelatedPosts()` - Original related posts function
- `getBlogSearchSuggestions()` - Get search suggestions
- `filterPostsByTag()` - Filter by tag
- `getAllTags()` - Get all unique tags
- `getTrendingTags()` - Get popular tags

### 6. Documentation & Examples

#### README (`similarity/README.md`)
Comprehensive documentation including:
- Quick start guide
- Algorithm descriptions
- Configuration options
- Best practices
- Use cases
- API reference

#### Examples (`similarity/examples.ts`)
Six complete examples demonstrating:
1. Basic blog search
2. Finding related posts
3. Tag-based recommendations
4. Diversified recommendations
5. Search with suggestions
6. Content clustering

Each example includes sample data and expected output.

## File Structure

```
src/lib/similarity/
├── index.ts                  # Main exports
├── types.ts                  # Type definitions (enhanced)
├── algorithms.ts             # Similarity algorithms (enhanced)
├── preprocessing.ts          # Text preprocessing (existing)
├── SimilaritySearch.ts       # Main search class (enhanced)
├── vectorization.ts          # NEW: Text vectorization utilities
├── semantic.ts               # NEW: Semantic search & recommendations
├── examples.ts               # NEW: Usage examples
└── README.md                 # NEW: Documentation
```

## Usage Examples

### Basic Search
```typescript
import { SimilaritySearch } from '@/lib/similarity';

const search = new SimilaritySearch<PostMetadata>(
  ['title', 'excerpt', 'tags'],
  {
    algorithm: 'hybrid',
    boost: { title: 3, tags: 2, excerpt: 1 },
  }
);

search.addDocuments(posts);
const results = search.search('TypeScript tips', 10);
```

### Semantic Recommendations
```typescript
import { createSemanticRecommender } from '@/lib/similarity';

const contentItems = posts.map(post => ({
  id: post.slug,
  content: `${post.title} ${post.excerpt}`,
  metadata: post,
}));

const recommender = createSemanticRecommender(contentItems);
const similar = recommender.findSimilar(query, 5);
```

### Related Posts
```typescript
import { findRelatedPostsSemantic } from '@/lib/blogSearch';

const related = findRelatedPostsSemantic(currentPost, allPosts, 3);
```

## Algorithm Comparison

| Algorithm | Best For | Speed | Accuracy |
|-----------|----------|-------|----------|
| `cosine` | Document similarity | Fast | High |
| `jaccard` | Set comparisons | Very Fast | Medium |
| `dice` | Set overlap | Very Fast | Medium |
| `euclidean` | Vector similarity | Fast | Medium |
| `manhattan` | Vector distance | Fast | Medium |
| `tfidf` | Document ranking | Medium | High |
| `hybrid` | General search | Medium | Very High |
| `bm25` | Ranked retrieval | Medium | Very High |

## Performance Considerations

1. **Index Building**: O(n × m) where n = documents, m = average terms per document
2. **Search**: O(n) for linear search, O(log n) with optimizations
3. **Similarity Matrix**: O(n²) precomputation, O(1) lookup
4. **K-Means Clustering**: O(k × n × i × d) where k = clusters, i = iterations, d = dimensions

## Configuration Tips

### For Blog Search
```typescript
{
  algorithm: 'hybrid',  // Best overall results
  threshold: 0.1,       // Include loosely related posts
  stemming: true,       // Better word matching
  stopWords: true,      // Remove common words
  boost: {
    title: 3,          // Prioritize title matches
    tags: 2,           // Tags are important
    excerpt: 1         // Content is baseline
  }
}
```

### For Related Posts
```typescript
{
  algorithm: 'cosine',  // Good for similarity
  threshold: 0.2,       // More selective
  stemming: true,
  boost: {
    tags: 3,           // Tags are most important for related posts
    title: 2,
    excerpt: 1
  }
}
```

## Integration with Liquid Glass Blog

The similarity-ts library is ready to use in:

1. **Search Page**: Full-text semantic search
2. **Blog Post Page**: Related posts sidebar
3. **Tag Pages**: Similar posts in the same topic
4. **Homepage**: Recommended posts based on trending content
5. **Archive**: Content clustering by topic

## Next Steps

To use these features in your blog:

1. Import the functions you need:
   ```typescript
   import { searchBlogPosts, findRelatedPostsSemantic } from '@/lib/blogSearch';
   import { createSemanticRecommender } from '@/lib/similarity';
   ```

2. Use them in your components:
   ```typescript
   // In a search component
   const results = searchBlogPosts(query, allPosts);

   // In a blog post component
   const related = findRelatedPostsSemantic(currentPost, allPosts, 3);
   ```

3. See `src/lib/similarity/examples.ts` for complete working examples

## Testing

Run the examples:
```typescript
import { runAllExamples } from '@/lib/similarity/examples';

runAllExamples(); // Demonstrates all features with sample data
```

## Key Features

✅ Multiple similarity algorithms (8+ algorithms)
✅ Text preprocessing and normalization
✅ TF-IDF vectorization
✅ Semantic embeddings
✅ K-nearest neighbors search
✅ Similarity matrix computation
✅ Content clustering
✅ Diversified recommendations
✅ Comprehensive TypeScript types
✅ Detailed documentation
✅ Working examples

## Files Modified

1. `/src/lib/similarity/types.ts` - Enhanced with new types
2. `/src/lib/similarity/algorithms.ts` - Added vector operations
3. `/src/lib/similarity/SimilaritySearch.ts` - Updated config handling
4. `/src/lib/similarity/index.ts` - Added new exports
5. `/src/lib/blogSearch.ts` - Added semantic search functions

## Files Created

1. `/src/lib/similarity/vectorization.ts` - Text vectorization utilities
2. `/src/lib/similarity/semantic.ts` - Semantic search engine
3. `/src/lib/similarity/examples.ts` - Usage examples
4. `/src/lib/similarity/README.md` - Comprehensive documentation
5. `/SIMILARITY-TS-IMPLEMENTATION.md` - This file

---

**Implementation Date**: 2025-10-12
**Status**: Complete and ready to use
**Location**: `/projects/liquid-glass-blog/src/lib/similarity/`
