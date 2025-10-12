/**
 * Text preprocessing utilities for similarity search
 */

import { PreprocessOptions } from './types';

/**
 * Common English stop words
 */
const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from',
  'has', 'he', 'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the',
  'to', 'was', 'will', 'with', 'the', 'this', 'but', 'they', 'have',
  'had', 'what', 'when', 'where', 'who', 'which', 'why', 'how'
]);

/**
 * Simple stemmer using Porter Stemmer rules (simplified)
 */
export function stem(word: string): string {
  // Simple suffix removal rules
  const suffixes = [
    { pattern: /ies$/, replacement: 'y' },
    { pattern: /ied$/, replacement: 'y' },
    { pattern: /s$/, replacement: '' },
    { pattern: /ing$/, replacement: '' },
    { pattern: /ed$/, replacement: '' },
    { pattern: /ly$/, replacement: '' },
    { pattern: /tion$/, replacement: 'tion' },
    { pattern: /sion$/, replacement: 'sion' },
  ];

  for (const { pattern, replacement } of suffixes) {
    if (pattern.test(word) && word.length > 4) {
      return word.replace(pattern, replacement);
    }
  }

  return word;
}

/**
 * Tokenize text into words
 */
export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(token => token.length > 0);
}

/**
 * Remove stop words from token array
 */
export function removeStopWords(tokens: string[]): string[] {
  return tokens.filter(token => !STOP_WORDS.has(token));
}

/**
 * Preprocess text according to options
 */
export function preprocessText(
  text: string,
  options: PreprocessOptions = {}
): string[] {
  const {
    toLowerCase = true,
    removeStopWords: shouldRemoveStopWords = true,
    stem: shouldStem = false,
    removeSpecialChars = true,
  } = options;

  let processed = text;

  if (toLowerCase) {
    processed = processed.toLowerCase();
  }

  if (removeSpecialChars) {
    processed = processed.replace(/[^\w\s]/g, ' ');
  }

  let tokens = processed.split(/\s+/).filter(token => token.length > 0);

  if (shouldRemoveStopWords) {
    tokens = removeStopWords(tokens);
  }

  if (shouldStem) {
    tokens = tokens.map(stem);
  }

  return tokens;
}

/**
 * Generate n-grams from tokens
 */
export function generateNGrams(tokens: string[], n: number = 2): string[] {
  const ngrams: string[] = [];

  for (let i = 0; i <= tokens.length - n; i++) {
    ngrams.push(tokens.slice(i, i + n).join(' '));
  }

  return ngrams;
}

/**
 * Calculate term frequency for a document
 */
export function calculateTermFrequency(tokens: string[]): Record<string, number> {
  const tf: Record<string, number> = {};

  for (const token of tokens) {
    tf[token] = (tf[token] || 0) + 1;
  }

  // Normalize by document length
  const docLength = tokens.length;
  for (const term in tf) {
    tf[term] = tf[term] / docLength;
  }

  return tf;
}
