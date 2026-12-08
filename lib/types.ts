export interface Character {
  id: string;
  name: string;
  /** Short vibe title, e.g. "genius with a soft spot for drama" */
  title: string;
  keywords: [string, string, string];
  /** 2-3 sentences, relatable tone, why this character matches */
  description: string;
  /** One aesthetic line for the share card */
  quote: string;
  symbol: string;
  gradient: [string, string];
  /** id of the best-match buddy character */
  buddy: string;
}

export interface QuizOption {
  text: string;
  /** characterId -> points (2 = strong match, 1 = secondary) */
  scores: Record<string, number>;
}

export interface QuizQuestion {
  text: string;
  /** value questions break ties */
  isValue?: boolean;
  options: QuizOption[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface QuizConfig {
  slug: string;
  name: string;
  /** Short grouping label shown as a badge, e.g. "Relationships" */
  badge: string;
  category: string;
  h1: string;
  tagline: string;
  cardHook: string;
  symbol: string;
  gradient: [string, string];
  metaTitle: string;
  metaDescription: string;
  characters: Character[];
  questions: QuizQuestion[];
  faq: FaqItem[];
  /** slugs of quizzes to cross-promote on the result screen */
  related: string[];
}
