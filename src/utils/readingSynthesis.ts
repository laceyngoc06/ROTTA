import { DrawnCard, ElementType, ReadingTopic, TarotSpread } from '../types/tarot';

export interface ReadingSynthesis {
  headline: string;
  energyOverview: string;
  elementalSummary: string;
  arcanaBalance: string;
  actionableConclusion: string;
  elementCounts: Record<ElementType, number>;
  majorCount: number;
  reversedCount: number;
}

const ELEMENT_DESCRIPTIONS: Record<ElementType, string> = {
  火: '火元素（權杖牌組）能量最為顯著，代表行動衝勁、熱情魄力以及快速推進局勢的動能。',
  水: '水元素（聖杯牌組）能量佔據主導，凸顯內在情感、深層直覺、心靈療癒與人際連結的重要性。',
  風: '風元素（寶劍牌組）為主要基調，提醒你保持思維清晰、坦率溝通並以客觀理智做出判斷。',
  土: '土元素（錢幣牌組）支撐著整組牌陣，強調務實落地、紀律累積、財務規劃與穩健根基。',
  靈性: '靈性精神能量濃厚，反映出一次深刻且具長遠意義的內在覺醒。',
};

export function synthesizeReading(
  drawnCards: DrawnCard[],
  spread: TarotSpread,
  topic: ReadingTopic,
  question: string
): ReadingSynthesis {
  const elementCounts: Record<ElementType, number> = {
    火: 0,
    水: 0,
    風: 0,
    土: 0,
    靈性: 0,
  };

  let majorCount = 0;
  let reversedCount = 0;

  drawnCards.forEach((d) => {
    elementCounts[d.card.element] = (elementCounts[d.card.element] || 0) + 1;
    if (d.card.arcana === 'major') majorCount += 1;
    if (d.isReversed) reversedCount += 1;
  });

  const sortedElements = (Object.entries(elementCounts) as Array<[ElementType, number]>)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1]);

  const dominantElement = sortedElements[0]?.[0] || '風';
  const total = drawnCards.length;

  let arcanaBalance = '';
  if (total === 1) {
    arcanaBalance =
      majorCount === 1
        ? '抽到大阿爾克那牌面，顯示今日的核心訊息牽動著較深層的人生課題或重要轉折，不只是日常瑣事。'
        : '抽到小阿爾克那牌面，反映出當下是貼近日常、你完全能透過實際行動主動調整的處境。';
  } else if (majorCount >= Math.ceil(total * 0.6)) {
    arcanaBalance = `牌陣中有 ${majorCount}/${total} 張屬於大阿爾克那——這代表你正處於深具意義的生命轉折點，需要傾聽直覺與長遠課題。`;
  } else if (majorCount === 0) {
    arcanaBalance =
      '整組牌皆為小阿爾克那，說明眼前的局勢發展高度掌握在你自己的日常選擇與具體行動之中。';
  } else {
    arcanaBalance = `${majorCount} 張大阿爾克那與 ${total - majorCount} 張小阿爾克那交織呈現，兼顧了宏觀的生命課題與眼前的實務調整方向。`;
  }

  const orientationNote =
    reversedCount === 0
      ? '牌面全數為正位，象徵整體能量流動相當順暢且訊息清晰直接。'
      : reversedCount === total
        ? '全數呈現逆位，溫和提醒你現階段宜先向內梳理卡點與顧慮，待整理就緒後再大步行動。'
        : `牌陣中出現 ${reversedCount} 張逆位牌，指出部分環節需要放慢步調調整、或留意尚未察覺的內在盲點。`;

  const lastCard = drawnCards[drawnCards.length - 1];
  const lastContent = lastCard.isReversed ? lastCard.card.reversed : lastCard.card.upright;
  const firstCard = drawnCards[0];

  const topicPhrase =
    topic === 'love'
      ? '感情與人際互動層面'
      : topic === 'career'
        ? '事業發展與財務規劃'
        : topic === 'spiritual'
          ? '心靈成長與自我療癒之旅'
          : '當下的綜合運勢全貌';

  const questionContext = question.trim()
    ? `針對你心中的提問「${question.trim()}」，透過「${spread.name}」，故事從 ${firstCard.card.nameZh}（${firstCard.isReversed ? '逆位' : '正位'}）展開，最終匯聚於 ${lastCard.card.nameZh}。`
    : `就${topicPhrase}而言，「${spread.name}」描繪出從 ${firstCard.card.nameZh} 走向 ${lastCard.card.nameZh} 的清晰脈絡。`;

  const headline =
    total === 1
      ? `${firstCard.card.nameZh} — ${firstCard.isReversed ? firstCard.card.reversedKeywords[0] : firstCard.card.uprightKeywords[0]}`
      : `從「${firstCard.card.nameZh}」邁向「${lastCard.card.nameZh}」`;

  return {
    headline,
    energyOverview: `${questionContext} ${orientationNote}`,
    elementalSummary: ELEMENT_DESCRIPTIONS[dominantElement],
    arcanaBalance,
    actionableConclusion: lastContent.advice,
    elementCounts,
    majorCount,
    reversedCount,
  };
}

export function getCardTopicMeaning(drawn: DrawnCard, topic: ReadingTopic): string {
  const side = drawn.isReversed ? drawn.card.reversed : drawn.card.upright;
  return side[topic];
}
