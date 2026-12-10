import { VocabEntry } from '../types';
import { VOCAB_CHUNK_1, VocabTuple } from './vocabChunk1';
import { VOCAB_CHUNK_2 } from './vocabChunk2';
import { VOCAB_CHUNK_3 } from './vocabChunk3';
import { VOCAB_CHUNK_4 } from './vocabChunk4';
import { VOCAB_CHUNK_5 } from './vocabChunk5';
import { VOCAB_CHUNK_6 } from './vocabChunk6';

function buildDefaultExample(word: string, group: VocabEntry['group'], meaningEn: string): string {
  if (group === '-phobia') {
    return `Cadets overcome ${word.toLowerCase()} through progressive confidence drills during training.`;
  }
  if (group === '-cracy') {
    return `Political analysts contrasted constitutional governance with ${word.toLowerCase()} in modern history.`;
  }
  if (group === '-cide') {
    return `Legal scholars examined the precise definition of ${word.toLowerCase()} under criminal jurisprudence.`;
  }
  if (group === '-phile') {
    return `As a dedicated ${word.toLowerCase()}, she spent weekends curating rare collections.`;
  }
  if (group === 'PYQ Repeated') {
    return `In recent CDS and AFCAT papers, "${word}" (${meaningEn.toLowerCase()}) appeared in synonym-antonym sets.`;
  }
  return `Editorial analysts used "${word}" to convey "${meaningEn.toLowerCase()}" in a strategic policy brief.`;
}

function hydrateVocabulary(): VocabEntry[] {
  const rawChunks: VocabTuple[] = [
    ...VOCAB_CHUNK_1,
    ...VOCAB_CHUNK_2,
    ...VOCAB_CHUNK_3,
    ...VOCAB_CHUNK_4,
    ...VOCAB_CHUNK_5,
    ...VOCAB_CHUNK_6,
  ];

  const seen = new Map<string, VocabEntry>();

  rawChunks.forEach((tuple, index) => {
    const [word, meaningEn, meaningHi, synonym, antonym, rootExplanation, group, isRepeatedPyq, customExample] = tuple;
    const key = word.trim().toLowerCase();
    const existing = seen.get(key);

    if (existing) {
      // Preserve PYQ-repeated status if flagged in either chunk
      if (isRepeatedPyq && !existing.isRepeatedPyq) {
        existing.isRepeatedPyq = true;
      }
      return;
    }

    const safeSlug = key.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    seen.set(key, {
      id: `voc-${index + 1}-${safeSlug}`,
      word: word.trim(),
      meaningEn: meaningEn.trim(),
      meaningHi: meaningHi.trim(),
      synonym: synonym.trim(),
      antonym: antonym.trim(),
      example: customExample?.trim() || buildDefaultExample(word.trim(), group, meaningEn.trim()),
      rootExplanation: rootExplanation.trim(),
      group,
      isRepeatedPyq,
    });
  });

  return Array.from(seen.values());
}

export const VOCABULARY_DB: VocabEntry[] = hydrateVocabulary();

export const PYQ_REPEATED_VOCAB: VocabEntry[] = VOCABULARY_DB.filter(
  (entry) => entry.isRepeatedPyq || entry.group === 'PYQ Repeated'
);

export const VOCAB_GROUPS: VocabEntry['group'][] = [
  'PYQ Repeated',
  'Editorial High-Frequency',
  '-phobia',
  '-cracy',
  '-cide',
  '-phile',
  'Prefixes & Suffixes',
  'Classical Roots',
  'Confusing Pairs',
];
