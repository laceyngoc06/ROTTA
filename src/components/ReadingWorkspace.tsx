import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  BookmarkCheck,
  BookmarkPlus,
  Eye,
  Moon,
  RotateCcw,
  Shuffle,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SAMPLE_QUESTIONS, TAROT_SPREADS, TOPIC_LABELS } from '../data/spreads';
import { shuffleDeck, SUIT_LABELS, TAROT_DECK } from '../data/tarotDeck';
import { DrawnCard, ReadingTopic, SavedReading, TarotCardData, TarotSpread } from '../types/tarot';
import { getCardTopicMeaning, synthesizeReading } from '../utils/readingSynthesis';
import { soundFx } from '../utils/soundFx';
import { TarotCardBack, TarotCardView } from './TarotCardView';

interface ReadingWorkspaceProps {
  onSaveReading: (reading: SavedReading) => void;
  isDark: boolean;
  onToggleDark: () => void;
}

type ReadingStage = 'SETUP' | 'DRAWING' | 'REVEAL';

export const ReadingWorkspace: React.FC<ReadingWorkspaceProps> = ({
  onSaveReading,
  isDark,
  onToggleDark,
}) => {
  const [selectedSpread, setSelectedSpread] = useState<TarotSpread>(TAROT_SPREADS[1]);
  const [topic, setTopic] = useState<ReadingTopic>('general');
  const [question, setQuestion] = useState<string>('');
  const [allowReversed, setAllowReversed] = useState<boolean>(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const [stage, setStage] = useState<ReadingStage>('SETUP');
  const [shuffledPool, setShuffledPool] = useState<TarotCardData[]>(() => shuffleDeck(TAROT_DECK));
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [isShuffling, setIsShuffling] = useState<boolean>(false);
  const [activeInspectIndex, setActiveInspectIndex] = useState<number | null>(null);
  const [isSaved, setIsSaved] = useState<boolean>(false);

  const fanCards = useMemo(() => shuffledPool.slice(0, 21), [shuffledPool]);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundFx.enabled = next;
  };

  const handleShuffleAndStart = () => {
    soundFx.playShuffle();
    setIsShuffling(true);
    setDrawnCards([]);
    setPickedIndices([]);
    setActiveInspectIndex(null);
    setIsSaved(false);

    setTimeout(() => {
      setShuffledPool(shuffleDeck(TAROT_DECK));
      setIsShuffling(false);
      setStage('DRAWING');
    }, 480);
  };

  const handleReshuffleInPlace = () => {
    soundFx.playShuffle();
    setIsShuffling(true);
    setTimeout(() => {
      setShuffledPool(shuffleDeck(TAROT_DECK));
      setPickedIndices([]);
      setDrawnCards([]);
      setIsShuffling(false);
    }, 420);
  };

  const handlePickFromFan = (fanIndex: number) => {
    if (isShuffling || pickedIndices.includes(fanIndex)) return;
    if (drawnCards.length >= selectedSpread.cardCount) return;

    soundFx.playDraw();
    const card = fanCards[fanIndex];
    const isReversed = allowReversed ? Math.random() < 0.35 : false;
    const nextPosition = drawnCards.length;

    const nextDrawn: DrawnCard[] = [
      ...drawnCards,
      {
        card,
        positionIndex: nextPosition,
        isReversed,
        isRevealed: false,
      },
    ];
    setDrawnCards(nextDrawn);
    setPickedIndices([...pickedIndices, fanIndex]);

    if (nextDrawn.length === selectedSpread.cardCount) {
      setStage('REVEAL');
    }
  };

  const handleQuickDrawRemaining = () => {
    if (isShuffling) return;
    const needed = selectedSpread.cardCount - drawnCards.length;
    if (needed <= 0) return;

    soundFx.playDraw();
    const availableIndices = fanCards
      .map((_, idx) => idx)
      .filter((idx) => !pickedIndices.includes(idx));

    const nextDrawn = [...drawnCards];
    const nextPicked = [...pickedIndices];

    for (let i = 0; i < needed; i++) {
      const randIdx = Math.floor(Math.random() * availableIndices.length);
      const chosenFanIdx = availableIndices.splice(randIdx, 1)[0];
      const card = fanCards[chosenFanIdx];
      nextPicked.push(chosenFanIdx);
      nextDrawn.push({
        card,
        positionIndex: nextDrawn.length,
        isReversed: allowReversed ? Math.random() < 0.35 : false,
        isRevealed: false,
      });
    }

    setPickedIndices(nextPicked);
    setDrawnCards(nextDrawn);
    setStage('REVEAL');
  };

  const handleFlipCard = (posIdx: number) => {
    const target = drawnCards.find((d) => d.positionIndex === posIdx);
    if (!target) return;

    if (!target.isRevealed) {
      soundFx.playFlip(target.card.arcana === 'major');
      setDrawnCards((prev) =>
        prev.map((d) => (d.positionIndex === posIdx ? { ...d, isRevealed: true } : d))
      );
    }
    setActiveInspectIndex(posIdx);
  };

  const handleRevealAll = () => {
    const anyHidden = drawnCards.some((d) => !d.isRevealed);
    if (anyHidden) {
      soundFx.playFlip(true);
      setDrawnCards((prev) => prev.map((d) => ({ ...d, isRevealed: true })));
      if (activeInspectIndex === null) setActiveInspectIndex(0);
    }
  };

  const handleReset = () => {
    setStage('SETUP');
    setDrawnCards([]);
    setPickedIndices([]);
    setActiveInspectIndex(null);
    setIsSaved(false);
  };

  const handleSave = () => {
    if (isSaved || drawnCards.length === 0) return;
    const entry: SavedReading = {
      id: `reading-${Date.now()}`,
      createdAt: new Date().toISOString(),
      spreadId: selectedSpread.id,
      spreadName: selectedSpread.name,
      topic,
      question: question.trim() || '未填寫具體提問',
      cards: drawnCards.map((d) => ({
        cardId: d.card.id,
        positionIndex: d.positionIndex,
        isReversed: d.isReversed,
      })),
    };
    onSaveReading(entry);
    setIsSaved(true);
  };

  const allRevealed =
    drawnCards.length === selectedSpread.cardCount && drawnCards.every((d) => d.isRevealed);

  const synthesis = useMemo(() => {
    if (!allRevealed) return null;
    return synthesizeReading(drawnCards, selectedSpread, topic, question);
  }, [allRevealed, drawnCards, selectedSpread, topic, question]);

  const inspectedCard =
    activeInspectIndex !== null
      ? drawnCards.find((d) => d.positionIndex === activeInspectIndex && d.isRevealed) || null
      : null;

  return (
    <section id="reading-table" className="py-8 sm:py-12">
      {/* Workspace Utility Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-300/80 dark:border-stone-800">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
            古典占卜牌桌 · 完整 78 張萊德偉特塔羅
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100 mt-1">
            {stage === 'SETUP'
              ? '靜心冥想與選擇牌陣'
              : stage === 'DRAWING'
                ? `請從扇形牌堆中抽取 ${selectedSpread.cardCount - drawnCards.length} 張牌`
                : allRevealed
                  ? '牌陣深度解析'
                  : '輕觸牌面即可逐一翻開'}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-md border border-stone-300 dark:border-stone-700 bg-[#EFE9DC] dark:bg-[#1E1A17] text-stone-700 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title={soundEnabled ? '關閉音效' : '開啟音效'}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{soundEnabled ? '音效：開啟' : '音效：靜音'}</span>
          </button>
          <button
            type="button"
            onClick={onToggleDark}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-md border border-stone-300 dark:border-stone-700 bg-[#EFE9DC] dark:bg-[#1E1A17] text-stone-700 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{isDark ? '古典羊皮紙' : '夜間燭光桌'}</span>
          </button>
        </div>
      </div>

      {/* STAGE 1: SETUP */}
      {stage === 'SETUP' && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Configuration */}
          <div className="lg:col-span-7 space-y-7">
            {/* Spread selection */}
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-stone-600 dark:text-stone-400 mb-3">
                01. 選擇占卜牌陣
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TAROT_SPREADS.map((spread) => {
                  const active = selectedSpread.id === spread.id;
                  return (
                    <button
                      key={spread.id}
                      type="button"
                      onClick={() => setSelectedSpread(spread)}
                      className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#8B261D] dark:border-[#C97B42] bg-[#EDE3CE] dark:bg-[#241E1A]'
                          : 'border-stone-300/80 dark:border-stone-800 bg-[#FBF8F1] dark:bg-[#1A1614] hover:border-stone-400 dark:hover:border-stone-700'
                      }`}
                    >
                      <div className="font-display text-lg font-semibold text-stone-900 dark:text-stone-100">
                        {spread.name}
                      </div>
                      <div className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                        {spread.subtitle}
                      </div>
                      <p className="text-xs text-stone-600 dark:text-stone-300 mt-2 leading-relaxed">
                        {spread.recommendedFor}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Topic selection */}
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-stone-600 dark:text-stone-400 mb-3">
                02. 選擇詢問主題
              </label>
              <div className="flex flex-wrap gap-1.5 p-1.5 rounded-lg bg-[#EAE2D0] dark:bg-[#1D1916] border border-stone-300/70 dark:border-stone-800">
                {(Object.keys(TOPIC_LABELS) as ReadingTopic[]).map((key) => {
                  const active = topic === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTopic(key)}
                      className={`flex-1 min-w-[100px] px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#8B261D] text-[#FAF5EB] shadow-sm'
                          : 'text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800'
                      }`}
                    >
                      {TOPIC_LABELS[key].label}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-2">
                {TOPIC_LABELS[topic].description}
              </p>
            </div>

            {/* Question Input */}
            <div>
              <label
                htmlFor="tarot-question"
                className="block text-xs uppercase tracking-[0.16em] text-stone-600 dark:text-stone-400 mb-2"
              >
                03. 寫下你的問題或心中困惑（選填）
              </label>
              <textarea
                id="tarot-question"
                rows={2}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="例如：接下來一個月，我在工作與事業發展上最需要注意什麼？"
                className="w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-[#FBF8F1] dark:bg-[#1A1614] px-4 py-3 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-[#8B261D] dark:focus:border-[#C97B42]"
              />
              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-stone-500 dark:text-stone-400">
                <span>靈感範例：</span>
                {SAMPLE_QUESTIONS.map((sample, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setTopic(sample.topic);
                      setQuestion(sample.text);
                    }}
                    className="underline decoration-stone-400/70 underline-offset-4 hover:text-[#8B261D] dark:hover:text-[#D5A238] text-left cursor-pointer"
                  >
                    {TOPIC_LABELS[sample.topic].label}
                  </button>
                ))}
              </div>
            </div>

            {/* Options & Start CTA */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-stone-300/70 dark:border-stone-800">
              <label className="inline-flex items-center gap-2.5 text-sm text-stone-700 dark:text-stone-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={allowReversed}
                  onChange={(e) => setAllowReversed(e.target.checked)}
                  className="w-4 h-4 accent-[#8B261D] rounded"
                />
                <span>啟用逆位牌義（Reversed）</span>
              </label>

              <button
                type="button"
                onClick={handleShuffleAndStart}
                disabled={isShuffling}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#8B261D] hover:bg-[#731E17] text-[#FAF5EB] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                <Shuffle className="w-4 h-4" />
                <span>{isShuffling ? '正在洗牌中...' : '洗牌並抽牌'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Visual Deck Stack & Selected Spread Preview */}
          <div className="lg:col-span-5 rounded-xl border border-stone-300/80 dark:border-stone-800 bg-[#EFE8D7] dark:bg-[#1B1714] p-6 sm:p-8 flex flex-col items-center text-center">
            <div className="relative w-40 h-64 my-2">
              {[2, 1, 0].map((offset) => (
                <motion.div
                  key={offset}
                  animate={
                    isShuffling
                      ? {
                          x: offset === 1 ? [-18, 18, 0] : [14, -14, 0],
                          rotate: offset === 1 ? [-5, 5, 0] : [4, -4, 0],
                        }
                      : { x: offset * 3, y: offset * -3, rotate: (offset - 1) * 2 }
                  }
                  transition={{ duration: 0.42 }}
                  className="absolute inset-0"
                >
                  <TarotCardBack />
                </motion.div>
              ))}
            </div>

            <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-stone-100 mt-5">
              {selectedSpread.name}
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
              共 {selectedSpread.cardCount} 個牌陣位置
            </p>

            <ol className="w-full mt-5 space-y-2 text-left border-t border-stone-300/70 dark:border-stone-800 pt-4">
              {selectedSpread.positions.map((pos) => (
                <li key={pos.index} className="text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                  <span className="font-semibold text-stone-900 dark:text-stone-100">
                    {pos.shortLabel}：
                  </span>
                  {pos.description}
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}

      {/* STAGE 2 & 3: DRAWING FAN & SPREAD TABLE */}
      {(stage === 'DRAWING' || stage === 'REVEAL') && (
        <div className="mt-8 space-y-10">
          {/* Active Question Banner & Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 rounded-lg bg-[#EFE8D7] dark:bg-[#1C1815] border border-stone-300/70 dark:border-stone-800">
            <div className="space-y-0.5 max-w-2xl">
              <div className="text-xs text-stone-500 dark:text-stone-400">
                {selectedSpread.name} · {TOPIC_LABELS[topic].label} ·{' '}
                {allowReversed ? '包含逆位' : '僅正位'}
              </div>
              <div className="font-display text-lg font-medium text-stone-900 dark:text-stone-100">
                {question.trim() ? `「${question.trim()}」` : '靜心接收直覺指引占卜'}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {stage === 'DRAWING' && (
                <>
                  <button
                    type="button"
                    onClick={handleReshuffleInPlace}
                    disabled={isShuffling}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md border border-stone-300 dark:border-stone-700 bg-[#FBF8F1] dark:bg-[#241F1B] text-stone-800 dark:text-stone-200 hover:bg-stone-200/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>重新洗牌</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleQuickDrawRemaining}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md bg-[#8B261D] hover:bg-[#731E17] text-[#FAF5EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>快速抽牌（剩餘 {selectedSpread.cardCount - drawnCards.length} 張）</span>
                  </button>
                </>
              )}

              {stage === 'REVEAL' && !allRevealed && (
                <button
                  type="button"
                  onClick={handleRevealAll}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md bg-[#8B261D] hover:bg-[#731E17] text-[#FAF5EB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>全部翻開</span>
                </button>
              )}

              {allRevealed && (
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={isSaved}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSaved
                      ? 'bg-stone-200 dark:bg-stone-800 text-stone-600 dark:text-stone-300'
                      : 'bg-[#8B261D] hover:bg-[#731E17] text-[#FAF5EB]'
                  }`}
                >
                  {isSaved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
                  <span>{isSaved ? '已存入日誌' : '儲存至占卜日誌'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md border border-stone-300 dark:border-stone-700 bg-[#FBF8F1] dark:bg-[#241F1B] text-stone-800 dark:text-stone-200 hover:bg-stone-200/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重新占卜</span>
              </button>
            </div>
          </div>

          {/* Interactive Card Fan when drawing */}
          {stage === 'DRAWING' && (
            <div className="rounded-xl border border-stone-300/70 dark:border-stone-800 bg-[#ECE4D1] dark:bg-[#191512] py-8 px-4 overflow-hidden">
              <div className="text-center mb-5">
                <p className="text-sm text-stone-700 dark:text-stone-300">
                  深呼吸並在心中默念問題，依直覺挑選{' '}
                  <strong className="font-semibold text-[#8B261D] dark:text-[#D5A238] font-code">
                    {selectedSpread.cardCount - drawnCards.length}
                  </strong>{' '}
                  張牌
                </p>
              </div>

              <div className="flex items-center justify-center overflow-x-auto py-6 px-4">
                <div className="flex items-center justify-center min-w-max">
                  {fanCards.map((_, idx) => {
                    const isPicked = pickedIndices.includes(idx);
                    const centerOffset = idx - (fanCards.length - 1) / 2;
                    const rotateDeg = centerOffset * 2.1;
                    const yOffset = Math.abs(centerOffset) * 2.2;

                    return (
                      <motion.button
                        key={idx}
                        type="button"
                        disabled={isPicked || isShuffling}
                        onClick={() => handlePickFromFan(idx)}
                        animate={
                          isShuffling
                            ? { y: 0, rotate: 0, opacity: 0.6 }
                            : { y: isPicked ? -28 : yOffset, rotate: rotateDeg, opacity: isPicked ? 0 : 1 }
                        }
                        whileHover={!isPicked ? { y: yOffset - 16 } : undefined}
                        transition={{ duration: 0.22 }}
                        style={{ marginLeft: idx === 0 ? 0 : -34 }}
                        aria-label={`從牌堆抽取第 ${idx + 1} 張牌`}
                        className={`relative w-20 h-32 sm:w-24 sm:h-38 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B261D] ${
                          isPicked ? 'pointer-events-none' : 'cursor-pointer hover:z-20'
                        }`}
                      >
                        <TarotCardBack />
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Spread Slots Grid */}
          <div className="rounded-xl border border-stone-300/80 dark:border-stone-800 bg-[#EFE8D7] dark:bg-[#191512] p-6 sm:p-8">
            <div
              className={`grid gap-6 justify-items-center ${
                selectedSpread.cardCount === 1
                  ? 'grid-cols-1'
                  : selectedSpread.cardCount === 3
                    ? 'grid-cols-1 sm:grid-cols-3'
                    : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
              }`}
            >
              {selectedSpread.positions.map((pos) => {
                const drawn = drawnCards.find((d) => d.positionIndex === pos.index);
                const isInspected = activeInspectIndex === pos.index;

                return (
                  <div key={pos.index} className="flex flex-col items-center text-center max-w-[230px]">
                    <div className="text-xs font-medium tracking-wide text-stone-600 dark:text-stone-400 mb-3">
                      {pos.shortLabel}
                    </div>

                    {drawn ? (
                      <TarotCardView
                        card={drawn.card}
                        isReversed={drawn.isReversed}
                        isRevealed={drawn.isRevealed}
                        selected={isInspected}
                        size={selectedSpread.cardCount === 5 ? 'sm' : 'md'}
                        onClick={() => handleFlipCard(pos.index)}
                      />
                    ) : (
                      <div
                        className={`${
                          selectedSpread.cardCount === 5
                            ? 'w-28 h-46'
                            : 'w-38 h-64 sm:w-42 sm:h-70'
                        } rounded-lg border border-dashed border-stone-400/80 dark:border-stone-700 bg-[#E6DEC9]/60 dark:bg-[#14110F]/60 flex items-center justify-center p-4`}
                      >
                        <span className="text-xs text-stone-500 dark:text-stone-500 leading-relaxed">
                          等待抽取「{pos.label}」之牌
                        </span>
                      </div>
                    )}

                    {/* Card Caption below slot */}
                    {drawn && drawn.isRevealed ? (
                      <button
                        type="button"
                        onClick={() => setActiveInspectIndex(pos.index)}
                        className="mt-3 text-center cursor-pointer group"
                      >
                        <div className="font-display text-base font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#8B261D] dark:group-hover:text-[#D5A238]">
                          {drawn.card.nameZh}
                        </div>
                        <div className="text-xs text-stone-500 dark:text-stone-400">
                          {drawn.card.nameEn} ·{' '}
                          <span
                            className={
                              drawn.isReversed
                                ? 'text-[#8B261D] dark:text-[#DF7A68] font-medium'
                                : 'text-stone-700 dark:text-stone-300'
                            }
                          >
                            {drawn.isReversed ? '逆位' : '正位'}
                          </span>
                        </div>
                      </button>
                    ) : (
                      <p className="mt-3 text-xs text-stone-500 dark:text-stone-400 leading-snug">
                        {drawn ? '點擊牌面翻開' : pos.label}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Focused Single-Card Inspection Drawer */}
          {inspectedCard && (
            <div className="rounded-xl border border-stone-300 dark:border-stone-800 bg-[#FBF8F1] dark:bg-[#1C1815] p-6 sm:p-8">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="shrink-0 mx-auto md:mx-0">
                  <TarotCardView
                    card={inspectedCard.card}
                    isReversed={inspectedCard.isReversed}
                    isRevealed
                    size="md"
                  />
                </div>
                <div className="flex-1 space-y-4">
                  <div>
                    <div className="text-xs text-stone-500 dark:text-stone-400">
                      {selectedSpread.positions[inspectedCard.positionIndex]?.label} ·{' '}
                      {SUIT_LABELS[inspectedCard.card.suit]} · {inspectedCard.card.element}元素 ·{' '}
                      {inspectedCard.card.astrology}
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100 mt-1">
                      {inspectedCard.card.nameZh} ({inspectedCard.card.nameEn}) —{' '}
                      <span className={inspectedCard.isReversed ? 'text-[#8B261D] dark:text-[#DF7A68]' : ''}>
                        {inspectedCard.isReversed ? '逆位' : '正位'}
                      </span>
                    </h3>
                    <div className="text-xs text-stone-600 dark:text-stone-400 mt-1">
                      關鍵詞：
                      {(inspectedCard.isReversed
                        ? inspectedCard.card.reversedKeywords
                        : inspectedCard.card.uprightKeywords
                      ).join(' · ')}
                    </div>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-stone-800 dark:text-stone-200 max-w-prose">
                    {getCardTopicMeaning(inspectedCard, topic)}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-stone-200 dark:border-stone-800 text-sm">
                    <div>
                      <div className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                        偉特圖像象徵
                      </div>
                      <p className="text-stone-700 dark:text-stone-300 leading-relaxed">
                        {inspectedCard.card.symbolism}
                      </p>
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                        此牌位行動指引
                      </div>
                      <p className="text-stone-900 dark:text-stone-100 font-medium leading-relaxed">
                        {inspectedCard.isReversed
                          ? inspectedCard.card.reversed.advice
                          : inspectedCard.card.upright.advice}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Full Synthesis Section once all cards are revealed */}
          {allRevealed && synthesis && (
            <div className="rounded-xl border border-stone-300 dark:border-stone-800 bg-[#FBF8F1] dark:bg-[#1B1714] p-6 sm:p-10 space-y-8">
              <div className="border-b border-stone-200 dark:border-stone-800 pb-6">
                <div className="text-xs uppercase tracking-[0.18em] text-[#8B261D] dark:text-[#D5A238]">
                  綜合解牌總覽 · {TOPIC_LABELS[topic].label}
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100 mt-1.5">
                  {synthesis.headline}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-stone-700 dark:text-stone-300 max-w-3xl">
                  {synthesis.energyOverview}
                </p>
              </div>

              {/* Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 py-4 border-b border-stone-200 dark:border-stone-800">
                <div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">大阿爾克那</div>
                  <div className="font-code text-xl font-medium text-stone-900 dark:text-stone-100 mt-1">
                    {synthesis.majorCount}/{drawnCards.length}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">火（權杖）</div>
                  <div className="font-code text-xl font-medium text-stone-900 dark:text-stone-100 mt-1">
                    {synthesis.elementCounts['火']}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">水（聖杯）</div>
                  <div className="font-code text-xl font-medium text-stone-900 dark:text-stone-100 mt-1">
                    {synthesis.elementCounts['水']}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">風（寶劍）</div>
                  <div className="font-code text-xl font-medium text-stone-900 dark:text-stone-100 mt-1">
                    {synthesis.elementCounts['風']}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">土（錢幣）</div>
                  <div className="font-code text-xl font-medium text-stone-900 dark:text-stone-100 mt-1">
                    {synthesis.elementCounts['土']}
                  </div>
                </div>
              </div>

              {/* Position-by-Position Deep Reading */}
              <div className="space-y-6">
                <h4 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100">
                  各牌位深度解析
                </h4>
                <div className="divide-y divide-stone-200 dark:divide-stone-800">
                  {drawnCards.map((drawn) => {
                    const pos = selectedSpread.positions[drawn.positionIndex];
                    return (
                      <div key={drawn.positionIndex} className="py-5 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h5 className="font-display text-xl font-semibold text-stone-900 dark:text-stone-100">
                            {pos.shortLabel}：{drawn.card.nameZh}{' '}
                            <span className="text-sm font-normal text-stone-500 dark:text-stone-400">
                              （{drawn.card.nameEn} · {drawn.isReversed ? '逆位' : '正位'}）
                            </span>
                          </h5>
                          <span className="text-xs text-stone-500 dark:text-stone-400">
                            {drawn.card.element}元素 · {drawn.card.astrology}
                          </span>
                        </div>
                        <p className="mt-2 text-sm sm:text-base leading-relaxed text-stone-700 dark:text-stone-300 max-w-prose">
                          {getCardTopicMeaning(drawn, topic)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Elemental & Actionable Takeaway */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-stone-200 dark:border-stone-800">
                <div className="space-y-2">
                  <div className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    元素能量與週期平衡
                  </div>
                  <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    {synthesis.elementalSummary} {synthesis.arcanaBalance}
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-xs uppercase tracking-wider text-[#8B261D] dark:text-[#D5A238]">
                    核心行動建議
                  </div>
                  <p className="text-base font-medium leading-relaxed text-stone-900 dark:text-stone-100">
                    {synthesis.actionableConclusion}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
