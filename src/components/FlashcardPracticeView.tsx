import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Volume2,
  Check,
  Bookmark,
  BookOpen,
  Flame,
  CalendarClock
} from 'lucide-react';
import { KanjiItem, KANJI_CATEGORIES } from '../data/kanjiData';
import {
  StudyStatus,
  SrsCardState,
  SrsRating,
  StudyStreakState,
  isCardDueToday,
  previewSrsIntervalLabel,
  shuffleArray
} from '../utils/kanjiLogic';
import { speakJapanese } from '../utils/speech';

interface FlashcardPracticeViewProps {
  allKanji: KanjiItem[];
  statusMap: Record<number, StudyStatus>;
  srsMap: Record<number, SrsCardState>;
  streak: StudyStreakState;
  onUpdateStatus: (id: number, status: StudyStatus) => void;
  onRateSrs: (id: number, rating: SrsRating) => void;
  onBackToTextbook: () => void;
}

type FlashcardStatusFilter = 'ALL' | 'due' | 'unlearned' | 'review' | 'learned';

export const FlashcardPracticeView: React.FC<FlashcardPracticeViewProps> = ({
  allKanji,
  statusMap,
  srsMap,
  streak,
  onUpdateStatus,
  onRateSrs,
  onBackToTextbook
}) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<FlashcardStatusFilter>('ALL');
  const [deck, setDeck] = useState<KanjiItem[]>(allKanji);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const touchStartX = useRef<number | null>(null);

  const dueTodayCount = useMemo(
    () =>
      allKanji.filter(
        item =>
          (categoryFilter === 'ALL' || item.category === categoryFilter) &&
          isCardDueToday(srsMap[item.id], statusMap[item.id] || 'unseen')
      ).length,
    [allKanji, categoryFilter, srsMap, statusMap]
  );

  // Rebuild deck when category or tab filter changes
  useEffect(() => {
    const filtered = allKanji.filter(item => {
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) return false;
      const st = statusMap[item.id] || 'unseen';
      if (statusFilter === 'due') return isCardDueToday(srsMap[item.id], st);
      if (statusFilter === 'learned') return st === 'learned';
      if (statusFilter === 'review') return st === 'review';
      if (statusFilter === 'unlearned') return st !== 'learned';
      return true;
    });
    setDeck(filtered);
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [allKanji, categoryFilter, statusFilter]);

  const currentCard = deck[currentIndex] || null;

  const handleNext = () => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex(prev => (prev < deck.length - 1 ? prev + 1 : 0));
  };

  const handlePrev = () => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex(prev => (prev > 0 ? prev - 1 : deck.length - 1));
  };

  const handleShuffle = () => {
    if (deck.length <= 1) return;
    setIsFlipped(false);
    setDeck(prev => shuffleArray(prev));
    setCurrentIndex(0);
  };

  const handleSrsRatingClick = (rating: SrsRating) => {
    if (!currentCard) return;
    onRateSrs(currentCard.id, rating);

    // If reviewing the Due Today queue and rated Hard/Good, remove card from current session queue smoothly
    if (statusFilter === 'due' && rating !== 'again') {
      setDeck(prev => {
        const next = prev.filter(c => c.id !== currentCard.id);
        setCurrentIndex(idx => (next.length === 0 ? 0 : Math.min(idx, next.length - 1)));
        return next;
      });
      setIsFlipped(false);
    } else {
      handleNext();
    }
  };

  // Keyboard shortcuts: Space to flip, ArrowLeft / ArrowRight to navigate
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped(prev => !prev);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deck.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 50) {
      if (deltaX < 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const currentStatus: StudyStatus = currentCard ? statusMap[currentCard.id] || 'unseen' : 'unseen';
  const currentSrs: SrsCardState | undefined = currentCard ? srsMap[currentCard.id] : undefined;

  return (
    <section className="max-w-[1100px] mx-auto px-3 sm:px-6 py-6 space-y-6">
      {/* Header + Daily Study Streak */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e2e8f0] dark:border-slate-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-mm">
            #လေ့ကျင့်ရန် · フラッシュカード練習 (SRS 3D Flashcards)
          </h1>
          <p className="text-xs sm:text-sm app-muted font-mm mt-1">
            ကတ်ကိုနှိပ်၍ (သို့မဟုတ် Space နှိပ်၍) လှန်ကြည့်ပြီး Spaced Repetition (Again / Hard / Good) ဖြင့် အမှတ်ပေးလေ့ကျင့်ပါ။
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
          {/* Daily Study Streak Metric */}
          <div
            data-testid="daily-streak-display"
            className="min-h-[42px] px-3.5 py-1.5 rounded-lg app-card border flex items-center gap-2 text-xs font-mono-num"
          >
            <Flame className="w-4 h-4 text-amber-500 shrink-0" />
            <span className="font-bold">Streak: {streak.currentStreak}d</span>
            <span aria-hidden="true" className="app-muted">·</span>
            <span className="app-muted">Today: {streak.totalReviewsToday}</span>
          </div>

          <button
            type="button"
            onClick={onBackToTextbook}
            className="min-h-[42px] px-4 py-2 rounded-lg border app-card text-xs font-semibold hover:opacity-90 flex items-center gap-2 cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-sky-600 dark:text-[#38bdf8]" />
            <span>Back to Textbook Grid</span>
          </button>
        </div>
      </div>

      {/* Filter & Deck Toolbar */}
      <div className="app-card rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="flashcard-category-select" className="sr-only">
            Filter flashcards by category
          </label>
          <select
            id="flashcard-category-select"
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            className="min-h-[40px] px-3 py-1.5 rounded-lg app-subcard border text-xs sm:text-sm font-medium"
          >
            {KANJI_CATEGORIES.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.nameJp} ({cat.range})
              </option>
            ))}
          </select>

          {/* Status & SRS Due Today Filter Segmented Buttons */}
          <div className="flex flex-wrap items-center p-1 rounded-lg app-subcard border gap-1">
            {(
              [
                { id: 'ALL', label: 'All (အားလုံး)' },
                { id: 'due', label: `Due Today (ယနေ့ပြန်လေ့ကျင့်ရန် · ${dueTodayCount})` },
                { id: 'unlearned', label: 'Unlearned' },
                { id: 'review', label: 'Review Later (復習)' },
                { id: 'learned', label: 'Learned (習得)' }
              ] as const
            ).map(tab => (
              <button
                key={tab.id}
                type="button"
                data-testid={`flashcard-filter-${tab.id}`}
                onClick={() => setStatusFilter(tab.id)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  statusFilter === tab.id
                    ? 'app-card text-sky-700 dark:text-[#38bdf8] shadow-2xs'
                    : 'app-muted hover:opacity-80'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span
            data-testid="flashcard-counter"
            className="text-xs sm:text-sm font-mono-num font-bold"
          >
            Card: {deck.length > 0 ? currentIndex + 1 : 0} / {deck.length}
          </span>

          <button
            type="button"
            onClick={handleShuffle}
            aria-label="Shuffle flashcards (ကျပန်း)"
            className="min-h-[40px] px-3 py-1.5 rounded-lg bg-sky-500/10 text-sky-700 dark:bg-sky-400/15 dark:text-[#38bdf8] text-xs font-semibold flex items-center gap-1.5 hover:bg-sky-500/20 transition-colors cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span className="font-mm">Shuffle (ကျပန်း)</span>
          </button>
        </div>
      </div>

      {/* Empty State if filter has 0 cards */}
      {!currentCard ? (
        <div className="app-card rounded-xl border p-10 text-center space-y-3">
          <p className="text-base font-bold font-mm">
            {statusFilter === 'due'
              ? 'ယနေ့အတွက် ပြန်လည်လေ့ကျင့်ရမည့် SRS ကတ်များ အားလုံးပြီးဆုံးသွားပါပြီ။'
              : 'ရွေးချယ်ထားသော စစ်ထုတ်မှုအတွက် ခန်းဂျီးကတ် မရှိသေးပါ။'}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('ALL');
              setStatusFilter('ALL');
            }}
            className="min-h-[42px] px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold cursor-pointer"
          >
            Show All 405 Kanji Cards
          </button>
        </div>
      ) : (
        <>
          {/* 3D Flip Flashcard Container */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="perspective-1200 w-full max-w-2xl mx-auto"
          >
            <div
              data-testid="flashcard-3d-inner"
              data-flipped={isFlipped ? 'true' : 'false'}
              className={`grid w-full min-h-[460px] sm:min-h-[520px] preserve-3d ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* FRONT FACE */}
              <div
                onClick={() => setIsFlipped(true)}
                className={`col-start-1 row-start-1 w-full backface-hidden rounded-2xl app-card border-2 shadow-lg p-6 sm:p-8 flex flex-col justify-between cursor-pointer ${
                  isFlipped ? 'pointer-events-none' : ''
                }`}
              >
                <div className="flex items-center justify-between text-xs app-muted font-mono-num">
                  <span>
                    No. {currentCard.id} · {currentCard.categoryJp}
                  </span>
                  <span>
                    画数: {currentCard.strokes} 画
                    {currentSrs && ` · Interval ${currentSrs.intervalDays}d`}
                  </span>
                </div>

                <div className="my-auto flex flex-col items-center justify-center text-center space-y-5 py-8">
                  <div
                    data-testid="flashcard-front-kanji"
                    className="text-8xl sm:text-9xl font-jp font-bold leading-none select-none"
                  >
                    {currentCard.kanji}
                  </div>

                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      speakJapanese(currentCard.vocab[0]?.cleanWord || currentCard.kanji);
                    }}
                    aria-label={`Pronounce Kanji ${currentCard.kanji}`}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-700 dark:bg-sky-400/15 dark:text-[#38bdf8] text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>発音を聞く (Listen)</span>
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs app-muted pt-3 border-t border-[#e2e8f0] dark:border-slate-700">
                  <span className="font-mm">အဖြေနှင့် မြန်မာအဓိပ္ပာယ်ကြည့်ရန် ကတ်ကိုနှိပ်ပါ</span>
                  <span className="font-semibold text-sky-600 dark:text-[#38bdf8] flex items-center gap-1">
                    <RotateCw className="w-3.5 h-3.5" /> Tap / Space to Flip
                  </span>
                </div>
              </div>

              {/* BACK FACE */}
              <div
                className={`col-start-1 row-start-1 w-full backface-hidden rotate-y-180 rounded-2xl app-card border-2 border-sky-500/60 dark:border-[#38bdf8]/60 shadow-lg p-5 sm:p-6 flex flex-col justify-between ${
                  !isFlipped ? 'pointer-events-none' : ''
                }`}
              >
                <div className="space-y-3">
                  {/* Back Header */}
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#e2e8f0] dark:border-slate-700">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl font-jp font-bold">{currentCard.kanji}</span>
                      <div className="text-xs">
                        <div className="font-bold">
                          音: {currentCard.onyomi} ／ 訓: {currentCard.kunyomi}
                        </div>
                        <div className="app-muted">
                          No. {currentCard.id} · {currentCard.strokes} 画 · {currentCard.english}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsFlipped(false)}
                      className="min-h-[38px] px-3 py-1.5 rounded-lg border app-subcard text-xs font-semibold flex items-center gap-1 hover:opacity-85 cursor-pointer"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>Front</span>
                    </button>
                  </div>

                  {/* Key Vocabularies */}
                  <div>
                    <div className="text-xs font-bold app-muted mb-1.5 font-mm">
                      အဓိက ဝေါဟာရများ (Key Vocabularies)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {currentCard.vocab.slice(0, 4).map((v, i) => (
                        <div
                          key={i}
                          className="p-2 rounded-lg app-subcard border flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-jp font-bold truncate">
                              {v.word} 【{v.reading}】
                            </div>
                            <div className="text-xs app-muted font-mm truncate">{v.meaning}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => speakJapanese(v.cleanWord)}
                            aria-label={`Pronounce ${v.cleanWord}`}
                            className="min-w-[34px] min-h-[34px] rounded-md app-card border flex items-center justify-center shrink-0 hover:text-sky-600 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Example Sentences */}
                  <div className="pt-2 border-t border-[#e2e8f0] dark:border-slate-700 space-y-1.5">
                    <div className="text-xs font-bold app-muted font-mm">
                      JLPT N3 ဥပမာဝါကျများ (Example Sentences)
                    </div>
                    {currentCard.sentences.map((s, idx) => (
                      <div
                        key={idx}
                        className="p-2 rounded-lg app-subcard border flex items-start justify-between gap-2"
                      >
                        <div className="text-xs space-y-0.5">
                          <div className="font-jp font-semibold">{s.jp}</div>
                          <div className="font-jp app-muted">{s.furigana}</div>
                          <div className="font-mm">{s.mm}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakJapanese(s.jp)}
                          aria-label={`Listen to example sentence ${idx + 1}`}
                          className="min-w-[34px] min-h-[34px] rounded-md app-card border flex items-center justify-center shrink-0 hover:text-sky-600 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Spaced Repetition (SRS) Rating Bar on Back of Flashcard */}
                <div className="mt-4 pt-3 border-t border-[#e2e8f0] dark:border-slate-700">
                  <div className="flex items-center justify-between text-[11px] app-muted mb-2">
                    <span className="font-semibold flex items-center gap-1">
                      <CalendarClock className="w-3.5 h-3.5 text-sky-600 dark:text-[#38bdf8]" />
                      <span>SRS Self-Rating (မှတ်မိမှုအဆင့် ရွေးချယ်ပါ)</span>
                    </span>
                    {currentSrs && (
                      <span className="font-mono-num">
                        Ease {currentSrs.ease.toFixed(2)} · Reps {currentSrs.reps}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      data-testid="srs-rate-again"
                      onClick={() => handleSrsRatingClick('again')}
                      className="min-h-[44px] px-2.5 py-2 rounded-xl border border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-rose-700 dark:text-rose-300 text-xs font-bold flex flex-col items-center justify-center transition-colors cursor-pointer"
                    >
                      <span className="font-mm">Again (မမှတ်မိ)</span>
                      <span className="text-[10px] font-mono-num opacity-80">
                        {previewSrsIntervalLabel(currentSrs, 'again')}
                      </span>
                    </button>

                    <button
                      type="button"
                      data-testid="srs-rate-hard"
                      onClick={() => handleSrsRatingClick('hard')}
                      className="min-h-[44px] px-2.5 py-2 rounded-xl border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-800 dark:text-amber-300 text-xs font-bold flex flex-col items-center justify-center transition-colors cursor-pointer"
                    >
                      <span className="font-mm">Hard (ခက်)</span>
                      <span className="text-[10px] font-mono-num opacity-80">
                        {previewSrsIntervalLabel(currentSrs, 'hard')}
                      </span>
                    </button>

                    <button
                      type="button"
                      data-testid="srs-rate-good"
                      onClick={() => handleSrsRatingClick('good')}
                      className="min-h-[44px] px-2.5 py-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex flex-col items-center justify-center transition-colors cursor-pointer"
                    >
                      <span className="font-mm">Good (မှတ်မိပြီ)</span>
                      <span className="text-[10px] font-mono-num opacity-80">
                        {previewSrsIntervalLabel(currentSrs, 'good')}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Flashcard Controls Bar */}
          <div className="max-w-2xl mx-auto flex flex-wrap items-center justify-between gap-3 app-card rounded-xl border p-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous card"
                className="min-h-[44px] px-4 py-2 rounded-lg border app-subcard text-xs sm:text-sm font-semibold flex items-center gap-1.5 hover:opacity-85 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() => setIsFlipped(prev => !prev)}
                aria-label="Flip flashcard"
                className="min-h-[44px] px-5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 dark:bg-[#38bdf8] dark:hover:bg-sky-300 text-white dark:text-slate-950 text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RotateCw className="w-4 h-4" />
                <span>Flip Card</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next card"
                className="min-h-[44px] px-4 py-2 rounded-lg border app-subcard text-xs sm:text-sm font-semibold flex items-center gap-1.5 hover:opacity-85 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onUpdateStatus(currentCard.id, currentStatus === 'review' ? 'unseen' : 'review')
                }
                className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                  currentStatus === 'review'
                    ? 'bg-amber-500/15 border-amber-500 text-amber-700 dark:text-amber-300'
                    : 'app-subcard app-muted hover:opacity-85'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span>Review Later</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onUpdateStatus(currentCard.id, currentStatus === 'learned' ? 'unseen' : 'learned')
                }
                className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                  currentStatus === 'learned'
                    ? 'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                    : 'app-subcard app-muted hover:opacity-85'
                }`}
              >
                <Check className="w-4 h-4" />
                <span>Mark as Learned</span>
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
};
