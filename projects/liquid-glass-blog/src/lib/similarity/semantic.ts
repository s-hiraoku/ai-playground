/**
 * Semantic similarity module for content recommendations
 * Part of the similarity-ts library
 */

import {
  createEmbeddings,
  findNearestNeighbors,
  computeSimilarityMatrix,
  calculateCentroid,
} from './vectorization';
import { cosineSimilarity, weightedCosineSimilarity } from './algorithms';
import { SearchResult, SimilarityMatrix } from './types';

/**
 * Content item for semantic analysis
 */
export interface ContentItem<T = any> {
  id: string;
  content: string;
  metadata?: T;
}

/**
 * Semantic search index for efficient similarity computation
 */
export class SemanticIndex<T = any> {
  private items: ContentItem<T>[] = [];
  private embeddings: Array<{ vector: number[]; item: ContentItem<T> }> = [];
  private similarityMatrix: number[][] = [];

  /**
   * Add items to the semantic index
   */
  addItems(items: ContentItem<T>[]): void {
    this.items = items;

    // Create embeddings for all items
    const texts = items.map((item) => item.content);
    const embeddings = createEmbeddings(texts, 2);

    this.embeddings = embeddings.map((embedding, index) => ({
      vector: embedding.vector,
      item: items[index],
    }));

    // Precompute similarity matrix for fast lookups
    this.similarityMatrix = computeSimilarityMatrix(this.embeddings);
  }

  /**
   * Find similar items to a query text
   */
  findSimilar(
    query: string,
    limit: number = 5,
    excludeIds: string[] = []
  ): SearchResult<ContentItem<T>>[] {
    if (this.embeddings.length === 0) {
      return [];
    }

    // Create embedding for query
    const texts = [query, ...this.items.map((item) => item.content)];
    const embeddings = createEmbeddings(texts, 1);
    const queryVector = embeddings[0].vector;

    // Find nearest neighbors
    const filteredEmbeddings = this.embeddings.filter(
      (e) => !excludeIds.includes(e.item.id)
    );

    const neighbors = findNearestNeighbors(queryVector, filteredEmbeddings, limit);

    return neighbors.map((neighbor) => ({
      item: neighbor.item,
      score: neighbor.score,
      matches: [
        {
          field: 'content',
          value: neighbor.item.content.slice(0, 100),
          score: neighbor.score,
        },
      ],
    }));
  }

  /**
   * Find similar items to a given item by ID
   */
  findSimilarById(
    id: string,
    limit: number = 5
  ): SearchResult<ContentItem<T>>[] {
    const itemIndex = this.items.findIndex((item) => item.id === id);

    if (itemIndex === -1) {
      return [];
    }

    // Get similarities from precomputed matrix
    const similarities = this.similarityMatrix[itemIndex].map((score, index) => ({
      item: this.items[index],
      score,
    }));

    // Sort by score and exclude the item itself
    similarities.sort((a, b) => b.score - a.score);

    const results = similarities
      .filter((s) => s.item.id !== id)
      .slice(0, limit)
      .map((s) => ({
        item: s.item,
        score: s.score,
        matches: [
          {
            field: 'content',
            value: s.item.content.slice(0, 100),
            score: s.score,
          },
        ],
      }));

    return results;
  }

  /**
   * Get the full similarity matrix
   */
  getSimilarityMatrix(): SimilarityMatrix {
    return {
      items: this.items.map((item) => item.id),
      matrix: this.similarityMatrix,
    };
  }

  /**
   * Get items that are similar to multiple reference items (diversified recommendations)
   */
  findDiversifiedSimilar(
    referenceIds: string[],
    limit: number = 5,
    excludeIds: string[] = []
  ): SearchResult<ContentItem<T>>[] {
    if (referenceIds.length === 0 || this.embeddings.length === 0) {
      return [];
    }

    // Get vectors for reference items
    const referenceVectors = referenceIds
      .map((id) => {
        const index = this.items.findIndex((item) => item.id === id);
        return index !== -1 ? this.embeddings[index].vector : null;
      })
      .filter((v): v is number[] => v !== null);

    if (referenceVectors.length === 0) {
      return [];
    }

    // Calculate centroid of reference vectors
    const centroid = calculateCentroid(referenceVectors);

    // Find nearest neighbors to the centroid
    const filteredEmbeddings = this.embeddings.filter(
      (e) => !excludeIds.includes(e.item.id) && !referenceIds.includes(e.item.id)
    );

    const neighbors = findNearestNeighbors(centroid, filteredEmbeddings, limit * 2);

    // Diversify results - ensure variety
    const diversified: typeof neighbors = [];
    const seen = new Set<string>();

    for (const neighbor of neighbors) {
      // Check if this item is sufficiently different from already selected items
      let isDifferent = true;

      for (const selected of diversified) {
        // Simple diversity check - ensure items are not too similar
        // This is a simplified check; in production you might want more sophisticated logic
        if (neighbor.item.id === selected.item.id) {
          isDifferent = false;
          break;
        }
      }

      if (isDifferent && !seen.has(neighbor.item.id)) {
        diversified.push(neighbor);
        seen.add(neighbor.item.id);
      }

      if (diversified.length >= limit) {
        break;
      }
    }

    return diversified.map((neighbor) => ({
      item: neighbor.item,
      score: neighbor.score,
      matches: [
        {
          field: 'content',
          value: neighbor.item.content.slice(0, 100),
          score: neighbor.score,
        },
      ],
    }));
  }

  /**
   * Cluster items into groups based on similarity
   */
  clusterItems(numClusters: number = 5): Array<ContentItem<T>[]> {
    if (this.items.length === 0 || numClusters <= 0) {
      return [];
    }

    // Simple k-means clustering on embeddings
    const clusters: Array<ContentItem<T>[]> = Array(numClusters)
      .fill(null)
      .map(() => []);

    // Initialize centroids randomly
    const centroids: number[][] = [];
    const indices = new Set<number>();

    while (centroids.length < Math.min(numClusters, this.embeddings.length)) {
      const randomIndex = Math.floor(Math.random() * this.embeddings.length);
      if (!indices.has(randomIndex)) {
        centroids.push([...this.embeddings[randomIndex].vector]);
        indices.add(randomIndex);
      }
    }

    // Run k-means iterations
    const maxIterations = 10;

    for (let iter = 0; iter < maxIterations; iter++) {
      // Clear clusters
      clusters.forEach((cluster) => cluster.splice(0));

      // Assign items to nearest centroid
      for (const embedding of this.embeddings) {
        let nearestCluster = 0;
        let maxSimilarity = -1;

        for (let i = 0; i < centroids.length; i++) {
          const similarity = cosineSimilarityDense(embedding.vector, centroids[i]);
          if (similarity > maxSimilarity) {
            maxSimilarity = similarity;
            nearestCluster = i;
          }
        }

        clusters[nearestCluster].push(embedding.item);
      }

      // Update centroids
      for (let i = 0; i < centroids.length; i++) {
        if (clusters[i].length > 0) {
          const clusterVectors = clusters[i].map((item) => {
            const index = this.items.indexOf(item);
            return this.embeddings[index].vector;
          });

          centroids[i] = calculateCentroid(clusterVectors);
        }
      }
    }

    return clusters.filter((cluster) => cluster.length > 0);
  }

  /**
   * Get the number of indexed items
   */
  size(): number {
    return this.items.length;
  }

  /**
   * Clear the index
   */
  clear(): void {
    this.items = [];
    this.embeddings = [];
    this.similarityMatrix = [];
  }
}

/**
 * Helper function: Cosine similarity for dense vectors
 */
function cosineSimilarityDense(vector1: number[], vector2: number[]): number {
  if (vector1.length !== vector2.length || vector1.length === 0) {
    return 0;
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
 * Create a semantic similarity recommender
 */
export function createSemanticRecommender<T>(
  items: ContentItem<T>[]
): SemanticIndex<T> {
  const index = new SemanticIndex<T>();
  index.addItems(items);
  return index;
}
