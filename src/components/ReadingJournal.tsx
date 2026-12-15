import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import { TAROT_SPREADS, TOPIC_LABELS } from '../data/spreads';
import { getCardById } from '../data/tarotDeck';
import { DrawnCard, SavedReading } from '../types/tarot';
import { getCardTopicMeaning, synthesizeReading } from '../utils/readingSynthesis';
import { TarotCardView } from './TarotCardView';

interface ReadingJournalProps {
  readings: SavedReading[];
  onDeleteReading: (id: string) => void;
  onStartNewReading: () => void;
}

export const ReadingJournal: React.FC<ReadingJournalProps> = ({
  readings,
  onDeleteReading,
  onStartNewReading,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('zh-Hant-TW', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <section id="reading-journal" className="py-12 border-t border-stone-300/80 dark:border-stone-800">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
            本機瀏覽器個人紀錄
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100 mt-1">
            占卜日誌
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-2">
            回顧過去儲存的抽牌紀錄，對照不同時間點的心境與局勢變化。
          </p>
        </div>
        <div className="text-xs font-code text-stone-500 dark:text-stone-400">
          已儲存 {readings.length} 筆紀錄
        </div>
      </div>

      {readings.length === 0 ? (
        <div className="rounded-xl border border-stone-300/80 dark:border-stone-800 bg-[#FBF8F1] dark:bg-[#1A1614] p-10 text-center">
          <p className="font-display text-xl text-stone-800 dark:text-stone-200">
            目前尚未儲存任何占卜紀錄
          </p>
          <p className="text-sm text-stone-500 dark:text-stone-400 mt-2 max-w-md mx-auto">
            完成上方占卜並翻開所有牌卡後，點擊「儲存至占卜日誌」，即可將該次提問與牌陣保留在此處。
          </p>
          <button
            type="button"
            onClick={onStartNewReading}
            className="mt-5 inline-flex items-center px-5 py-2.5 text-xs font-medium rounded-lg bg-[#8B261D] hover:bg-[#731E17] text-[#FAF5EB] transition-colors cursor-pointer"
          >
            立即開始占卜
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {readings.map((entry) => {
            const isExpanded = expandedId === entry.id;
            const spread = TAROT_SPREADS.find((s) => s.id === entry.spreadId) || TAROT_SPREADS[0];
            const drawnList: DrawnCard[] = entry.cards
              .map((c) => {
                const card = getCardById(c.cardId);
                if (!card) return null;
                return {
                  card,
                  positionIndex: c.positionIndex,
                  isReversed: c.isReversed,
                  isRevealed: true,
                };
              })
              .filter((x): x is DrawnCard => x !== null);

            const synthesis =
              drawnList.length > 0
                ? synthesizeReading(drawnList, spread, entry.topic, entry.question)
                : null;

            return (
              <div
                key={entry.id}
                className="rounded-xl border border-stone-300/80 dark:border-stone-800 bg-[#FBF8F1] dark:bg-[#1A1614] p-5 sm:p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs text-stone-500 dark:text-stone-400 font-code">
                      {formatDate(entry.createdAt)} · {entry.spreadName} · {TOPIC_LABELS[entry.topic].label}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-stone-100">
                      {entry.question}
                    </h3>
                    <div className="text-xs text-stone-600 dark:text-stone-400 pt-1">
                      {drawnList
                        .map((d) => `${d.card.nameZh}（${d.isReversed ? '逆位' : '正位'}）`)
                        .join(' · ')}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border border-stone-300 dark:border-stone-700 bg-[#EFE9DC] dark:bg-[#241F1B] text-stone-800 dark:text-stone-200 hover:bg-stone-200/70 transition-colors cursor-pointer"
                    >
                      <span>{isExpanded ? '收合內容' : '展開解析'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteReading(entry.id)}
                      aria-label="刪除此筆紀錄"
                      className="p-2 rounded-md border border-stone-300 dark:border-stone-700 text-stone-500 hover:text-[#8B261D] dark:hover:text-[#DF7A68] hover:bg-stone-200/60 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {isExpanded && synthesis && (
                  <div className="mt-6 pt-6 border-t border-stone-200 dark:border-stone-800 space-y-6">
                    <div className="flex flex-wrap gap-4 justify-start">
                      {drawnList.map((d) => (
                        <div key={d.positionIndex} className="flex flex-col items-center text-center w-24">
                          <TarotCardView
                            card={d.card}
                            isReversed={d.isReversed}
                            isRevealed
                            size="xs"
                            showZhSubtitle={false}
                          />
                          <div className="text-[11px] font-medium text-stone-800 dark:text-stone-200 mt-1.5 leading-tight">
                            {d.card.nameZh}
                          </div>
                          <div className="text-[10px] text-stone-500">
                            {d.isReversed ? '逆位' : '正位'}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3">
                      <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                        {synthesis.energyOverview}
                      </p>
                      <div className="space-y-3 pt-2">
                        {drawnList.map((d) => (
                          <div key={d.positionIndex} className="text-sm">
                            <span className="font-semibold text-stone-900 dark:text-stone-100">
                              {spread.positions[d.positionIndex]?.shortLabel || `第 ${d.positionIndex + 1} 張`} —{' '}
                              {d.card.nameZh}（{d.isReversed ? '逆位' : '正位'}）：
                            </span>
                            <span className="text-stone-700 dark:text-stone-300">
                              {getCardTopicMeaning(d, entry.topic)}
                            </span>
                          </div>
                        ))}
                      </div>
                      <p className="text-sm font-medium text-[#8B261D] dark:text-[#D5A238] pt-2">
                        總結指引：{synthesis.actionableConclusion}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
