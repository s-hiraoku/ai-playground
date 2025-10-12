/**
 * Text vectorization utilities for semantic similarity
 * Part of the similarity-ts library
 */

import { preprocessText, calculateTermFrequency } from './preprocessing';
import { Embedding, Vector } from './types';

/**
 * Simple text-to-vector conversion using TF-IDF
 */
export function textToVector(
  text: string,
  vocabulary: string[],
  documentFrequency: Map<string, number>,
  totalDocuments: number
): number[] {
  const tokens = preprocessText(text, {
    toLowerCase: true,
    removeStopWords: true,
    stem: true,
  });

  const tf = calculateTermFrequency(tokens);
  const vector: number[] = new Array(vocabulary.length).fill(0);

  vocabulary.forEach((term, index) => {
    const termFreq = tf[term] || 0;
    const docFreq = documentFrequency.get(term) || 0;

    if (docFreq > 0) {
      const idf = Math.log(totalDocuments / docFreq);
      vector[index] = termFreq * idf;
    }
  });

  return vector;
}

/**
 * Build vocabulary from a collection of texts
 */
export function buildVocabulary(texts: string[], minFrequency: number = 2): string[] {
  const termCounts = new Map<string, number>();

  for (const text of texts) {
    const tokens = preprocessText(text, {
      toLowerCase: true,
      removeStopWords: true,
      stem: true,
    });

    const uniqueTokens = new Set(tokens);
    uniqueTokens.forEach((token) => {
      termCounts.set(token, (termCounts.get(token) || 0) + 1);
    });
  }

  // Filter by minimum frequency
  const vocabulary: string[] = [];
  termCounts.forEach((count, term) => {
    if (count >= minFrequency) {
      vocabulary.push(term);
    }
  });

  return vocabulary.sort();
}

/**
 * Create document frequency map from texts
 */
export function buildDocumentFrequency(texts: string[]): Map<string, number> {
  const documentFrequency = new Map<string, number>();

  for (const text of texts) {
    const tokens = preprocessText(text, {
      toLowerCase: true,
      removeStopWords: true,
      stem: true,
    });

    const uniqueTokens = new Set(tokens);
    uniqueTokens.forEach((token) => {
      documentFrequency.set(token, (documentFrequency.get(token) || 0) + 1);
    });
  }

  return documentFrequency;
}

/**
 * Convert sparse vector (Record) to dense vector (array)
 */
export function sparseToDense(
  sparseVector: Record<string, number>,
  vocabulary: string[]
): number[] {
  const denseVector = new Array(vocabulary.length).fill(0);

  vocabulary.forEach((term, index) => {
    denseVector[index] = sparseVector[term] || 0;
  });

  return denseVector;
}

/**
 * Convert dense vector (array) to sparse vector (Record)
 */
export function denseToSparse(
  denseVector: number[],
  vocabulary: string[]
): Record<string, number> {
  const sparseVector: Record<string, number> = {};

  vocabulary.forEach((term, index) => {
    if (denseVector[index] !== 0) {
      sparseVector[term] = denseVector[index];
    }
  });

  return sparseVector;
}

/**
 * Create embedding from text
 */
export function createEmbedding(
  text: string,
  vocabulary: string[],
  documentFrequency: Map<string, number>,
  totalDocuments: number,
  metadata?: Record<string, any>
): Embedding {
  const vector = textToVector(text, vocabulary, documentFrequency, totalDocuments);

  return {
    vector,
    text,
    metadata,
  };
}

/**
 * Batch create embeddings from multiple texts
 */
export function createEmbeddings(
  texts: string[],
  minFrequency: number = 2,
  metadata?: Record<string, any>[]
): Embedding[] {
  // Build vocabulary and document frequency
  const vocabulary = buildVocabulary(texts, minFrequency);
  const documentFrequency = buildDocumentFrequency(texts);

  // Create embeddings
  return texts.map((text, index) =>
    createEmbedding(text, vocabulary, documentFrequency, texts.length, metadata?.[index])
  );
}

/**
 * Calculate centroid (average) of multiple vectors
 */
export function calculateCentroid(vectors: number[][]): number[] {
  if (vectors.length === 0) {
    return [];
  }

  const dimension = vectors[0].length;
  const centroid = new Array(dimension).fill(0);

  for (const vector of vectors) {
    for (let i = 0; i < dimension; i++) {
      centroid[i] += vector[i];
    }
  }

  for (let i = 0; i < dimension; i++) {
    centroid[i] /= vectors.length;
  }

  return centroid;
}

/**
 * Find nearest neighbors using vector similarity
 */
export function findNearestNeighbors<T>(
  query: number[],
  items: Array<{ vector: number[]; item: T }>,
  k: number = 5,
  similarityFn: (v1: number[], v2: number[]) => number = cosineSimilarityDense
): Array<{ item: T; score: number }> {
  const results = items.map(({ vector, item }) => ({
    item,
    score: similarityFn(query, vector),
  }));

  results.sort((a, b) => b.score - a.score);

  return results.slice(0, k);
}

/**
 * Cosine similarity for dense vectors (arrays)
 */
function cosineSimilarityDense(vector1: number[], vector2: number[]): number {
  if (vector1.length !== vector2.length) {
    throw new Error('Vectors must have the same dimension');
  }

  let dotProduct = 0;
  let magnitude1 = 0;
  let magnitude2 = 0;

  for (let i = 0; i < vector1.length; i++) {
    dotProduct += vector1[i] * vector2[i];
    magnitude1 += vector1[i] * vector1[i];
    magnitude2 += vector2[i] * vector2[i];
  }

  magnitude1 = Math.sqrt(magnitude1);
  magnitude2 = Math.sqrt(magnitude2);

  if (magnitude1 === 0 || magnitude2 === 0) {
    return 0;
  }

  return dotProduct / (magnitude1 * magnitude2);
}

/**
 * Compute similarity matrix for a collection of items
 */
export function computeSimilarityMatrix<T>(
  items: Array<{ vector: number[]; item: T }>,
  similarityFn: (v1: number[], v2: number[]) => number = cosineSimilarityDense
): number[][] {
  const n = items.length;
  const matrix: number[][] = Array(n)
    .fill(null)
    .map(() => Array(n).fill(0));

  for (let i = 0; i < n; i++) {
    for (let j = i; j < n; j++) {
      if (i === j) {
        matrix[i][j] = 1.0;
      } else {
        const sim = similarityFn(items[i].vector, items[j].vector);
        matrix[i][j] = sim;
        matrix[j][i] = sim;
      }
    }
  }

  return matrix;
}
