import { useState, useEffect, useRef, useCallback } from 'react';
import { RotateCcw, Volume2, VolumeX, Trophy, Check } from 'lucide-react';
import { MEMORY_SYMBOLS } from '../data/sapaData';
import { SapaMotifIcon } from './SapaMotifs';
import { sfx } from '../utils/sound';

type Difficulty = 'easy' | 'hard';
type GamePhase = 'MENU' | 'PLAYING' | 'WON';

interface CardItem {
  uid: string;
  symbolId: string;
  label: string;
  sublabel: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const STORAGE_KEY = 'sapa_memory_best_v1';

function shuffleArray<T>(list: T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildDeck(difficulty: Difficulty): CardItem[] {
  const count = difficulty === 'easy' ? 6 : 8;
  const chosen = MEMORY_SYMBOLS.slice(0, count);
  const pairs = chosen.flatMap((symbol) => [
    {
      uid: `${symbol.id}-a`,
      symbolId: symbol.id,
      label: symbol.label,
      sublabel: symbol.sublabel,
      isFlipped: false,
      isMatched: false,
    },
    {
      uid: `${symbol.id}-b`,
      symbolId: symbol.id,
      label: symbol.label,
      sublabel: symbol.sublabel,
      isFlipped: false,
      isMatched: false,
    },
  ]);
  return shuffleArray(pairs);
}

export function MemoryGame({
  muted,
  onToggleMute,
}: {
  muted: boolean;
  onToggleMute: () => void;
}) {
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [phase, setPhase] = useState<GamePhase>('MENU');
  const [cards, setCards] = useState<CardItem[]>(() => buildDeck('easy'));
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [bestRecords, setBestRecords] = useState<Record<Difficulty, number | null>>({
    easy: null,
    hard: null,
  });

  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setBestRecords({
          easy: typeof parsed.easy === 'number' ? parsed.easy : null,
          hard: typeof parsed.hard === 'number' ? parsed.hard : null,
        });
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const interval = window.setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [phase]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const startGame = useCallback((diff: Difficulty) => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setDifficulty(diff);
    setCards(buildDeck(diff));
    setSelectedIds([]);
    setMoves(0);
    setSeconds(0);
    setIsLocked(false);
    setPhase('PLAYING');
  }, []);

  const handleCardClick = (uid: string) => {
    if (phase !== 'PLAYING' || isLocked) return;
    const target = cards.find((c) => c.uid === uid);
    if (!target || target.isFlipped || target.isMatched) return;

    sfx.flip(muted);
    const updated = cards.map((c) => (c.uid === uid ? { ...c, isFlipped: true } : c));
    const nextSelected = [...selectedIds, uid];
    setCards(updated);
    setSelectedIds(nextSelected);

    if (nextSelected.length === 2) {
      setIsLocked(true);
      const nextMoves = moves + 1;
      setMoves(nextMoves);

      const first = updated.find((c) => c.uid === nextSelected[0])!;
      const second = updated.find((c) => c.uid === nextSelected[1])!;

      if (first.symbolId === second.symbolId) {
        timeoutRef.current = window.setTimeout(() => {
          sfx.match(muted);
          setCards((prev) => {
            const next = prev.map((c) =>
              c.symbolId === first.symbolId ? { ...c, isMatched: true } : c
            );
            const allMatched = next.every((c) => c.isMatched);
            if (allMatched) {
              sfx.victory(muted);
              setPhase('WON');
              setBestRecords((prevBest) => {
                const currentBest = prevBest[difficulty];
                if (currentBest === null || nextMoves < currentBest) {
                  const updatedBest = { ...prevBest, [difficulty]: nextMoves };
                  try {
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBest));
                  } catch {
                    // Ignore storage errors
                  }
                  return updatedBest;
                }
                return prevBest;
              });
            }
            return next;
          });
          setSelectedIds([]);
          setIsLocked(false);
        }, 320);
      } else {
        timeoutRef.current = window.setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              nextSelected.includes(c.uid) ? { ...c, isFlipped: false } : c
            )
          );
          setSelectedIds([]);
          setIsLocked(false);
        }, 720);
      }
    }
  };

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const matchedPairs = cards.filter((c) => c.isMatched).length / 2;
  const totalPairs = cards.length / 2;

  return (
    <div className="bg-white border border-[#dce1db] rounded-lg overflow-hidden">
      {/* Compact Game HUD */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#dce1db] bg-[#f9faf8]">
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#151b18]">
            Lật thẻ ký ức Sa Pa
          </h3>
          <p className="text-xs text-[#4b5750] mt-0.5">
            Tìm các cặp biểu tượng văn hóa, địa danh và đặc sản vùng cao
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
          {phase !== 'MENU' && (
            <div className="flex items-center gap-4 font-mono tabular-nums text-[#151b18]">
              <span>
                Cặp: <strong>{matchedPairs}/{totalPairs}</strong>
              </span>
              <span className="text-[#c5ccc3]" aria-hidden="true">|</span>
              <span>
                Lượt: <strong>{moves}</strong>
              </span>
              <span className="text-[#c5ccc3]" aria-hidden="true">|</span>
              <span>
                Giờ: <strong>{formatTime(seconds)}</strong>
              </span>
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#dce1db] bg-white text-[#4b5750] hover:text-[#151b18] transition-colors"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            {phase !== 'MENU' && (
              <button
                type="button"
                onClick={() => startGame(difficulty)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md border border-[#dce1db] bg-white text-[#151b18] hover:bg-[#f6f7f5] transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Chơi lại
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Body Area */}
      <div className="p-5 sm:p-8">
        {phase === 'MENU' ? (
          <div className="max-w-lg mx-auto py-6 text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-md bg-[#eef2f5] text-[#1c3d5a] flex items-center justify-center">
              <SapaMotifIcon id="brocade" className="w-11 h-11" />
            </div>
            <div className="space-y-2">
              <h4 className="font-serif text-2xl font-semibold text-[#151b18]">
                Chọn cấp độ thử thách
              </h4>
              <p className="text-sm text-[#4b5750] leading-relaxed">
                Lật mở từng cặp thẻ giống nhau như Fansipan, Nhà thờ Đá, Thác Cát Cát, Thắng cố hay Cơm lam với số lượt ít nhất có thể.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
              <button
                type="button"
                onClick={() => setDifficulty('easy')}
                className={`p-3.5 rounded-md border text-left transition-colors ${
                  difficulty === 'easy'
                    ? 'border-[#1c3d5a] bg-[#eef2f5] text-[#151b18]'
                    : 'border-[#dce1db] bg-white text-[#4b5750] hover:border-[#c5ccc3]'
                }`}
              >
                <div className="text-sm font-semibold">Dễ · 6 cặp</div>
                <div className="text-xs text-[#4b5750] mt-0.5 tabular-nums">
                  12 thẻ · {bestRecords.easy ? `Kỷ lục: ${bestRecords.easy} lượt` : 'Chưa có kỷ lục'}
                </div>
              </button>
              <button
                type="button"
                onClick={() => setDifficulty('hard')}
                className={`p-3.5 rounded-md border text-left transition-colors ${
                  difficulty === 'hard'
                    ? 'border-[#1c3d5a] bg-[#eef2f5] text-[#151b18]'
                    : 'border-[#dce1db] bg-white text-[#4b5750] hover:border-[#c5ccc3]'
                }`}
              >
                <div className="text-sm font-semibold">Thử thách · 8 cặp</div>
                <div className="text-xs text-[#4b5750] mt-0.5 tabular-nums">
                  16 thẻ · {bestRecords.hard ? `Kỷ lục: ${bestRecords.hard} lượt` : 'Chưa có kỷ lục'}
                </div>
              </button>
            </div>

            <button
              type="button"
              onClick={() => startGame(difficulty)}
              className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white bg-[#1c3d5a] hover:bg-[#142d44] rounded-md transition-colors"
            >
              Bắt đầu chơi
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div
              className={`grid gap-3 sm:gap-4 max-w-3xl mx-auto ${
                difficulty === 'easy'
                  ? 'grid-cols-3 sm:grid-cols-4'
                  : 'grid-cols-4'
              }`}
            >
              {cards.map((card) => {
                const revealed = card.isFlipped || card.isMatched;
                return (
                  <button
                    key={card.uid}
                    type="button"
                    onClick={() => handleCardClick(card.uid)}
                    disabled={card.isMatched}
                    aria-label={
                      revealed ? `${card.label} — ${card.sublabel}` : 'Thẻ úp, nhấn để lật'
                    }
                    className={`perspective-1000 aspect-[4/5] sm:aspect-square w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c3d5a] rounded-md`}
                  >
                    <div
                      className={`relative w-full h-full transition-transform duration-300 preserve-3d ${
                        revealed ? 'rotate-y-180' : ''
                      }`}
                    >
                      {/* Back face (H'Mong Indigo Textile pattern) */}
                      <div className="absolute inset-0 backface-hidden rounded-md bg-[#1c3d5a] text-white/85 flex flex-col items-center justify-center p-2 border border-[#142d44] hover:bg-[#234a6d] transition-colors">
                        <SapaMotifIcon id="brocade" className="w-8 h-8 sm:w-10 sm:h-10 opacity-75" />
                        <span className="mt-1.5 text-[11px] font-medium tracking-wide text-white/75">
                          Sa Pa
                        </span>
                      </div>

                      {/* Front face */}
                      <div
                        className={`absolute inset-0 backface-hidden rotate-y-180 rounded-md flex flex-col items-center justify-center p-2 text-center border ${
                          card.isMatched
                            ? 'bg-[#eaf2ed] border-[#1b5e3c]/50 text-[#1b5e3c]'
                            : 'bg-[#f9faf8] border-[#c5ccc3] text-[#1c3d5a]'
                        }`}
                      >
                        {card.isMatched && (
                          <span className="sr-only">Đã ghép đúng</span>
                        )}
                        <SapaMotifIcon
                          id={card.symbolId}
                          className="w-9 h-9 sm:w-11 sm:h-11 mb-1.5"
                        />
                        <span className="text-xs sm:text-[13px] font-semibold text-[#151b18] leading-tight">
                          {card.label}
                        </span>
                        <span className="text-[11px] text-[#4b5750] mt-0.5 flex items-center gap-1">
                          {card.isMatched && <Check className="w-3 h-3 text-[#1b5e3c]" />}
                          {card.sublabel}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {phase === 'WON' && (
              <div className="max-w-lg mx-auto p-6 rounded-md bg-[#eaf2ed] border border-[#1b5e3c]/30 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-white text-[#1b5e3c] border border-[#1b5e3c]/25">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-2xl font-semibold text-[#151b18]">
                    Hoàn thành xuất sắc!
                  </h4>
                  <p className="text-sm text-[#2d3631] mt-1 tabular-nums">
                    Bạn đã ghép đủ {totalPairs} cặp trong <strong>{moves}</strong> lượt ({formatTime(seconds)}).
                    {bestRecords[difficulty] !== null && (
                      <> · Kỷ lục hiện tại: <strong>{bestRecords[difficulty]} lượt</strong>.</>
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => startGame(difficulty)}
                    className="px-5 py-2 text-sm font-semibold text-white bg-[#1c3d5a] hover:bg-[#142d44] rounded-md transition-colors"
                  >
                    Chơi lại
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      startGame(difficulty === 'easy' ? 'hard' : 'easy')
                    }
                    className="px-5 py-2 text-sm font-semibold text-[#151b18] bg-white border border-[#c5ccc3] hover:bg-[#f6f7f5] rounded-md transition-colors"
                  >
                    {difficulty === 'easy' ? 'Thử chế độ 8 cặp' : 'Về chế độ 6 cặp'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
