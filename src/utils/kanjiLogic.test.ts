import test from 'node:test';
import assert from 'node:assert/strict';
import { kanjiData } from '../data/kanjiData';
import {
  filterKanjiList,
  filterExamPool,
  generateExamQuestions,
  calculateExamSummary,
  normalizeKana,
  calculateNextSrsState,
  isCardDueToday,
  createInitialStreak,
  updateStudyStreak,
  validateProgressBackup,
  StudyStatus
} from './kanjiLogic';
import { kanjiToHexCodepoint, parseKanjiVgSvg } from './kanjiVg';

test('dataset contains all 405 Kanji, 1,310 vocab, and 810 unique natural N3 sentences with zero templates', () => {
  assert.equal(kanjiData.length, 405);
  assert.equal(kanjiData[0].id, 1);
  assert.equal(kanjiData[0].kanji, '飛');
  assert.equal(kanjiData[404].id, 405);
  assert.equal(kanjiData[404].kanji, '奥');

  let totalVocab = 0;
  const seenSentences = new Set<string>();
  const oldTemplates = [
    '日本の生活では「',
    '明日の会議までに、',
    '仕事の前にしっかり',
    '先輩に相談してから',
    'この方法はとても'
  ];

  for (const item of kanjiData) {
    totalVocab += item.vocab.length;
    assert.ok(item.vocab.length >= 1, `Kanji #${item.id} has vocabulary`);
    assert.equal(item.sentences.length, 2, `Kanji #${item.id} has 2 example sentences`);
    assert.ok(
      item.sentences[0].jp.includes(item.vocab[0].cleanWord),
      `Kanji #${item.id} sentence 1 includes vocab[0].cleanWord (${item.vocab[0].cleanWord})`
    );
    for (const s of item.sentences) {
      assert.ok(s.jp.length > 0 && s.furigana.length > 0 && s.mm.length > 0);
      assert.ok(!seenSentences.has(s.jp), `Sentence is unique: ${s.jp}`);
      seenSentences.add(s.jp);
      for (const tpl of oldTemplates) {
        assert.ok(!s.jp.includes(tpl), `No old template phrase in Kanji #${item.id}: ${s.jp}`);
      }
    }
  }

  assert.equal(totalVocab, 1310);
  assert.equal(seenSentences.size, 810);
});

test('trilingual search matches Japanese (Kanji/Hiragana/Katakana/Romaji), English, and Myanmar', () => {
  const byKanji = filterKanjiList(kanjiData, '飛行場');
  assert.ok(byKanji.some(k => k.id === 1));

  assert.equal(normalizeKana('ヒコウキ'), 'ひこうき');
  const byKatakana = filterKanjiList(kanjiData, 'ヒコウキ');
  assert.ok(byKatakana.some(k => k.id === 1));

  const byRomaji = filterKanjiList(kanjiData, 'hikoujou');
  assert.ok(byRomaji.some(k => k.id === 1));

  const byEnglish = filterKanjiList(kanjiData, 'airport');
  assert.ok(byEnglish.some(k => k.id === 3));

  const byMyanmar = filterKanjiList(kanjiData, 'လေယာဉ်ပျံ');
  assert.ok(byMyanmar.some(k => k.id === 1));

  const byNumber = filterKanjiList(kanjiData, '405');
  assert.equal(byNumber.length, 1);
  assert.equal(byNumber[0].kanji, '奥');
});

test('KanjiVG codepoint conversion and SVG stroke/number parsing work accurately', () => {
  assert.equal(kanjiToHexCodepoint('飛'), '098db');
  assert.equal(kanjiToHexCodepoint('奥'), '05965');

  const sampleSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 109 109">
      <g id="kvg:StrokePaths_04e09">
        <path id="kvg:04e09-s1" kvg:type="㇐" d="M27.5,23.65c3.07,0.73,6.28,0.45,9.38,0.22c10.42-0.78,24.67-2.29,36.25-2.83"/>
        <path id="kvg:04e09-s2" kvg:type="㇐" d="M28.75,55.14c3.13,0.76,6.46,0.43,9.62,0.2c10.03-0.72,22.97-2.63,33.75-3.12"/>
        <path id="kvg:04e09-s3" kvg:type="㇐" d="M13,87.83c3.94,1.01,7.72,0.96,11.75,0.72c18.41-1.07,41.27-3.39,60.12-4.07"/>
      </g>
      <g id="kvg:StrokeNumbers_04e09">
        <text transform="matrix(1 0 0 1 20.5 24.5)">1</text>
        <text transform="matrix(1 0 0 1 21.5 56.5)">2</text>
        <text transform="matrix(1 0 0 1 5.5 89.5)">3</text>
      </g>
    </svg>
  `;

  const parsed = parseKanjiVgSvg(sampleSvg, '三');
  assert.ok(parsed);
  assert.equal(parsed.strokes.length, 3);
  assert.equal(parsed.strokes[0].index, 1);
  assert.equal(parsed.strokes[0].kvgType, '㇐');
  assert.equal(parsed.strokes[0].numberPos?.x, 20.5);
  assert.equal(parsed.strokes[2].numberPos?.y, 89.5);
});

test('Mock Exam Type 3 hides prompt audio, samples full vocabulary, and supports review/unlearned pools', () => {
  const contextQuestions = generateExamQuestions(kanjiData, 10, 'context', 'ALL', 77);
  assert.equal(contextQuestions.length, 10);
  for (const q of contextQuestions) {
    assert.equal(q.type, 'context');
    assert.equal(q.audioPromptText, null, 'Type 3 must never pass blank placeholder to TTS');
    assert.ok(q.fullSentenceJp.length > 0 && !q.fullSentenceJp.includes('＿＿＿'));
    assert.equal(q.options.length, 4);
  }

  // Full vocabulary sampling check: across 60 reading questions, non-first vocab items should appear
  const readingQuestions = generateExamQuestions(kanjiData, 60, 'reading', 'ALL', 2026);
  const firstWords = new Set(kanjiData.map(k => k.vocab[0].cleanWord));
  const nonFirstVocabCount = readingQuestions.filter(q => !firstWords.has(q.highlightWord)).length;
  assert.ok(nonFirstVocabCount > 0, 'Mock exam should sample across all vocab items, not only vocab[0]');

  // Exam source pool filtering
  const statusMap: Record<number, StudyStatus> = {
    1: 'review',
    2: 'review',
    3: 'learned',
    4: 'learned',
    5: 'review'
  };
  const reviewPool = filterExamPool(kanjiData, 'ALL', 'review', statusMap);
  assert.equal(reviewPool.length, 3);
  const unlearnedPool = filterExamPool(kanjiData, 'ALL', 'unlearned', statusMap);
  assert.equal(unlearnedPool.length, 403);

  // Score calculation check
  const answers: Record<string, number> = {};
  contextQuestions.forEach((q, idx) => {
    answers[q.id] = idx < 8 ? q.correctIndex : (q.correctIndex + 1) % 4;
  });
  const summary = calculateExamSummary(contextQuestions, answers);
  assert.equal(summary.correct, 8);
  assert.equal(summary.percentage, 80);
  assert.equal(summary.passed, true);
});

test('SRS scheduler, daily study streak, and JSON backup validator work reliably', () => {
  const now = Date.UTC(2026, 4, 15, 10, 0, 0);

  const againCard = calculateNextSrsState(undefined, 'again', now);
  assert.equal(againCard.intervalDays, 0);
  assert.equal(isCardDueToday(againCard, 'review', now + 15 * 60 * 1000), true);

  const good1 = calculateNextSrsState(undefined, 'good', now);
  assert.equal(good1.intervalDays, 1);
  const good2 = calculateNextSrsState(good1, 'good', now + 86400000);
  assert.equal(good2.intervalDays, 3);
  const hardCard = calculateNextSrsState(good2, 'hard', now + 4 * 86400000);
  assert.ok(hardCard.intervalDays >= 3 && hardCard.ease < good2.ease);

  // Daily study streak
  const day1 = new Date(2026, 4, 15, 9, 0, 0);
  const day2 = new Date(2026, 4, 16, 9, 0, 0);
  const day4 = new Date(2026, 4, 18, 9, 0, 0);
  const s0 = createInitialStreak(day1);
  const s1 = updateStudyStreak(s0, day1);
  assert.equal(s1.currentStreak, 1);
  assert.equal(s1.totalReviewsToday, 1);
  const s2 = updateStudyStreak(s1, day2);
  assert.equal(s2.currentStreak, 2);
  assert.equal(s2.longestStreak, 2);
  const s3 = updateStudyStreak(s2, day4);
  assert.equal(s3.currentStreak, 1);
  assert.equal(s3.longestStreak, 2);

  // JSON Backup validation
  const valid = validateProgressBackup({
    version: 1,
    exportedAt: new Date(now).toISOString(),
    statusMap: { 1: 'learned', 2: 'review', 999: 'learned' },
    srsMap: { 1: good1 },
    streak: s2,
    speechSpeed: 0.75
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.statusMap[1], 'learned');
    assert.equal(valid.data.statusMap[999], undefined);
    assert.equal(valid.data.speechSpeed, 0.75);
  }

  const invalid = validateProgressBackup({ version: 2 });
  assert.equal(invalid.ok, false);
});
