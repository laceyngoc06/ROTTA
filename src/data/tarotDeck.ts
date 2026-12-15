import { MAJOR_ARCANA } from './majorArcana';
import { CUPS_CARDS } from './suits/cups';
import { PENTACLES_CARDS } from './suits/pentacles';
import { SWORDS_CARDS } from './suits/swords';
import { WANDS_CARDS } from './suits/wands';
import { TarotCardData } from '../types/tarot';

export const TAROT_DECK: TarotCardData[] = [
  ...MAJOR_ARCANA,
  ...CUPS_CARDS,
  ...PENTACLES_CARDS,
  ...WANDS_CARDS,
  ...SWORDS_CARDS,
];

export const SUIT_LABELS: Record<string, string> = {
  none: '大阿爾克那',
  cups: '聖杯牌組（水）',
  pentacles: '錢幣牌組（土）',
  wands: '權杖牌組（火）',
  swords: '寶劍牌組（風）',
};

export function getCardById(id: string): TarotCardData | undefined {
  return TAROT_DECK.find((c) => c.id === id);
}

export function shuffleDeck(deck: TarotCardData[]): TarotCardData[] {
  const copy = [...deck];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
