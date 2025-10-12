/**
 * Similarity Search Library (similarity-ts)
 * A comprehensive TypeScript-based semantic search and similarity computation library
 *
 * Features:
 * - Multiple similarity algorithms (cosine, jaccard, euclidean, manhattan, etc.)
 * - Text preprocessing and tokenization
 * - TF-IDF vectorization
 * - Semantic search with embeddings
 * - Related content recommendations
 * - Similarity matrix computation
 * - K-nearest neighbors search
 */

export { SimilaritySearch } from './SimilaritySearch';
export { SemanticIndex, createSemanticRecommender } from './semantic';
export type { ContentItem } from './semantic';

export * from './types';
export * from './algorithms';
export * from './preprocessing';
export * from './vectorization';
