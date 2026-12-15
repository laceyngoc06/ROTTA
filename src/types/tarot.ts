export type ArcanaType = 'major' | 'minor';

export type SuitType = 'cups' | 'pentacles' | 'wands' | 'swords' | 'none';

export type ElementType = '火' | '水' | '風' | '土' | '靈性';

export type ReadingTopic = 'general' | 'love' | 'career' | 'spiritual';

export interface TarotCardData {
  id: string;
  number: number;
  romanNumeral: string;
  nameEn: string;
  nameZh: string;
  arcana: ArcanaType;
  suit: SuitType;
  rank?: number; // 1-14 for minor arcana (1=Ace, 11=Page, 12=Knight, 13=Queen, 14=King)
  element: ElementType;
  astrology: string;
  uprightKeywords: string[];
  reversedKeywords: string[];
  symbolism: string;
  upright: {
    general: string;
    love: string;
    career: string;
    spiritual: string;
    advice: string;
  };
  reversed: {
    general: string;
    love: string;
    career: string;
    spiritual: string;
    advice: string;
  };
}

export interface SpreadPosition {
  index: number;
  label: string;
  shortLabel: string;
  description: string;
}

export interface TarotSpread {
  id: string;
  name: string;
  subtitle: string;
  cardCount: number;
  recommendedFor: string;
  positions: SpreadPosition[];
}

export interface DrawnCard {
  card: TarotCardData;
  positionIndex: number;
  isReversed: boolean;
  isRevealed: boolean;
}

export interface SavedReading {
  id: string;
  createdAt: string;
  spreadId: string;
  spreadName: string;
  topic: ReadingTopic;
  question: string;
  cards: Array<{
    cardId: string;
    positionIndex: number;
    isReversed: boolean;
  }>;
}
