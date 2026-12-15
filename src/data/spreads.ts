import { ReadingTopic, TarotSpread } from '../types/tarot';

export const TAROT_SPREADS: TarotSpread[] = [
  {
    id: 'daily-one',
    name: '單張牌陣 — 今日核心指引',
    subtitle: '簡潔直覺 · 當日能量焦點',
    cardCount: 1,
    recommendedFor: '適合日常快速詢問、掌握今日重心或接收直覺提醒。',
    positions: [
      {
        index: 0,
        label: '核心訊息',
        shortLabel: 'I. 核心訊息',
        description: '此刻對你最重要的一股能量、提醒或行動方向。',
      },
    ],
  },
  {
    id: 'past-present-future',
    name: '三張牌陣 — 過去 · 現在 · 未來',
    subtitle: '時間流動 · 事件發展脈絡',
    cardCount: 3,
    recommendedFor: '看清事情的來龍去脈、當前處境與接下來的自然趨勢。',
    positions: [
      {
        index: 0,
        label: '過去根源',
        shortLabel: 'I. 過去',
        description: '塑造現況的過往事件、選擇或累積下來的基礎。',
      },
      {
        index: 1,
        label: '現在處境',
        shortLabel: 'II. 現在',
        description: '眼前正在發生的課題、你的心境與手邊擁有的資源。',
      },
      {
        index: 2,
        label: '未來趨勢',
        shortLabel: 'III. 未來',
        description: '若維持目前方向發展下去，最有可能浮現的結果與局面。',
      },
    ],
  },
  {
    id: 'love-connection',
    name: '三張牌陣 — 情感與關係連結',
    subtitle: '雙向互動 · 關係發展展望',
    cardCount: 3,
    recommendedFor: '探索你與對方真實的內在感受、互動狀態以及未來走向。',
    positions: [
      {
        index: 0,
        label: '你的狀態',
        shortLabel: 'I. 你的心境',
        description: '你帶入這段關係的情感、期待與真實想法。',
      },
      {
        index: 1,
        label: '對方的視角',
        shortLabel: 'II. 對方狀態',
        description: '對方的內心感受、立場以及目前對這段連結的態度。',
      },
      {
        index: 2,
        label: '關係展望',
        shortLabel: 'III. 關係走向',
        description: '彼此之間的交會點與這段關係接下來的自然發展。',
      },
    ],
  },
  {
    id: 'crossroads-five',
    name: '五張牌陣 — 十字路口與抉擇',
    subtitle: '深度解析 · 具體行動建議',
    cardCount: 5,
    recommendedFor: '適合面對重大事業選擇、財務規劃、方向轉換或釐清困局。',
    positions: [
      {
        index: 0,
        label: '問題核心',
        shortLabel: 'I. 核心現況',
        description: '眼前課題或抉擇背後最真實的本質。',
      },
      {
        index: 1,
        label: '潛在阻礙',
        shortLabel: 'II. 潛在阻礙',
        description: '需要留意的盲點、內在恐懼或外在干擾因素。',
      },
      {
        index: 2,
        label: '支持資源',
        shortLabel: 'III. 潛能助力',
        description: '你已具備的優勢、貴人協助或可運用的機會。',
      },
      {
        index: 3,
        label: '行動建議',
        shortLabel: 'IV. 核心建議',
        description: '現階段最明智的態度調整與優先採取的步驟。',
      },
      {
        index: 4,
        label: '預期發展',
        shortLabel: 'V. 預期結果',
        description: '當你接納牌陣指引後，最有機會迎來的轉折與成果。',
      },
    ],
  },
];

export const TOPIC_LABELS: Record<ReadingTopic, { label: string; description: string }> = {
  general: {
    label: '綜合運勢',
    description: '全面檢視當下的能量流動與核心課題',
  },
  love: {
    label: '感情關係',
    description: '愛情互動、伴侶默契、曖昧發展與人際連結',
  },
  career: {
    label: '事業財富',
    description: '工作發展、學業規劃、財務決策與職涯方向',
  },
  spiritual: {
    label: '心靈成長',
    description: '內在療癒、直覺覺察與自我探索之旅',
  },
};

export const SAMPLE_QUESTIONS: Array<{ topic: ReadingTopic; text: string }> = [
  {
    topic: 'general',
    text: '這週我最需要留心並把握的核心訊息是什麼？',
  },
  {
    topic: 'love',
    text: '我與對方目前的關係正朝著什麼樣的方向發展？',
  },
  {
    topic: 'career',
    text: '面對接下來的工作機會與財務規劃，我該採取什麼策略？',
  },
  {
    topic: 'spiritual',
    text: '現在有什麼執念需要放下，好讓內心重歸平靜與清明？',
  },
];
