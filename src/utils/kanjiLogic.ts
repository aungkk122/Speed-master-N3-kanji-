import { KanjiItem, KanjiVocab } from '../data/kanjiData';
import type { SpeechSpeed } from './speech';

export type StudyStatus = 'unseen' | 'review' | 'learned';
export type ExamQuestionType = 'reading' | 'kanji' | 'context';
export type ExamPoolFilter = 'ALL' | 'review' | 'unlearned';
export type SrsRating = 'again' | 'hard' | 'good';

export interface SrsCardState {
  nextReviewAt: number; // Unix timestamp in ms
  intervalDays: number;
  ease: number;
  reps: number;
  lastReviewedAt: number;
}

export interface StudyStreakState {
  currentStreak: number;
  longestStreak: number;
  lastStudyDate: string | null; // Local YYYY-MM-DD
  totalReviewsToday: number;
  todayDate: string; // Local YYYY-MM-DD
}

export interface ProgressBackupPayload {
  version: 1;
  exportedAt: string;
  statusMap: Record<number, StudyStatus>;
  srsMap: Record<number, SrsCardState>;
  streak: StudyStreakState;
  speechSpeed?: SpeechSpeed;
}

export interface ExamQuestion {
  id: string;
  kanjiId: number;
  targetKanji: string;
  type: ExamQuestionType;
  typeLabelJp: string;
  typeLabelMm: string;
  promptJp: string;
  promptSub: string;
  highlightWord: string;
  /** Audio text safe to play BEFORE answering (null for Type 3 context so it never spoils the blank) */
  audioPromptText: string | null;
  /** Full Japanese sentence (used for Type 3 after answering, or example reinforcement) */
  fullSentenceJp: string;
  options: string[];
  correctIndex: number;
  explanationJp: string;
  explanationMm: string;
}

export interface ExamSummary {
  total: number;
  correct: number;
  incorrect: number;
  percentage: number;
  passed: boolean;
  grade: string;
  wrongQuestions: {
    question: ExamQuestion;
    selectedIndex: number;
  }[];
}

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Format a Date to local YYYY-MM-DD string
 */
export function toLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createInitialStreak(now: Date = new Date()): StudyStreakState {
  return {
    currentStreak: 0,
    longestStreak: 0,
    lastStudyDate: null,
    totalReviewsToday: 0,
    todayDate: toLocalDateKey(now)
  };
}

/**
 * Updates daily study streak when a flashcard is reviewed
 */
export function updateStudyStreak(
  prev: StudyStreakState,
  now: Date = new Date()
): StudyStreakState {
  const today = toLocalDateKey(now);
  const yesterdayDate = new Date(now.getTime() - DAY_MS);
  const yesterday = toLocalDateKey(yesterdayDate);

  const reviewsToday = prev.todayDate === today ? prev.totalReviewsToday + 1 : 1;

  if (prev.lastStudyDate === today) {
    return {
      ...prev,
      totalReviewsToday: reviewsToday,
      todayDate: today
    };
  }

  let nextStreak = 1;
  if (prev.lastStudyDate === yesterday) {
    nextStreak = prev.currentStreak + 1;
  }

  return {
    currentStreak: nextStreak,
    longestStreak: Math.max(prev.longestStreak, nextStreak),
    lastStudyDate: today,
    totalReviewsToday: reviewsToday,
    todayDate: today
  };
}

/**
 * Lightweight SM-2 inspired Spaced Repetition scheduler for Flashcard Practice
 */
export function calculateNextSrsState(
  prev: SrsCardState | undefined,
  rating: SrsRating,
  nowMs: number = Date.now()
): SrsCardState {
  const prevEase = prev?.ease ?? 2.5;
  const prevInterval = prev?.intervalDays ?? 0;
  const prevReps = prev?.reps ?? 0;

  if (rating === 'again') {
    const ease = Number(Math.max(1.3, prevEase - 0.2).toFixed(2));
    return {
      // Due again in 10 minutes (stays inside "Due Today")
      nextReviewAt: nowMs + 10 * 60 * 1000,
      intervalDays: 0,
      ease,
      reps: 0,
      lastReviewedAt: nowMs
    };
  }

  if (rating === 'hard') {
    const ease = Number(Math.max(1.3, prevEase - 0.15).toFixed(2));
    const intervalDays = prevInterval > 0 ? Math.max(1, Math.round(prevInterval * 1.2)) : 1;
    return {
      nextReviewAt: nowMs + intervalDays * DAY_MS,
      intervalDays,
      ease,
      reps: prevReps + 1,
      lastReviewedAt: nowMs
    };
  }

  // rating === 'good'
  const ease = Number(Math.min(3.0, prevEase + 0.05).toFixed(2));
  let intervalDays = 1;
  if (prevReps === 0) intervalDays = 1;
  else if (prevReps === 1) intervalDays = 3;
  else intervalDays = Math.max(4, Math.round(prevInterval * prevEase));

  return {
    nextReviewAt: nowMs + intervalDays * DAY_MS,
    intervalDays,
    ease,
    reps: prevReps + 1,
    lastReviewedAt: nowMs
  };
}

/**
 * Returns true if a Kanji card is due for review today (or marked Review Later without an SRS schedule)
 */
export function isCardDueToday(
  srs: SrsCardState | undefined,
  status: StudyStatus = 'unseen',
  nowMs: number = Date.now()
): boolean {
  const endOfToday = new Date(nowMs);
  endOfToday.setHours(23, 59, 59, 999);
  if (srs) {
    return srs.nextReviewAt <= endOfToday.getTime();
  }
  return status === 'review';
}

/**
 * Preview human-readable next interval label for SRS buttons
 */
export function previewSrsIntervalLabel(
  prev: SrsCardState | undefined,
  rating: SrsRating
): string {
  const next = calculateNextSrsState(prev, rating, 0);
  if (next.intervalDays === 0) return '< 10m';
  if (next.intervalDays === 1) return '1d';
  return `${next.intervalDays}d`;
}

/**
 * Validates an imported JSON progress backup file
 */
export function validateProgressBackup(
  raw: unknown
): { ok: true; data: ProgressBackupPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Backup file must be a valid JSON object.' };
  }

  const obj = raw as Record<string, unknown>;
  if (obj.version !== 1) {
    return { ok: false, error: 'Unsupported backup format version.' };
  }

  const validStatuses = new Set<StudyStatus>(['unseen', 'review', 'learned']);
  const cleanStatusMap: Record<number, StudyStatus> = {};
  if (obj.statusMap && typeof obj.statusMap === 'object') {
    for (const [k, v] of Object.entries(obj.statusMap as Record<string, unknown>)) {
      const id = Number(k);
      if (Number.isInteger(id) && id >= 1 && id <= 405 && validStatuses.has(v as StudyStatus)) {
        cleanStatusMap[id] = v as StudyStatus;
      }
    }
  } else {
    return { ok: false, error: 'Missing statusMap in backup file.' };
  }

  const cleanSrsMap: Record<number, SrsCardState> = {};
  if (obj.srsMap && typeof obj.srsMap === 'object') {
    for (const [k, v] of Object.entries(obj.srsMap as Record<string, unknown>)) {
      const id = Number(k);
      if (Number.isInteger(id) && id >= 1 && id <= 405 && v && typeof v === 'object') {
        const card = v as Record<string, unknown>;
        if (
          typeof card.nextReviewAt === 'number' &&
          typeof card.intervalDays === 'number' &&
          typeof card.ease === 'number'
        ) {
          cleanSrsMap[id] = {
            nextReviewAt: card.nextReviewAt,
            intervalDays: Math.max(0, card.intervalDays),
            ease: Math.min(3.0, Math.max(1.3, card.ease)),
            reps: typeof card.reps === 'number' ? Math.max(0, card.reps) : 0,
            lastReviewedAt:
              typeof card.lastReviewedAt === 'number' ? card.lastReviewedAt : Date.now()
          };
        }
      }
    }
  }

  const fallbackStreak = createInitialStreak();
  const rawStreak = (obj.streak && typeof obj.streak === 'object'
    ? obj.streak
    : {}) as Record<string, unknown>;

  const cleanStreak: StudyStreakState = {
    currentStreak:
      typeof rawStreak.currentStreak === 'number' ? Math.max(0, rawStreak.currentStreak) : 0,
    longestStreak:
      typeof rawStreak.longestStreak === 'number' ? Math.max(0, rawStreak.longestStreak) : 0,
    lastStudyDate: typeof rawStreak.lastStudyDate === 'string' ? rawStreak.lastStudyDate : null,
    totalReviewsToday:
      typeof rawStreak.totalReviewsToday === 'number'
        ? Math.max(0, rawStreak.totalReviewsToday)
        : 0,
    todayDate:
      typeof rawStreak.todayDate === 'string' ? rawStreak.todayDate : fallbackStreak.todayDate
  };

  const speechSpeed: SpeechSpeed | undefined =
    obj.speechSpeed === 0.75 ? 0.75 : obj.speechSpeed === 1.0 ? 1.0 : undefined;

  return {
    ok: true,
    data: {
      version: 1,
      exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : new Date().toISOString(),
      statusMap: cleanStatusMap,
      srsMap: cleanSrsMap,
      streak: cleanStreak,
      speechSpeed
    }
  };
}

/**
 * Normalize Katakana to Hiragana for unified Japanese phonetic search
 */
export function normalizeKana(str: string): string {
  return str
    .replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60))
    .replace(/[-・\s~〜()（）]/g, '')
    .toLowerCase();
}

/**
 * Trilingual live search + category + study status filtering
 */
export function filterKanjiList(
  items: KanjiItem[],
  searchQuery: string,
  category: string = 'ALL',
  statusFilter: 'ALL' | 'learned' | 'review' = 'ALL',
  statusMap: Record<number, StudyStatus> = {}
): KanjiItem[] {
  const trimmed = searchQuery.trim();
  const qLower = trimmed.toLowerCase();
  const qKana = normalizeKana(trimmed);
  const numMatch = qLower.match(/^(?:no\.?\s*|#\s*)?(\d+)$/);
  const exactId = numMatch ? Number(numMatch[1]) : null;

  return items.filter(item => {
    if (category !== 'ALL' && item.category !== category) {
      return false;
    }

    if (statusFilter !== 'ALL') {
      const currentStatus = statusMap[item.id] || 'unseen';
      if (currentStatus !== statusFilter) return false;
    }

    if (!trimmed) return true;

    if (exactId !== null && item.id === exactId) {
      return true;
    }

    if (item.kanji.includes(trimmed)) return true;

    if (item.english.toLowerCase().includes(qLower)) return true;
    if (item.romaji.toLowerCase().includes(qLower)) return true;
    if (item.category.toLowerCase().includes(qLower)) return true;
    if (item.categoryMm.includes(trimmed)) return true;

    if (qKana.length > 0) {
      if (normalizeKana(item.onyomi).includes(qKana)) return true;
      if (normalizeKana(item.kunyomi).includes(qKana)) return true;
    }

    for (const v of item.vocab) {
      if (
        v.word.toLowerCase().includes(qLower) ||
        v.cleanWord.toLowerCase().includes(qLower) ||
        v.reading.toLowerCase().includes(qLower) ||
        v.romaji.toLowerCase().includes(qLower) ||
        v.meaning.toLowerCase().includes(qLower) ||
        (qKana.length > 0 && normalizeKana(v.cleanReading).includes(qKana))
      ) {
        return true;
      }
    }

    for (const s of item.sentences) {
      if (
        s.jp.includes(trimmed) ||
        s.furigana.includes(trimmed) ||
        s.mm.includes(trimmed) ||
        (qKana.length > 0 && normalizeKana(s.furigana).includes(qKana))
      ) {
        return true;
      }
    }

    return false;
  });
}

function createPrng(seed?: number): () => number {
  if (seed === undefined) return () => Math.random();
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/**
 * Deterministic-capable Fisher-Yates shuffle
 */
export function shuffleArray<T>(array: T[], seed?: number): T[] {
  const result = [...array];
  const nextRand = createPrng(seed);
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Picks 3 plausible distractors from all 1,310 vocabulary items matching word length and reading/ending style
 */
function pickPlausibleDistractors(
  allVocabPool: { kanjiId: number; vocab: KanjiVocab }[],
  targetKanjiId: number,
  targetVocab: KanjiVocab,
  field: 'cleanReading' | 'cleanWord',
  seed?: number
): string[] {
  const targetVal = targetVocab[field];
  const targetWordLen = targetVocab.cleanWord.length;
  const targetReadLen = targetVocab.cleanReading.length;
  const targetLastChar = targetVocab.cleanWord.slice(-1);
  const targetEndsKana = /[\u3040-\u309f]$/.test(targetVocab.cleanWord);

  const shuffled = shuffleArray(allVocabPool, seed);

  // Score candidates for plausibility (same length, similar reading length, matching okurigana/ending)
  const tier1: string[] = [];
  const tier2: string[] = [];
  const tier3: string[] = [];
  const seen = new Set<string>([targetVal]);

  for (const entry of shuffled) {
    if (entry.kanjiId === targetKanjiId) continue;
    const val = entry.vocab[field];
    if (!val || seen.has(val)) continue;
    seen.add(val);

    const candWordLen = entry.vocab.cleanWord.length;
    const candReadLen = entry.vocab.cleanReading.length;
    const candLastChar = entry.vocab.cleanWord.slice(-1);
    const candEndsKana = /[\u3040-\u309f]$/.test(entry.vocab.cleanWord);

    const sameLength = candWordLen === targetWordLen;
    const closeReadLen = Math.abs(candReadLen - targetReadLen) <= 1;
    const similarStyle =
      (targetEndsKana && candEndsKana && candLastChar === targetLastChar) ||
      (!targetEndsKana && !candEndsKana);

    if (sameLength && closeReadLen && similarStyle) {
      tier1.push(val);
      if (tier1.length >= 6) break;
    } else if (sameLength || closeReadLen) {
      if (tier2.length < 12) tier2.push(val);
    } else {
      if (tier3.length < 12) tier3.push(val);
    }
  }

  return [...tier1, ...tier2, ...tier3].slice(0, 3);
}

/**
 * Filter Kanji pool by category and study status pool ('ALL' | 'review' | 'unlearned')
 */
export function filterExamPool(
  allItems: KanjiItem[],
  categoryFilter: string = 'ALL',
  poolFilter: ExamPoolFilter = 'ALL',
  statusMap: Record<number, StudyStatus> = {}
): KanjiItem[] {
  return allItems.filter(item => {
    if (categoryFilter !== 'ALL' && item.category !== categoryFilter) {
      return false;
    }
    const status = statusMap[item.id] || 'unseen';
    if (poolFilter === 'review') return status === 'review';
    if (poolFilter === 'unlearned') return status !== 'learned';
    return true;
  });
}

/**
 * Generate JLPT N3 style multiple choice questions across all 1,310 vocabulary entries
 * Type 1: Kanji to Reading (漢字読み)
 * Type 2: Hiragana to Kanji (表記問題)
 * Type 3: Contextual Word Usage (文脈規定) — hides audio before answering, plays complete sentence after
 */
export function generateExamQuestions(
  allItems: KanjiItem[],
  count: number = 10,
  questionTypeFilter: 'ALL' | ExamQuestionType = 'ALL',
  categoryFilter: string = 'ALL',
  seed?: number,
  poolFilter: ExamPoolFilter = 'ALL',
  statusMap: Record<number, StudyStatus> = {}
): ExamQuestion[] {
  const pool = filterExamPool(allItems, categoryFilter, poolFilter, statusMap);
  if (pool.length === 0) return [];

  const nextRand = createPrng(seed !== undefined ? seed + 7 : undefined);
  const shuffledPool = shuffleArray(pool, seed);
  const selectedItems = shuffledPool.slice(0, Math.min(count, shuffledPool.length));

  // Build global vocab pool (all 1,310 words) for plausible distractor sampling
  const allVocabPool: { kanjiId: number; vocab: KanjiVocab }[] = [];
  for (const k of allItems) {
    for (const v of k.vocab) {
      if (v.cleanWord && v.cleanReading) {
        allVocabPool.push({ kanjiId: k.id, vocab: v });
      }
    }
  }

  const types: ExamQuestionType[] = ['reading', 'kanji', 'context'];

  return selectedItems.map((item, idx) => {
    const qType: ExamQuestionType =
      questionTypeFilter === 'ALL' ? types[idx % types.length] : questionTypeFilter;

    // Sample across ALL vocab items in this Kanji entry (full 1,310-word coverage)
    const vocabCandidates = item.vocab.filter(v => v.cleanWord && v.cleanReading);
    let targetVocab =
      vocabCandidates[Math.floor(nextRand() * vocabCandidates.length)] || item.vocab[0];

    if (qType === 'reading') {
      const correctOption = targetVocab.cleanReading;
      const distractors = pickPlausibleDistractors(
        allVocabPool,
        item.id,
        targetVocab,
        'cleanReading',
        seed !== undefined ? seed + idx * 31 + 11 : undefined
      );
      const options = shuffleArray(
        [correctOption, ...distractors],
        seed !== undefined ? seed + idx * 37 : undefined
      );
      const correctIndex = options.indexOf(correctOption);

      return {
        id: `q-${item.id}-reading-${idx}`,
        kanjiId: item.id,
        targetKanji: item.kanji,
        type: 'reading',
        typeLabelJp: '漢字読み問題 (Kanji to Reading)',
        typeLabelMm: 'ခန်းဂျီးအသံထွက် ရွေးချယ်ခြင်း',
        promptJp: '次の言葉の読み方として最もよいものを一つ選びなさい。',
        promptSub: `「${targetVocab.cleanWord}」 (${targetVocab.meaning})`,
        highlightWord: targetVocab.cleanWord,
        audioPromptText: targetVocab.cleanWord,
        fullSentenceJp: item.sentences[0].jp,
        options,
        correctIndex,
        explanationJp: `「${targetVocab.cleanWord}」の正しい読み方は「${targetVocab.cleanReading}」です。（漢字：${item.kanji} / 音：${item.onyomi}・訓：${item.kunyomi}）`,
        explanationMm: `「${targetVocab.cleanWord}」 ၏ အသံထွက်မှန်မှာ 「${targetVocab.cleanReading}」 ဖြစ်ပြီး အဓိပ္ပာယ်မှာ "${targetVocab.meaning}" ဖြစ်ပါသည်။`
      };
    }

    if (qType === 'kanji') {
      const correctOption = targetVocab.cleanWord;
      const distractors = pickPlausibleDistractors(
        allVocabPool,
        item.id,
        targetVocab,
        'cleanWord',
        seed !== undefined ? seed + idx * 43 + 13 : undefined
      );
      const options = shuffleArray(
        [correctOption, ...distractors],
        seed !== undefined ? seed + idx * 47 : undefined
      );
      const correctIndex = options.indexOf(correctOption);

      return {
        id: `q-${item.id}-kanji-${idx}`,
        kanjiId: item.id,
        targetKanji: item.kanji,
        type: 'kanji',
        typeLabelJp: '表記問題 (Hiragana to Kanji)',
        typeLabelMm: 'ဟီရာဂနမှ ခန်းဂျီး အမှန်ရွေးချယ်ခြင်း',
        promptJp: `「${targetVocab.cleanReading}」の漢字表記として最もよいものを一つ選びなさい。`,
        promptSub: `အဓိပ္ပာယ် — ${targetVocab.meaning}`,
        highlightWord: targetVocab.cleanReading,
        audioPromptText: targetVocab.cleanWord,
        fullSentenceJp: item.sentences[0].jp,
        options,
        correctIndex,
        explanationJp: `「${targetVocab.cleanReading}」は漢字で「${targetVocab.cleanWord}」と書きます。（${item.kanji}：${item.strokes}画）`,
        explanationMm: `「${targetVocab.cleanReading}」 (${targetVocab.meaning}) ကို ခန်းဂျီးဖြင့် 「${targetVocab.cleanWord}」 ဟု ရေးသားပါသည်။`
      };
    }

    // Type 3: Contextual Word Usage (文脈規定・意味)
    // Prefer a (vocab, sentence) pair where sentence.jp actually contains vocab.cleanWord
    const matchingPairs: { vocab: KanjiVocab; sentence: (typeof item.sentences)[number] }[] = [];
    for (const v of vocabCandidates) {
      for (const s of item.sentences) {
        if (s.jp.includes(v.cleanWord)) {
          matchingPairs.push({ vocab: v, sentence: s });
        }
      }
    }

    let chosenSentence = item.sentences[0];
    if (matchingPairs.length > 0) {
      const picked = matchingPairs[Math.floor(nextRand() * matchingPairs.length)];
      targetVocab = picked.vocab;
      chosenSentence = picked.sentence;
    }

    const correctOption = targetVocab.cleanWord;
    const distractors = pickPlausibleDistractors(
      allVocabPool,
      item.id,
      targetVocab,
      'cleanWord',
      seed !== undefined ? seed + idx * 59 + 19 : undefined
    );
    const options = shuffleArray(
      [correctOption, ...distractors],
      seed !== undefined ? seed + idx * 61 : undefined
    );
    const correctIndex = options.indexOf(correctOption);

    const blankedJp = chosenSentence.jp.includes(targetVocab.cleanWord)
      ? chosenSentence.jp.replace(targetVocab.cleanWord, '【 ＿＿＿ 】')
      : `「 ${targetVocab.meaning} 」を表す言葉として【 ＿＿＿ 】に入る最もよいものを選びなさい。`;

    return {
      id: `q-${item.id}-context-${idx}`,
      kanjiId: item.id,
      targetKanji: item.kanji,
      type: 'context',
      typeLabelJp: '文脈規定 (Contextual Usage)',
      typeLabelMm: 'ဝါကျအဓိပ္ပာယ်နှင့် ကိုက်ညီသော စကားလုံးရွေးချယ်ခြင်း',
      promptJp: blankedJp,
      promptSub: `${chosenSentence.mm} （ヒント：${targetVocab.meaning}）`,
      highlightWord: targetVocab.cleanWord,
      // Explicitly null before answering so audio never spoils the blank or speaks '【 ＿＿＿ 】'
      audioPromptText: null,
      fullSentenceJp: chosenSentence.jp,
      options,
      correctIndex,
      explanationJp: `正解は「${targetVocab.cleanWord}」（${targetVocab.cleanReading}）です。文全体：${chosenSentence.jp}`,
      explanationMm: `အဖြေမှန်မှာ 「${targetVocab.cleanWord}」 (${targetVocab.cleanReading} — ${targetVocab.meaning}) ဖြစ်ပါသည်။`
    };
  });
}

/**
 * Score & review summary calculator for Mock Exam
 */
export function calculateExamSummary(
  questions: ExamQuestion[],
  answers: Record<string, number>
): ExamSummary {
  const total = questions.length;
  let correct = 0;
  const wrongQuestions: { question: ExamQuestion; selectedIndex: number }[] = [];

  for (const q of questions) {
    const selected = answers[q.id];
    if (selected === q.correctIndex) {
      correct++;
    } else {
      wrongQuestions.push({
        question: q,
        selectedIndex: selected ?? -1
      });
    }
  }

  const incorrect = total - correct;
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
  const passed = percentage >= 70;
  let grade = 'C (要復習 / ပြန်လည်လေ့ကျင့်ရန်လို)';
  if (percentage >= 90) grade = 'S (優秀・合格圏 / အထူးထူးချွန် အောင်မြင်)';
  else if (percentage >= 80) grade = 'A (合格圏内 / ကောင်းမွန်စွာ အောင်မြင်)';
  else if (percentage >= 70) grade = 'B (合格ライン / အောင်မှတ်ရရှိ)';

  return {
    total,
    correct,
    incorrect,
    percentage,
    passed,
    grade,
    wrongQuestions
  };
}
