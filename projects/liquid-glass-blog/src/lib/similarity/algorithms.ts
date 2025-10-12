/**
 * Similarity algorithms implementation
 */

/**
 * Calculate cosine similarity between two term frequency vectors
 */
export function cosineSimilarity(
  vector1: Record<string, number>,
  vector2: Record<string, number>
): number {
  // Get all unique terms
  const terms = new Set([...Object.keys(vector1), ...Object.keys(vector2)]);

  let dotProduct = 0;
  let magnitude1 = 0;
  let magnitude2 = 0;

  for (const term of terms) {
    const v1 = vector1[term] || 0;
    const v2 = vector2[term] || 0;

    dotProduct += v1 * v2;
    magnitude1 += v1 * v1;
    magnitude2 += v2 * v2;
  }

  magnitude1 = Math.sqrt(magnitude1);
  magnitude2 = Math.sqrt(magnitude2);

  if (magnitude1 === 0 || magnitude2 === 0) {
    return 0;
  }

  return dotProduct / (magnitude1 * magnitude2);
}

/**
 * Calculate Jaccard similarity between two token sets
 */
export function jaccardSimilarity(tokens1: string[], tokens2: string[]): number {
  const set1 = new Set(tokens1);
  const set2 = new Set(tokens2);

  const intersection = new Set([...set1].filter(x => set2.has(x)));
  const union = new Set([...set1, ...set2]);

  if (union.size === 0) {
    return 0;
  }

  return intersection.size / union.size;
}

/**
 * Calculate Levenshtein distance between two strings
 */
export function levenshteinDistance(str1: string, str2: string): number {
  const m = str1.length;
  const n = str2.length;

  if (m === 0) return n;
  if (n === 0) return m;

  const dp: number[][] = Array(m + 1)
    .fill(null)
    .map(() => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) {
    dp[i][0] = i;
  }

  for (let j = 0; j <= n; j++) {
    dp[0][j] = j;
  }

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = str1[i - 1] === str2[j - 1] ? 0 : 1;

      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,      // deletion
        dp[i][j - 1] + 1,      // insertion
        dp[i - 1][j - 1] + cost // substitution
      );
    }
  }

  return dp[m][n];
}

/**
 * Convert Levenshtein distance to similarity score (0-1)
 */
export function levenshteinSimilarity(str1: string, str2: string): number {
  const distance = levenshteinDistance(str1, str2);
  const maxLength = Math.max(str1.length, str2.length);

  if (maxLength === 0) {
    return 1;
  }

  return 1 - distance / maxLength;
}

/**
 * Calculate TF-IDF score for a term in a document
 */
export function calculateTfIdf(
  termFrequency: number,
  documentFrequency: number,
  totalDocuments: number
): number {
  if (documentFrequency === 0) {
    return 0;
  }

  const idf = Math.log(totalDocuments / documentFrequency);
  return termFrequency * idf;
}

/**
 * Calculate TF-IDF vector for a document
 */
export function calculateTfIdfVector(
  termFrequencies: Record<string, number>,
  documentFrequencies: Map<string, number>,
  totalDocuments: number
): Record<string, number> {
  const tfidf: Record<string, number> = {};

  for (const [term, tf] of Object.entries(termFrequencies)) {
    const df = documentFrequencies.get(term) || 0;
    tfidf[term] = calculateTfIdf(tf, df, totalDocuments);
  }

  return tfidf;
}

/**
 * Calculate Dice coefficient similarity
 */
export function diceCoefficientSimilarity(tokens1: string[], tokens2: string[]): number {
  const set1 = new Set(tokens1);
  const set2 = new Set(tokens2);

  const intersection = new Set([...set1].filter(x => set2.has(x)));

  if (set1.size + set2.size === 0) {
    return 0;
  }

  return (2 * intersection.size) / (set1.size + set2.size);
}

/**
 * Calculate BM25 score for document ranking
 */
export function bm25Score(
  queryTerms: string[],
  docTermFreq: Record<string, number>,
  docLength: number,
  avgDocLength: number,
  documentFrequencies: Map<string, number>,
  totalDocuments: number,
  k1: number = 1.5,
  b: number = 0.75
): number {
  let score = 0;

  for (const term of queryTerms) {
    const tf = docTermFreq[term] || 0;
    const df = documentFrequencies.get(term) || 0;

    if (df === 0) continue;

    const idf = Math.log((totalDocuments - df + 0.5) / (df + 0.5) + 1);
    const normalizedTf = (tf * (k1 + 1)) / (tf + k1 * (1 - b + b * (docLength / avgDocLength)));

    score += idf * normalizedTf;
  }

  return score;
}

/**
 * Calculate Euclidean distance between two vectors
 */
export function euclideanDistance(vector1: number[], vector2: number[]): number {
  if (vector1.length !== vector2.length) {
    throw new Error('Vectors must have the same dimension');
  }

  let sum = 0;
  for (let i = 0; i < vector1.length; i++) {
    const diff = vector1[i] - vector2[i];
    sum += diff * diff;
  }

  return Math.sqrt(sum);
}

/**
 * Calculate Euclidean similarity (normalized to 0-1 range)
 */
export function euclideanSimilarity(vector1: number[], vector2: number[]): number {
  const distance = euclideanDistance(vector1, vector2);
  // Convert distance to similarity score
  return 1 / (1 + distance);
}

/**
 * Calculate Manhattan (L1) distance between two vectors
 */
export function manhattanDistance(vector1: number[], vector2: number[]): number {
  if (vector1.length !== vector2.length) {
    throw new Error('Vectors must have the same dimension');
  }

  let sum = 0;
  for (let i = 0; i < vector1.length; i++) {
    sum += Math.abs(vector1[i] - vector2[i]);
  }

  return sum;
}

/**
 * Calculate Manhattan similarity (normalized to 0-1 range)
 */
export function manhattanSimilarity(vector1: number[], vector2: number[]): number {
  const distance = manhattanDistance(vector1, vector2);
  return 1 / (1 + distance);
}

/**
 * Calculate Chebyshev distance between two vectors
 */
export function chebyshevDistance(vector1: number[], vector2: number[]): number {
  if (vector1.length !== vector2.length) {
    throw new Error('Vectors must have the same dimension');
  }

  let max = 0;
  for (let i = 0; i < vector1.length; i++) {
    const diff = Math.abs(vector1[i] - vector2[i]);
    if (diff > max) {
      max = diff;
    }
  }

  return max;
}

/**
 * Normalize vector to unit length
 */
export function normalizeVector(vector: number[]): number[] {
  let magnitude = 0;
  for (const value of vector) {
    magnitude += value * value;
  }
  magnitude = Math.sqrt(magnitude);

  if (magnitude === 0) {
    return vector.map(() => 0);
  }

  return vector.map((value) => value / magnitude);
}

/**
 * Calculate dot product of two vectors
 */
export function dotProduct(vector1: number[], vector2: number[]): number {
  if (vector1.length !== vector2.length) {
    throw new Error('Vectors must have the same dimension');
  }

  let sum = 0;
  for (let i = 0; i < vector1.length; i++) {
    sum += vector1[i] * vector2[i];
  }

  return sum;
}

/**
 * Calculate vector magnitude (L2 norm)
 */
export function vectorMagnitude(vector: number[]): number {
  let sum = 0;
  for (const value of vector) {
    sum += value * value;
  }
  return Math.sqrt(sum);
}

/**
 * Calculate overlap coefficient similarity
 */
export function overlapSimilarity(tokens1: string[], tokens2: string[]): number {
  const set1 = new Set(tokens1);
  const set2 = new Set(tokens2);

  const intersection = new Set([...set1].filter((x) => set2.has(x)));
  const minSize = Math.min(set1.size, set2.size);

  if (minSize === 0) {
    return 0;
  }

  return intersection.size / minSize;
}

/**
 * Calculate weighted cosine similarity with term importance
 */
export function weightedCosineSimilarity(
  vector1: Record<string, number>,
  vector2: Record<string, number>,
  weights?: Record<string, number>
): number {
  const terms = new Set([...Object.keys(vector1), ...Object.keys(vector2)]);

  let dotProduct = 0;
  let magnitude1 = 0;
  let magnitude2 = 0;

  for (const term of terms) {
    const v1 = vector1[term] || 0;
    const v2 = vector2[term] || 0;
    const weight = weights?.[term] || 1.0;

    const weighted1 = v1 * weight;
    const weighted2 = v2 * weight;

    dotProduct += weighted1 * weighted2;
    magnitude1 += weighted1 * weighted1;
    magnitude2 += weighted2 * weighted2;
  }

  magnitude1 = Math.sqrt(magnitude1);
  magnitude2 = Math.sqrt(magnitude2);

  if (magnitude1 === 0 || magnitude2 === 0) {
    return 0;
  }

  return dotProduct / (magnitude1 * magnitude2);
}
