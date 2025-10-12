/**
 * Types for the similarity-based search library (similarity-ts)
 * Enhanced TypeScript similarity library for semantic search and vector operations
 */

/**
 * Similarity algorithm types
 */
export type SimilarityAlgorithm =
  | 'cosine'
  | 'jaccard'
  | 'levenshtein'
  | 'tfidf'
  | 'hybrid'
  | 'euclidean'
  | 'manhattan'
  | 'dice'
  | 'overlap';

/**
 * Vector types for similarity calculations
 */
export type Vector = number[] | Record<string, number>;

/**
 * Distance metric types
 */
export type DistanceMetric = 'euclidean' | 'manhattan' | 'cosine' | 'chebyshev';

/**
 * Search result with similarity score
 */
export interface SearchResult<T> {
  item: T;
  score: number;
  matches: SearchMatch[];
  metadata?: Record<string, any>;
}

/**
 * Individual match information
 */
export interface SearchMatch {
  field: string;
  value: string;
  score: number;
  highlights?: string[];
}

/**
 * Configuration for similarity search
 */
export interface SimilarityConfig {
  algorithm?: SimilarityAlgorithm;
  threshold?: number;
  caseSensitive?: boolean;
  stemming?: boolean;
  stopWords?: boolean;
  boost?: Record<string, number>;
  maxResults?: number;
  includeMetadata?: boolean;
}

/**
 * Text preprocessing options
 */
export interface PreprocessOptions {
  toLowerCase?: boolean;
  removeStopWords?: boolean;
  stem?: boolean;
  removeSpecialChars?: boolean;
  removePunctuation?: boolean;
  normalizeWhitespace?: boolean;
  minTokenLength?: number;
}

/**
 * TF-IDF document representation
 */
export interface TfIdfDocument {
  id: string;
  terms: Record<string, number>;
  magnitude: number;
  metadata?: Record<string, any>;
}

/**
 * Search index for efficient searching
 */
export interface SearchIndex<T> {
  documents: T[];
  vectors: TfIdfDocument[];
  termFrequency: Map<string, Map<string, number>>;
  documentFrequency: Map<string, number>;
  invertedIndex?: Map<string, Set<number>>;
}

/**
 * Embedding vector (for semantic search)
 */
export interface Embedding {
  vector: number[];
  text: string;
  metadata?: Record<string, any>;
}

/**
 * Similarity matrix for comparing multiple items
 */
export interface SimilarityMatrix {
  items: string[];
  matrix: number[][];
}

/**
 * Ranking options for search results
 */
export interface RankingOptions {
  sortBy?: 'score' | 'date' | 'relevance';
  ascending?: boolean;
  diversify?: boolean;
  diversityThreshold?: number;
}
