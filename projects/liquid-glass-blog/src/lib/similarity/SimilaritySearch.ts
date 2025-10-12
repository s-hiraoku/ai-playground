/**
 * Main SimilaritySearch class for semantic search functionality
 */

import {
  SearchResult,
  SearchMatch,
  SimilarityConfig,
  SimilarityAlgorithm,
  SearchIndex,
  TfIdfDocument,
} from './types';
import { preprocessText, calculateTermFrequency } from './preprocessing';
import {
  cosineSimilarity,
  jaccardSimilarity,
  levenshteinSimilarity,
  calculateTfIdfVector,
  bm25Score,
  diceCoefficientSimilarity,
} from './algorithms';

/**
 * SimilaritySearch - A flexible semantic search library
 * Supports multiple similarity algorithms for text-based search
 */
export class SimilaritySearch<T> {
  private documents: T[] = [];
  private index: SearchIndex<T> | null = null;
  private config: Required<SimilarityConfig>;
  private searchableFields: (keyof T)[] = [];

  constructor(
    searchableFields: (keyof T)[],
    config: SimilarityConfig = {}
  ) {
    this.searchableFields = searchableFields;
    this.config = {
      algorithm: config.algorithm || 'hybrid',
      threshold: config.threshold ?? 0.1,
      caseSensitive: config.caseSensitive ?? false,
      stemming: config.stemming ?? true,
      stopWords: config.stopWords ?? true,
      boost: config.boost || {},
      maxResults: config.maxResults ?? 100,
      includeMetadata: config.includeMetadata ?? false,
    };
  }

  /**
   * Add documents to the search index
   */
  addDocuments(documents: T[]): void {
    this.documents = documents;
    this.buildIndex();
  }

  /**
   * Build search index for efficient searching
   */
  private buildIndex(): void {
    const vectors: TfIdfDocument[] = [];
    const termFrequency = new Map<string, Map<string, number>>();
    const documentFrequency = new Map<string, number>();

    // First pass: calculate term frequencies
    this.documents.forEach((doc, idx) => {
      const text = this.extractText(doc);
      const tokens = preprocessText(text, {
        toLowerCase: !this.config.caseSensitive,
        removeStopWords: this.config.stopWords,
        stem: this.config.stemming,
      });

      const tf = calculateTermFrequency(tokens);
      const docId = String(idx);

      termFrequency.set(docId, new Map(Object.entries(tf)));

      // Update document frequency
      const uniqueTerms = new Set(tokens);
      uniqueTerms.forEach((term) => {
        documentFrequency.set(term, (documentFrequency.get(term) || 0) + 1);
      });
    });

    // Second pass: calculate TF-IDF vectors
    this.documents.forEach((doc, idx) => {
      const docId = String(idx);
      const tf = termFrequency.get(docId)!;
      const tfObj: Record<string, number> = {};

      tf.forEach((value, key) => {
        tfObj[key] = value;
      });

      const tfidfVector = calculateTfIdfVector(
        tfObj,
        documentFrequency,
        this.documents.length
      );

      // Calculate magnitude for cosine similarity
      let magnitude = 0;
      for (const value of Object.values(tfidfVector)) {
        magnitude += value * value;
      }
      magnitude = Math.sqrt(magnitude);

      vectors.push({
        id: docId,
        terms: tfidfVector,
        magnitude,
      });
    });

    this.index = {
      documents: this.documents,
      vectors,
      termFrequency,
      documentFrequency,
    };
  }

  /**
   * Extract searchable text from document
   */
  private extractText(doc: T): string {
    const parts: string[] = [];

    for (const field of this.searchableFields) {
      const value = doc[field];
      if (value && typeof value === 'string') {
        const boost = this.config.boost[String(field)] || 1;
        // Repeat text based on boost factor
        for (let i = 0; i < boost; i++) {
          parts.push(value);
        }
      }
    }

    return parts.join(' ');
  }

  /**
   * Search for similar documents
   */
  search(query: string, limit: number = 10): SearchResult<T>[] {
    if (!this.index || this.documents.length === 0) {
      return [];
    }

    const queryTokens = preprocessText(query, {
      toLowerCase: !this.config.caseSensitive,
      removeStopWords: this.config.stopWords,
      stem: this.config.stemming,
    });

    if (queryTokens.length === 0) {
      return [];
    }

    const results: SearchResult<T>[] = [];

    this.documents.forEach((doc, idx) => {
      const score = this.calculateSimilarity(doc, idx, queryTokens, query);

      if (score >= this.config.threshold) {
        results.push({
          item: doc,
          score,
          matches: this.findMatches(doc, query),
        });
      }
    });

    // Sort by score descending
    results.sort((a, b) => b.score - a.score);

    return results.slice(0, limit);
  }

  /**
   * Calculate similarity based on configured algorithm
   */
  private calculateSimilarity(
    doc: T,
    docIdx: number,
    queryTokens: string[],
    originalQuery: string
  ): number {
    const algorithm = this.config.algorithm;

    switch (algorithm) {
      case 'cosine':
        return this.calculateCosineSimilarity(docIdx, queryTokens);

      case 'jaccard':
        return this.calculateJaccardSimilarity(docIdx, queryTokens);

      case 'levenshtein':
        return this.calculateLevenshteinSimilarity(doc, originalQuery);

      case 'tfidf':
        return this.calculateTfIdfSimilarity(docIdx, queryTokens);

      case 'hybrid':
      default:
        return this.calculateHybridSimilarity(doc, docIdx, queryTokens, originalQuery);
    }
  }

  /**
   * Calculate cosine similarity
   */
  private calculateCosineSimilarity(docIdx: number, queryTokens: string[]): number {
    if (!this.index) return 0;

    const queryTf = calculateTermFrequency(queryTokens);
    const queryTfIdf = calculateTfIdfVector(
      queryTf,
      this.index.documentFrequency,
      this.documents.length
    );

    const docVector = this.index.vectors[docIdx];

    return cosineSimilarity(queryTfIdf, docVector.terms);
  }

  /**
   * Calculate Jaccard similarity
   */
  private calculateJaccardSimilarity(docIdx: number, queryTokens: string[]): number {
    const docText = this.extractText(this.documents[docIdx]);
    const docTokens = preprocessText(docText, {
      toLowerCase: !this.config.caseSensitive,
      removeStopWords: this.config.stopWords,
      stem: this.config.stemming,
    });

    return jaccardSimilarity(queryTokens, docTokens);
  }

  /**
   * Calculate Levenshtein similarity
   */
  private calculateLevenshteinSimilarity(doc: T, query: string): number {
    const docText = this.extractText(doc);
    return levenshteinSimilarity(
      query.toLowerCase(),
      docText.toLowerCase().slice(0, query.length * 3)
    );
  }

  /**
   * Calculate TF-IDF based similarity
   */
  private calculateTfIdfSimilarity(docIdx: number, queryTokens: string[]): number {
    if (!this.index) return 0;

    const docText = this.extractText(this.documents[docIdx]);
    const docTokens = preprocessText(docText, {
      toLowerCase: !this.config.caseSensitive,
      removeStopWords: this.config.stopWords,
      stem: this.config.stemming,
    });

    const docTf: Record<string, number> = {};
    docTokens.forEach((token) => {
      docTf[token] = (docTf[token] || 0) + 1;
    });

    const avgDocLength = this.documents.reduce((sum, doc) => {
      return sum + this.extractText(doc).split(/\s+/).length;
    }, 0) / this.documents.length;

    return bm25Score(
      queryTokens,
      docTf,
      docTokens.length,
      avgDocLength,
      this.index.documentFrequency,
      this.documents.length
    );
  }

  /**
   * Calculate hybrid similarity (combination of multiple algorithms)
   */
  private calculateHybridSimilarity(
    doc: T,
    docIdx: number,
    queryTokens: string[],
    originalQuery: string
  ): number {
    const cosine = this.calculateCosineSimilarity(docIdx, queryTokens);
    const jaccard = this.calculateJaccardSimilarity(docIdx, queryTokens);
    const dice = this.calculateDiceSimilarity(docIdx, queryTokens);

    // Weighted average
    return cosine * 0.5 + jaccard * 0.3 + dice * 0.2;
  }

  /**
   * Calculate Dice coefficient similarity
   */
  private calculateDiceSimilarity(docIdx: number, queryTokens: string[]): number {
    const docText = this.extractText(this.documents[docIdx]);
    const docTokens = preprocessText(docText, {
      toLowerCase: !this.config.caseSensitive,
      removeStopWords: this.config.stopWords,
      stem: this.config.stemming,
    });

    return diceCoefficientSimilarity(queryTokens, docTokens);
  }

  /**
   * Find specific matches in document fields
   */
  private findMatches(doc: T, query: string): SearchMatch[] {
    const matches: SearchMatch[] = [];
    const queryLower = query.toLowerCase();

    for (const field of this.searchableFields) {
      const value = doc[field];
      if (value && typeof value === 'string') {
        const valueLower = value.toLowerCase();

        // Check for direct substring match
        if (valueLower.includes(queryLower)) {
          matches.push({
            field: String(field),
            value: value,
            score: 1.0,
          });
        } else {
          // Check for token matches
          const valueTokens = preprocessText(value, {
            toLowerCase: true,
            removeStopWords: false,
            stem: false,
          });
          const queryTokens = preprocessText(query, {
            toLowerCase: true,
            removeStopWords: false,
            stem: false,
          });

          const matchCount = queryTokens.filter((qt) =>
            valueTokens.some((vt) => vt.includes(qt) || qt.includes(vt))
          ).length;

          if (matchCount > 0) {
            matches.push({
              field: String(field),
              value: value,
              score: matchCount / queryTokens.length,
            });
          }
        }
      }
    }

    return matches.sort((a, b) => b.score - a.score);
  }

  /**
   * Get suggestions based on partial query
   */
  getSuggestions(partialQuery: string, limit: number = 5): string[] {
    if (!partialQuery || partialQuery.length < 2) {
      return [];
    }

    const suggestions = new Set<string>();
    const queryLower = partialQuery.toLowerCase();

    for (const doc of this.documents) {
      for (const field of this.searchableFields) {
        const value = doc[field];
        if (value && typeof value === 'string') {
          const words = value.split(/\s+/);

          for (const word of words) {
            const wordLower = word.toLowerCase();
            if (wordLower.startsWith(queryLower) || wordLower.includes(queryLower)) {
              suggestions.add(word);
            }
          }
        }
      }

      if (suggestions.size >= limit * 2) {
        break;
      }
    }

    return Array.from(suggestions).slice(0, limit);
  }

  /**
   * Clear the search index
   */
  clear(): void {
    this.documents = [];
    this.index = null;
  }
}
