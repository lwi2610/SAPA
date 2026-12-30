import { useState, useEffect, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Volume2,
  VolumeX,
  Trophy,
} from 'lucide-react';
import {
  LANDMARKS,
  QUIZ_QUESTIONS,
  type LandmarkId,
  type QuizQuestion,
} from '../data/sapaData';
import { ResilientImage } from './ResilientImage';
import { sfx } from '../utils/sound';

export type QuizScope = 'all' | LandmarkId;
type QuizPhase = 'MENU' | 'PLAYING' | 'RESULT';

interface AnswerRecord {
  question: QuizQuestion;
  chosenIndex: number;
  isCorrect: boolean;
}

const STORAGE_KEY = 'sapa_quiz_best_v1';

export function QuizSection({
  requestedScope,
  requestNonce,
  muted,
  onToggleMute,
}: {
  requestedScope: QuizScope | null;
  requestNonce: number;
  muted: boolean;
  onToggleMute: () => void;
}) {
  const [scope, setScope] = useState<QuizScope>('all');
  const [phase, setPhase] = useState<QuizPhase>('MENU');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [chosenIndex, setChosenIndex] = useState<number | null>(null);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [bestScorePct, setBestScorePct] = useState<number | null>(null);
  const [showReview, setShowReview] = useState(false);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY));
      if (!Number.isNaN(saved) && saved > 0) {
        setBestScorePct(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const activeQuestions = useMemo(() => {
    return scope === 'all'
      ? QUIZ_QUESTIONS
      : QUIZ_QUESTIONS.filter((q) => q.landmarkId === scope);
  }, [scope]);

  const startQuiz = (selectedScope: QuizScope) => {
    setScope(selectedScope);
    setCurrentIndex(0);
    setChosenIndex(null);
    setRecords([]);
    setShowReview(false);
    setPhase('PLAYING');
  };

  // Allow jumping straight into a landmark quiz from Landmark Modal
  useEffect(() => {
    if (requestedScope && requestNonce > 0) {
      startQuiz(requestedScope);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestNonce]);

  const currentQuestion = activeQuestions[currentIndex];
  const currentLandmark = currentQuestion
    ? LANDMARKS.find((l) => l.id === currentQuestion.landmarkId)
    : undefined;

  const handleSelectOption = (idx: number) => {
    if (chosenIndex !== null || !currentQuestion) return;
    setChosenIndex(idx);
    const isCorrect = idx === currentQuestion.correctIndex;
    if (isCorrect) sfx.correct(muted);
    else sfx.wrong(muted);

    setRecords((prev) => [
      ...prev,
      { question: currentQuestion, chosenIndex: idx, isCorrect },
    ]);
  };

  const handleNext = () => {
    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex((i) => i + 1);
      setChosenIndex(null);
    } else {
      const correctCount = records.filter((r) => r.isCorrect).length;
      const pct = Math.round((correctCount / activeQuestions.length) * 100);
      setBestScorePct((prev) => {
        if (prev === null || pct > prev) {
          try {
            localStorage.setItem(STORAGE_KEY, String(pct));
          } catch {
            // Ignore storage errors
          }
          return pct;
        }
        return prev;
      });
      sfx.victory(muted);
      setPhase('RESULT');
    }
  };

  const scoreCount = records.filter((r) => r.isCorrect).length;
  const accuracyPct = activeQuestions.length
    ? Math.round((scoreCount / activeQuestions.length) * 100)
    : 0;

  const getRankTitle = (pct: number) => {
    if (pct >= 90) return 'Nhà thám hiểm Sa Pa xuất sắc';
    if (pct >= 70) return 'Người bạn thân thiết của mây núi';
    if (pct >= 45) return 'Lữ khách ham học hỏi';
    return 'Hành trình khám phá mới bắt đầu';
  };

  const wrongRecords = records.filter((r) => !r.isCorrect);

  return (
    <section
      id="trac-nghiem"
      className="py-20 sm:py-24 bg-[#eef1ed] border-t border-[#dce1db] scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#4b5750] mb-2">
              Trò chơi trắc nghiệm · 3 biểu tượng vùng cao
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#151b18]">
              Bạn hiểu rõ 3 địa danh ở Sa Pa đến đâu?
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {bestScorePct !== null && (
              <span className="text-xs font-mono text-[#4b5750] tabular-nums">
                Kỷ lục: <strong className="text-[#151b18]">{bestScorePct}%</strong>
              </span>
            )}
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#c5ccc3] bg-white text-[#4b5750] hover:text-[#151b18] transition-colors"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="bg-white border border-[#dce1db] rounded-lg overflow-hidden">
          {phase === 'MENU' && (
            <div className="p-6 sm:p-10 space-y-8">
              <div className="space-y-2 max-w-2xl">
                <h3 className="font-serif text-2xl font-semibold text-[#151b18]">
                  Chọn bộ câu hỏi để bắt đầu
                </h3>
                <p className="text-sm text-[#4b5750] leading-relaxed">
                  Mỗi câu trả lời đều kèm lời giải thích ngắn gọn và thú vị về lịch sử, kiến trúc và thiên nhiên của ba địa danh: <strong>Đỉnh Fansipan</strong>, <strong>Bản Cát Cát</strong> và <strong>Nhà thờ Đá Sa Pa</strong>.
                </p>
              </div>

              {/* Landmark visual preview selector */}
              <div className="grid sm:grid-cols-3 gap-4">
                {LANDMARKS.map((landmark) => {
                  const isSelected = scope === landmark.id;
                  return (
                    <button
                      key={landmark.id}
                      type="button"
                      onClick={() => setScope(landmark.id)}
                      className={`group text-left rounded-md border overflow-hidden transition-colors ${
                        isSelected
                          ? 'border-[#1c3d5a] bg-[#eef2f5]'
                          : 'border-[#dce1db] bg-white hover:border-[#c5ccc3]'
                      }`}
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#e5e9e4]">
                        <ResilientImage
                          src={landmark.image}
                          alt={landmark.name}
                          fallbackTitle={landmark.name}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4">
                        <div className="font-serif text-base font-semibold text-[#151b18]">
                          {landmark.name}
                        </div>
                        <div className="text-xs text-[#4b5750] mt-1 tabular-nums">
                          4 câu hỏi · {isSelected ? 'Đang chọn' : 'Chọn riêng'}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#dce1db]">
                <button
                  type="button"
                  onClick={() => setScope('all')}
                  className={`px-4 py-2 text-sm font-medium rounded-md border transition-colors ${
                    scope === 'all'
                      ? 'border-[#1c3d5a] bg-[#eef2f5] text-[#1c3d5a]'
                      : 'border-[#dce1db] bg-white text-[#4b5750] hover:text-[#151b18]'
                  }`}
                >
                  Tổng hợp cả 3 địa danh (12 câu)
                </button>

                <button
                  type="button"
                  onClick={() => startQuiz(scope)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#1c3d5a] hover:bg-[#142d44] rounded-md transition-colors whitespace-nowrap"
                >
                  {scope === 'all'
                    ? 'Bắt đầu 12 câu hỏi'
                    : `Bắt đầu 4 câu · ${LANDMARKS.find((l) => l.id === scope)?.name}`}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {phase === 'PLAYING' && currentQuestion && currentLandmark && (
            <div className="grid lg:grid-cols-[280px_1fr]">
              {/* Side landmark visual context */}
              <div className="bg-[#f9faf8] border-b lg:border-b-0 lg:border-r border-[#dce1db] flex flex-col">
                <div className="aspect-[16/9] lg:aspect-[4/3] w-full overflow-hidden bg-[#e5e9e4]">
                  <ResilientImage
                    src={currentLandmark.image}
                    alt={currentLandmark.name}
                    fallbackTitle={currentLandmark.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#4b5750]">Chủ đề câu hỏi</div>
                    <div className="font-serif text-xl font-semibold text-[#151b18] mt-1">
                      {currentLandmark.name}
                    </div>
                    <div className="text-xs text-[#4b5750] mt-1">
                      {currentLandmark.kicker}
                    </div>
                  </div>
                  <div className="space-y-2 pt-3 border-t border-[#dce1db]">
                    <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#4b5750]">
                      <span>Tiến độ</span>
                      <span className="text-[#151b18] font-medium">
                        {currentIndex + 1}/{activeQuestions.length}
                      </span>
                    </div>
                    <div className="h-1.5 bg-[#dce1db] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#1c3d5a] transition-all duration-300"
                        style={{
                          width: `${((currentIndex + (chosenIndex !== null ? 1 : 0)) / activeQuestions.length) * 100}%`,
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#4b5750]">
                      <span>Điểm hiện tại</span>
                      <span className="text-[#1b5e3c] font-semibold">
                        {scoreCount} đúng
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Question & options */}
              <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-mono text-[#4b5750] tabular-nums">
                      Câu {currentIndex + 1} / {activeQuestions.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPhase('MENU')}
                      className="text-xs font-medium text-[#4b5750] hover:text-[#151b18] underline underline-offset-4"
                    >
                      Đổi chủ đề
                    </button>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#151b18] leading-snug">
                    {currentQuestion.question}
                  </h3>

                  <div className="space-y-2.5">
                    {currentQuestion.options.map((opt, idx) => {
                      const isPicked = chosenIndex === idx;
                      const isRightOption = idx === currentQuestion.correctIndex;
                      const answered = chosenIndex !== null;
                      const letter = String.fromCharCode(65 + idx);

                      let style =
                        'border-[#dce1db] bg-white text-[#151b18] hover:border-[#1c3d5a] hover:bg-[#f6f8fa]';
                      if (answered) {
                        if (isRightOption) {
                          style = 'border-[#1b5e3c] bg-[#eaf2ed] text-[#151b18]';
                        } else if (isPicked && !isRightOption) {
                          style = 'border-[#9e2a2b] bg-[#f9ecec] text-[#151b18]';
                        } else {
                          style = 'border-[#dce1db] bg-[#f9faf8] text-[#4b5750] opacity-75';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelectOption(idx)}
                          disabled={answered}
                          className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left rounded-md border text-sm sm:text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c3d5a] ${style}`}
                        >
                          <span className="flex items-start gap-3">
                            <span className="font-mono text-xs font-semibold w-6 h-6 shrink-0 rounded-sm bg-[#eef1ed] text-[#151b18] flex items-center justify-center mt-0.5">
                              {letter}
                            </span>
                            <span className="leading-snug">{opt}</span>
                          </span>
                          {answered && isRightOption && (
                            <CheckCircle2 className="w-5 h-5 text-[#1b5e3c] shrink-0" />
                          )}
                          {answered && isPicked && !isRightOption && (
                            <XCircle className="w-5 h-5 text-[#9e2a2b] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Explanation & next */}
                {chosenIndex !== null && (
                  <div className="space-y-4 pt-4 border-t border-[#dce1db]">
                    <div
                      className={`p-4 rounded-md border text-sm leading-relaxed ${
                        chosenIndex === currentQuestion.correctIndex
                          ? 'bg-[#eaf2ed] border-[#1b5e3c]/35 text-[#151b18]'
                          : 'bg-[#f9ecec] border-[#9e2a2b]/30 text-[#151b18]'
                      }`}
                    >
                      <div className="font-semibold mb-1">
                        {chosenIndex === currentQuestion.correctIndex
                          ? 'Chính xác!'
                          : `Chưa đúng — Đáp án đúng là ${String.fromCharCode(65 + currentQuestion.correctIndex)}`}
                      </div>
                      <p className="text-[#2d3631]">{currentQuestion.explanation}</p>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#1c3d5a] hover:bg-[#142d44] rounded-md transition-colors"
                      >
                        {currentIndex + 1 < activeQuestions.length
                          ? 'Câu tiếp theo'
                          : 'Xem kết quả'}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {phase === 'RESULT' && (
            <div className="p-6 sm:p-10 space-y-8">
              <div className="text-center max-w-xl mx-auto space-y-3">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-md bg-[#eef2f5] text-[#1c3d5a]">
                  <Trophy className="w-7 h-7" />
                </div>
                <p className="text-xs font-mono text-[#4b5750] tabular-nums">
                  {scoreCount}/{activeQuestions.length} câu trả lời đúng · {accuracyPct}%
                </p>
                <h3 className="font-serif text-3xl font-semibold text-[#151b18]">
                  {getRankTitle(accuracyPct)}
                </h3>
                <p className="text-sm text-[#4b5750] leading-relaxed">
                  {accuracyPct >= 70
                    ? 'Kiến thức về Sa Pa của bạn thật ấn tượng! Bạn đã sẵn sàng cho chuyến hành trình thực tế tới phố núi mù sương.'
                    : 'Một lần chơi rất vui! Hãy xem lại các ghi chú thú vị bên dưới rồi thử chinh phục điểm tuyệt đối nhé.'}
                </p>
              </div>

              {/* Per-landmark mastery breakdown */}
              <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-[#dce1db]">
                {LANDMARKS.map((landmark) => {
                  const relevant = records.filter(
                    (r) => r.question.landmarkId === landmark.id
                  );
                  if (relevant.length === 0) {
                    return (
                      <div
                        key={landmark.id}
                        className="p-4 rounded-md border border-[#dce1db] bg-[#f9faf8] text-sm"
                      >
                        <div className="font-serif font-semibold text-[#151b18]">
                          {landmark.name}
                        </div>
                        <div className="text-xs text-[#4b5750] mt-1">
                          Chưa có trong lượt này
                        </div>
                      </div>
                    );
                  }
                  const right = relevant.filter((r) => r.isCorrect).length;
                  const pct = Math.round((right / relevant.length) * 100);
                  return (
                    <div
                      key={landmark.id}
                      className="p-4 rounded-md border border-[#dce1db] bg-[#f9faf8] space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif font-semibold text-[#151b18] text-sm">
                          {landmark.name}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#1c3d5a] tabular-nums">
                          {right}/{relevant.length}
                        </span>
                      </div>
                      <div className="h-1.5 bg-[#dce1db] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#1b5e3c]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Review wrong answers */}
              {wrongRecords.length > 0 && (
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setShowReview((prev) => !prev)}
                    className="text-sm font-semibold text-[#1c3d5a] underline underline-offset-4 hover:text-[#142d44]"
                  >
                    {showReview
                      ? 'Ẩn phần xem lại câu chưa đúng'
                      : `Xem lại ${wrongRecords.length} câu chưa đúng`}
                  </button>

                  {showReview && (
                    <div className="space-y-3 pt-2">
                      {wrongRecords.map((rec) => (
                        <div
                          key={rec.question.id}
                          className="p-4 rounded-md border border-[#dce1db] bg-[#f9faf8] text-sm space-y-1.5"
                        >
                          <div className="font-semibold text-[#151b18]">
                            {rec.question.question}
                          </div>
                          <div className="text-xs text-[#9e2a2b]">
                            Bạn chọn: {rec.question.options[rec.chosenIndex]}
                          </div>
                          <div className="text-xs text-[#1b5e3c] font-medium">
                            Đáp án đúng: {rec.question.options[rec.question.correctIndex]}
                          </div>
                          <p className="text-xs text-[#4b5750] pt-1 leading-relaxed">
                            {rec.question.explanation}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-[#dce1db]">
                <button
                  type="button"
                  onClick={() => startQuiz(scope)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#1c3d5a] hover:bg-[#142d44] rounded-md transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Chơi lại
                </button>
                <button
                  type="button"
                  onClick={() => setPhase('MENU')}
                  className="px-6 py-2.5 text-sm font-semibold text-[#151b18] bg-white border border-[#c5ccc3] hover:bg-[#f6f7f5] rounded-md transition-colors"
                >
                  Chọn chủ đề khác
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
