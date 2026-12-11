import React, { useState, useMemo, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  Volume2,
  RotateCcw,
  ArrowRight,
  Award,
  BookOpen,
  Timer,
  VolumeX
} from 'lucide-react';
import { KanjiItem, KANJI_CATEGORIES } from '../data/kanjiData';
import {
  ExamQuestionType,
  ExamPoolFilter,
  StudyStatus,
  filterExamPool,
  generateExamQuestions,
  calculateExamSummary
} from '../utils/kanjiLogic';
import { speakJapanese } from '../utils/speech';

interface MockExamViewProps {
  allKanji: KanjiItem[];
  statusMap: Record<number, StudyStatus>;
  onBackToTextbook: () => void;
}

function formatTimer(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const MockExamView: React.FC<MockExamViewProps> = ({
  allKanji,
  statusMap,
  onBackToTextbook
}) => {
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [questionType, setQuestionType] = useState<'ALL' | ExamQuestionType>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [poolFilter, setPoolFilter] = useState<ExamPoolFilter>('ALL');
  const [examSeed, setExamSeed] = useState<number>(101);
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  // Optional toggleable Exam Timer
  const [timerEnabled, setTimerEnabled] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  const reviewPoolCount = useMemo(
    () => filterExamPool(allKanji, categoryFilter, 'review', statusMap).length,
    [allKanji, categoryFilter, statusMap]
  );
  const unlearnedPoolCount = useMemo(
    () => filterExamPool(allKanji, categoryFilter, 'unlearned', statusMap).length,
    [allKanji, categoryFilter, statusMap]
  );

  const questions = useMemo(
    () =>
      generateExamQuestions(
        allKanji,
        questionCount,
        questionType,
        categoryFilter,
        examSeed,
        poolFilter,
        statusMap
      ),
    [allKanji, questionCount, questionType, categoryFilter, examSeed, poolFilter, statusMap]
  );

  useEffect(() => {
    if (!timerEnabled || isSubmitted || questions.length === 0) return;
    const id = window.setInterval(() => {
      setElapsedSeconds(prev => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerEnabled, isSubmitted, questions.length]);

  const currentQ = questions[currentQIndex];
  const selectedOption = currentQ ? answers[currentQ.id] : undefined;
  const hasAnsweredCurrent = selectedOption !== undefined;

  const handleSelectOption = (optionIdx: number) => {
    if (!currentQ || hasAnsweredCurrent) return;
    setAnswers(prev => ({
      ...prev,
      [currentQ.id]: optionIdx
    }));
  };

  const handleStartNewExam = (
    newCount = questionCount,
    newType = questionType,
    newCat = categoryFilter,
    newPool = poolFilter
  ) => {
    setQuestionCount(newCount);
    setQuestionType(newType);
    setCategoryFilter(newCat);
    setPoolFilter(newPool);
    setExamSeed(Date.now());
    setCurrentQIndex(0);
    setAnswers({});
    setIsSubmitted(false);
    setElapsedSeconds(0);
  };

  const summary = useMemo(
    () => calculateExamSummary(questions, answers),
    [questions, answers]
  );

  const answeredCount = Object.keys(answers).length;

  return (
    <section className="max-w-[1040px] mx-auto px-3 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e2e8f0] dark:border-slate-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-mm">
            #စမ်းသပ်ဖြေဆိုရန် · JLPT N3 模擬試験 (Mock Quiz Engine)
          </h1>
          <p className="text-xs sm:text-sm app-muted font-mm mt-1">
            JLPT N3 စာမေးပွဲပုံစံ မေးခွန်း (၃) မျိုး (漢字読み・表記・文脈規定) ဖြင့် ဝေါဟာရ ၁,၃၁၀ လုံးလုံးကို စမ်းသပ်ဖြေဆိုပါ
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToTextbook}
          className="min-h-[42px] px-4 py-2 rounded-lg border app-card text-xs font-semibold hover:opacity-90 flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <BookOpen className="w-4 h-4 text-sky-600 dark:text-[#38bdf8]" />
          <span>Back to Textbook Grid</span>
        </button>
      </div>

      {/* Exam Config Bar */}
      <div className="app-card rounded-xl border p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="exam-type-select" className="sr-only">
              Question Type
            </label>
            <select
              id="exam-type-select"
              value={questionType}
              onChange={e =>
                handleStartNewExam(
                  questionCount,
                  e.target.value as 'ALL' | ExamQuestionType,
                  categoryFilter,
                  poolFilter
                )
              }
              className="min-h-[40px] px-3 py-1.5 rounded-lg app-subcard border text-xs sm:text-sm font-medium"
            >
              <option value="ALL">All Question Types (総合問題)</option>
              <option value="reading">Type 1: 漢字読み (Kanji → Reading)</option>
              <option value="kanji">Type 2: 表記問題 (Hiragana → Kanji)</option>
              <option value="context">Type 3: 文脈規定 (Contextual Usage)</option>
            </select>

            <label htmlFor="exam-category-select" className="sr-only">
              Exam Category
            </label>
            <select
              id="exam-category-select"
              value={categoryFilter}
              onChange={e =>
                handleStartNewExam(questionCount, questionType, e.target.value, poolFilter)
              }
              className="min-h-[40px] px-3 py-1.5 rounded-lg app-subcard border text-xs sm:text-sm font-medium"
            >
              {KANJI_CATEGORIES.map(c => (
                <option key={c.id} value={c.id}>
                  {c.nameJp} ({c.range})
                </option>
              ))}
            </select>

            <label htmlFor="exam-count-select" className="sr-only">
              Number of Questions
            </label>
            <select
              id="exam-count-select"
              value={questionCount}
              onChange={e =>
                handleStartNewExam(Number(e.target.value), questionType, categoryFilter, poolFilter)
              }
              className="min-h-[40px] px-3 py-1.5 rounded-lg app-subcard border text-xs sm:text-sm font-medium"
            >
              <option value={10}>10 Questions (10問)</option>
              <option value={20}>20 Questions (20問)</option>
              <option value={30}>30 Questions (30問)</option>
              <option value={50}>50 Questions (50問)</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            {/* Optional Exam Timer Toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={timerEnabled}
              data-testid="exam-timer-toggle"
              onClick={() => {
                setTimerEnabled(prev => {
                  const next = !prev;
                  if (next && elapsedSeconds === 0) setElapsedSeconds(0);
                  return next;
                });
              }}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                timerEnabled
                  ? 'bg-sky-500/15 border-sky-500 text-sky-700 dark:text-[#38bdf8]'
                  : 'app-subcard app-muted'
              }`}
            >
              <Timer className="w-3.5 h-3.5" />
              <span className="font-mono-num">
                {timerEnabled ? formatTimer(elapsedSeconds) : 'Timer: OFF'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleStartNewExam()}
              className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-sky-500/10 text-sky-700 dark:bg-sky-400/15 dark:text-[#38bdf8] text-xs font-semibold flex items-center gap-1.5 hover:bg-sky-500/20 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>New Quiz Set</span>
            </button>
          </div>
        </div>

        {/* Exam Pool Selector: All / Review Later Only / Unlearned Only */}
        <div className="pt-3 border-t border-[#e2e8f0] dark:border-slate-700 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold app-muted">Exam Source Pool (出題範囲):</span>
          <div className="inline-flex flex-wrap items-center p-1 rounded-lg app-subcard border gap-1">
            {(
              [
                { id: 'ALL', label: `All Kanji (${allKanji.length})` },
                { id: 'review', label: `Review Later 復習 (${reviewPoolCount})` },
                { id: 'unlearned', label: `Unlearned 未習得 (${unlearnedPoolCount})` }
              ] as const
            ).map(opt => (
              <button
                key={opt.id}
                type="button"
                data-testid={`exam-pool-${opt.id}`}
                onClick={() =>
                  handleStartNewExam(questionCount, questionType, categoryFilter, opt.id)
                }
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  poolFilter === opt.id
                    ? 'app-card text-sky-700 dark:text-[#38bdf8] shadow-2xs'
                    : 'app-muted hover:opacity-80'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Empty Pool State */}
      {questions.length === 0 ? (
        <div className="app-card rounded-2xl border p-10 text-center space-y-3">
          <p className="text-base font-bold font-mm">
            ရွေးချယ်ထားသော အုပ်စု ({poolFilter === 'review' ? 'Review Later 復習' : 'Unlearned 未習得'}) တွင် ခန်းဂျီး မရှိသေးပါ။
          </p>
          <p className="text-xs app-muted font-mm">
            Textbook သို့မဟုတ် Flashcards တွင် ခန်းဂျီးများကို 復習 (Review Later) မှတ်သားပြီးမှ ပြန်စမ်းသပ်ပါ၊ သို့မဟုတ် All Kanji ဖြင့် ဖြေဆိုပါ။
          </p>
          <button
            type="button"
            onClick={() => handleStartNewExam(questionCount, questionType, 'ALL', 'ALL')}
            className="min-h-[42px] px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-bold cursor-pointer"
          >
            Switch to All 405 Kanji
          </button>
        </div>
      ) : isSubmitted ? (
        /* Results Summary View */
        <div
          data-testid="exam-summary-card"
          className="app-card rounded-2xl border p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#e2e8f0] dark:border-slate-700">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-600 dark:text-[#38bdf8]">
                <Award className="w-4 h-4" />
                <span>JLPT N3 MOCK EXAM RESULT · စာမေးပွဲရလဒ်</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-mono-num">
                Score: {summary.correct} / {summary.total} ({summary.percentage}%)
              </h2>
              <p className="text-sm font-semibold app-muted font-mm">
                သတ်မှတ်အဆင့် — {summary.grade}
                {timerEnabled && (
                  <span className="ml-2 font-mono-num">
                    · Elapsed Time: {formatTimer(elapsedSeconds)}
                  </span>
                )}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setCurrentQIndex(0);
                  setIsSubmitted(false);
                  setElapsedSeconds(0);
                }}
                className="min-h-[44px] px-4 py-2 rounded-lg border app-subcard text-xs font-semibold hover:opacity-90 cursor-pointer"
              >
                Retry Same Set
              </button>
              <button
                type="button"
                onClick={() => handleStartNewExam()}
                className="min-h-[44px] px-5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 dark:bg-[#38bdf8] text-white dark:text-slate-950 text-xs font-bold cursor-pointer"
              >
                Generate New Exam
              </button>
            </div>
          </div>

          {/* Review of Incorrect Answers */}
          {summary.wrongQuestions.length === 0 ? (
            <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-1">
              <p className="text-base font-bold text-emerald-700 dark:text-emerald-300">
                満点合格！ All {summary.total} questions answered correctly!
              </p>
              <p className="text-xs app-muted font-mm">
                မေးခွန်းအားလုံးကို မှန်ကန်စွာ ဖြေဆိုနိုင်ခဲ့ပါသည်။
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <h3 className="text-sm font-bold font-mm">
                မှားယွင်းခဲ့သော မေးခွန်းများ ပြန်လည်လေ့လာရန် ({summary.wrongQuestions.length} ခု)
              </h3>
              <div className="space-y-3">
                {summary.wrongQuestions.map(({ question, selectedIndex }, i) => (
                  <div
                    key={question.id}
                    className="p-4 rounded-xl app-subcard border space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs font-mono-num app-muted">
                        #{i + 1} · {question.typeLabelJp} · Kanji No. {question.kanjiId} (
                        {question.targetKanji})
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          speakJapanese(
                            question.type === 'context'
                              ? question.fullSentenceJp
                              : question.options[question.correctIndex]
                          )
                        }
                        className="px-2.5 py-1 rounded app-card border text-xs flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-sky-600 dark:text-[#38bdf8]" />
                        <span>{question.type === 'context' ? '全文を聞く' : '音声'}</span>
                      </button>
                    </div>
                    <p className="text-sm font-jp font-bold">
                      {question.promptJp} — {question.promptSub}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs">
                      <span className="text-rose-600 dark:text-rose-400 font-semibold">
                        ✗ Your Answer:{' '}
                        {selectedIndex >= 0 ? question.options[selectedIndex] : 'Unanswered'}
                      </span>
                      <span className="text-emerald-700 dark:text-emerald-400 font-bold">
                        ✓ Correct Answer: {question.options[question.correctIndex]}
                      </span>
                    </div>
                    <p className="text-xs app-muted font-mm">{question.explanationMm}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        currentQ && (
          <div
            data-testid="exam-active-question"
            className="app-card rounded-2xl border p-5 sm:p-8 space-y-6"
          >
            {/* Progress Bar & Question Meta */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono-num app-muted">
                <span>
                  Question {currentQIndex + 1} of {questions.length} · {currentQ.typeLabelJp}
                </span>
                <span>
                  Answered: {answeredCount} / {questions.length}
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-sky-600 dark:bg-[#38bdf8] transition-all duration-200"
                  style={{ width: `${((currentQIndex + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Prompt Box */}
            <div className="p-5 rounded-xl app-subcard border space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-sky-700 dark:text-[#38bdf8] font-mm">
                  {currentQ.typeLabelMm} (Kanji No. {currentQ.kanjiId})
                </span>

                {/* Type 3 Context Audio Fix: Hidden/disabled before answering; speaks full sentence after */}
                {currentQ.type === 'context' ? (
                  hasAnsweredCurrent ? (
                    <button
                      type="button"
                      data-testid="exam-full-sentence-audio"
                      onClick={() => speakJapanese(currentQ.fullSentenceJp)}
                      aria-label="Listen to complete Japanese sentence"
                      className="min-h-[36px] px-3 py-1 rounded-lg app-card border text-xs font-semibold text-sky-700 dark:text-[#38bdf8] flex items-center gap-1.5 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>全文を聞く (Full Sentence)</span>
                    </button>
                  ) : (
                    <span
                      data-testid="exam-context-audio-locked"
                      className="min-h-[36px] px-2.5 py-1 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 text-[11px] app-muted flex items-center gap-1.5 select-none"
                    >
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>解答後に全文音声可</span>
                    </span>
                  )
                ) : (
                  currentQ.audioPromptText && (
                    <button
                      type="button"
                      onClick={() => speakJapanese(currentQ.audioPromptText!)}
                      aria-label="Listen to question word"
                      className="min-h-[36px] px-2.5 py-1 rounded-lg app-card border text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-sky-600 dark:text-[#38bdf8]" />
                      <span>音声</span>
                    </button>
                  )
                )}
              </div>

              <h2 className="text-lg sm:text-xl font-jp font-bold leading-relaxed">
                {currentQ.promptJp}
              </h2>
              <p className="text-sm sm:text-base font-jp font-semibold app-muted font-mm">
                {currentQ.promptSub}
              </p>
            </div>

            {/* 4 Multiple Choice Options */}
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              role="radiogroup"
              aria-label="Answer options"
            >
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQ.correctIndex;

                let btnStyle =
                  'app-subcard border-2 hover:border-sky-500 dark:hover:border-[#38bdf8]';

                if (hasAnsweredCurrent) {
                  if (isCorrect) {
                    btnStyle =
                      'bg-emerald-500/15 border-2 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
                  } else if (isSelected && !isCorrect) {
                    btnStyle =
                      'bg-rose-500/15 border-2 border-rose-500 text-rose-900 dark:text-rose-200';
                  } else {
                    btnStyle = 'app-subcard border-2 opacity-55';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    data-testid={`exam-option-${idx}`}
                    disabled={hasAnsweredCurrent}
                    onClick={() => handleSelectOption(idx)}
                    className={`min-h-[54px] p-4 rounded-xl text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${btnStyle}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg app-card border flex items-center justify-center text-xs font-mono-num font-bold shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-base sm:text-lg font-jp font-semibold">{opt}</span>
                    </div>

                    {hasAnsweredCurrent && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                    {hasAnsweredCurrent && isSelected && !isCorrect && (
                      <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Immediate Visual & Pedagogical Feedback */}
            {hasAnsweredCurrent && (
              <div
                data-testid="exam-immediate-feedback"
                className={`p-4 rounded-xl border space-y-1.5 ${
                  selectedOption === currentQ.correctIndex
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-950 dark:text-emerald-100'
                    : 'bg-rose-500/10 border-rose-500/40 text-rose-950 dark:text-rose-100'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold">
                    {selectedOption === currentQ.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span>正解！ (Correct · အဖြေမှန်ပါသည်)</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                        <span>不正解 (Incorrect · အဖြေမှားနေပါသည်)</span>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      speakJapanese(
                        currentQ.type === 'context'
                          ? currentQ.fullSentenceJp
                          : currentQ.options[currentQ.correctIndex]
                      )
                    }
                    className="text-xs font-semibold underline flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>
                      {currentQ.type === 'context' ? '全文を聞く (Play Sentence)' : '正解を聞く'}
                    </span>
                  </button>
                </div>
                <p className="text-xs font-jp">{currentQ.explanationJp}</p>
                <p className="text-xs font-mm">{currentQ.explanationMm}</p>
              </div>
            )}

            {/* Navigation Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-[#e2e8f0] dark:border-slate-700">
              <button
                type="button"
                disabled={currentQIndex === 0}
                onClick={() => setCurrentQIndex(prev => Math.max(0, prev - 1))}
                className="min-h-[42px] px-4 py-2 rounded-lg border app-subcard text-xs font-semibold disabled:opacity-40 cursor-pointer"
              >
                Previous Question
              </button>

              {currentQIndex < questions.length - 1 ? (
                <button
                  type="button"
                  data-testid="exam-next-button"
                  onClick={() => setCurrentQIndex(prev => prev + 1)}
                  className="min-h-[42px] px-5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 dark:bg-[#38bdf8] text-white dark:text-slate-950 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  data-testid="exam-finish-button"
                  onClick={() => setIsSubmitted(true)}
                  className="min-h-[42px] px-6 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  <span>Finish &amp; View Score Summary</span>
                </button>
              )}
            </div>
          </div>
        )
      )}
    </section>
  );
};
