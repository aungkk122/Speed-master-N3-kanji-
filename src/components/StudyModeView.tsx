import React from 'react';
import { ChevronLeft, ChevronRight, Volume2, BookOpen } from 'lucide-react';
import { KanjiItem } from '../data/kanjiData';
import { speakJapanese } from '../utils/speech';
import { KanjiStrokeAnimator } from './KanjiStrokeAnimator';

interface StudyModeViewProps {
  kanjiList: KanjiItem[];
  selectedKanji: KanjiItem;
  onSelectKanji: (item: KanjiItem) => void;
  onBackToTextbook: () => void;
}

export const StudyModeView: React.FC<StudyModeViewProps> = ({
  kanjiList,
  selectedKanji,
  onSelectKanji,
  onBackToTextbook
}) => {
  const currentIdx = kanjiList.findIndex(k => k.id === selectedKanji.id);

  const handlePrevKanji = () => {
    const prevIdx = currentIdx > 0 ? currentIdx - 1 : kanjiList.length - 1;
    onSelectKanji(kanjiList[prevIdx]);
  };

  const handleNextKanji = () => {
    const nextIdx = currentIdx < kanjiList.length - 1 ? currentIdx + 1 : 0;
    onSelectKanji(kanjiList[nextIdx]);
  };

  return (
    <section className="max-w-[1380px] mx-auto px-3 sm:px-6 py-6 space-y-8">
      {/* Mode Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e2e8f0] dark:border-slate-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-mm">
            #လေ့လာရန် · 漢字の筆順と音訓ガイド (Study Mode)
          </h1>
          <p className="text-xs sm:text-sm app-muted font-mm mt-1">
            KanjiVG တရားဝင်စုတ်ချက်ဒေတာဖြင့် ခန်းဂျီး (၄၀၅) လုံး၏ ရေးဆွဲပုံအဆင့်ဆင့်နှင့် 音読み / 訓読み သီအိုရီလမ်းညွှန်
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

      {/* Two-Zone Sandbox Layout: Zone 1 (KanjiVG Stroke Order Animator) + Zone 2 (Onyomi/Kunyomi Guide) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Kanji Selector + Official KanjiStrokeAnimator (7 cols) */}
        <div className="lg:col-span-7 app-card rounded-xl border p-5 sm:p-6 space-y-5">
          {/* Kanji Selector Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#e2e8f0] dark:border-slate-700">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <button
                type="button"
                onClick={handlePrevKanji}
                aria-label="Previous Kanji in Study Mode"
                className="min-w-[40px] min-h-[40px] rounded-lg border app-subcard flex items-center justify-center hover:opacity-85 shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <label htmlFor="study-kanji-select" className="sr-only">
                Select Kanji to inspect stroke order
              </label>
              <select
                id="study-kanji-select"
                value={selectedKanji.id}
                onChange={e => {
                  const found = kanjiList.find(k => k.id === Number(e.target.value));
                  if (found) onSelectKanji(found);
                }}
                className="flex-1 min-w-0 min-h-[40px] px-3 py-1.5 rounded-lg app-subcard border text-sm font-semibold"
              >
                {kanjiList.map(k => (
                  <option key={k.id} value={k.id}>
                    No. {k.id} — {k.kanji} ({k.strokes}画 · {k.english.split(',')[0]})
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleNextKanji}
                aria-label="Next Kanji in Study Mode"
                className="min-w-[40px] min-h-[40px] rounded-lg border app-subcard flex items-center justify-center hover:opacity-85 shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => speakJapanese(selectedKanji.vocab[0]?.cleanWord || selectedKanji.kanji)}
              aria-label={`Pronounce ${selectedKanji.kanji}`}
              className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-sky-500/10 text-sky-700 dark:bg-sky-400/15 dark:text-[#38bdf8] text-xs font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>発音 (Audio)</span>
            </button>
          </div>

          {/* Dedicated Official KanjiVG Stroke Order Animator & Guided Drawing Pad */}
          <KanjiStrokeAnimator kanjiItem={selectedKanji} />
        </div>

        {/* Right Zone: Onyomi (音読み) & Kunyomi (訓読み) Theory Guide (5 cols) */}
        <div className="lg:col-span-5 app-card rounded-xl border p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="text-lg font-bold">
              音読み (Onyomi) & 訓読み (Kunyomi) Theory Guide
            </h2>
            <p className="text-xs app-muted font-mm mt-1">
              JLPT N3 စာမေးပွဲဖြေဆိုမည့်သူများအတွက် ခန်းဂျီးအသံထွက် (၂) မျိုး ခွဲခြားနည်း သီအိုရီ
            </p>
          </div>

          {/* 1. Onyomi Section */}
          <div className="p-4 rounded-xl app-subcard border space-y-2">
            <h3 className="text-sm font-bold">
              01. 音読み (Onyomi — တရုတ်အသံထွက်အခြေခံ)
            </h3>
            <p className="text-xs app-muted font-mm">
              ရှေးခေတ်တရုတ်ဘာသာစကားမှ ဆင်းသက်လာသော အသံထွက်ဖြစ်ပြီး အဘိဓာန်များတွင် <strong>Katakana (カタカナ)</strong> ဖြင့် ရေးသားဖော်ပြပါသည်။ ခန်းဂျီး ၂ လုံးနှင့်အထက် ပေါင်းစပ်ထားသော စကားလုံးတွဲများ (熟語 - Jukugo) တွင် အဓိကအသုံးပြုပါသည်။
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              {[
                { word: '飛行場', reading: 'ひこうじょう (ヒ・コウ・ジョウ)' },
                { word: '空港', reading: 'くうこう (クウ・コウ)' },
                { word: '満席', reading: 'まんせき (マン・セキ)' }
              ].map(ex => (
                <button
                  key={ex.word}
                  type="button"
                  onClick={() => speakJapanese(ex.word)}
                  className="px-2.5 py-1.5 rounded-lg app-card border text-xs font-jp flex items-center gap-1.5 hover:border-sky-500 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5 text-sky-600 dark:text-[#38bdf8]" />
                  <span className="font-bold">{ex.word}</span>
                  <span className="app-muted">{ex.reading}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Kunyomi Section */}
          <div className="p-4 rounded-xl app-subcard border space-y-2">
            <h3 className="text-sm font-bold">
              02. 訓読み (Kunyomi — ဂျပန်မူရင်းအသံထွက်)
            </h3>
            <p className="text-xs app-muted font-mm">
              ဂျပန်လူမျိုးတို့၏ မူရင်းစကားသံနှင့် အဓိပ္ပာယ်ကို ခန်းဂျီးဖြင့် တွဲဖက်ထားခြင်းဖြစ်ပြီး <strong>Hiragana (ひらがな)</strong> ဖြင့် ဖော်ပြပါသည်။ ခန်းဂျီးတစ်လုံးတည်းရပ်တည်သော နာမ်များ သို့မဟုတ် နောက်တွင် Hiragana (送り仮名 - Okurigana) ပါသော ကြိယာနှင့် နာမဝိသေသနများတွင် သုံးပါသည်။
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              {[
                { word: '飛ぶ', reading: 'と-ぶ (ပျံသန်းသည်)' },
                { word: '預ける', reading: 'あず-ける (အပ်နှံသည်)' },
                { word: '眠い', reading: 'ねむ-い (အိပ်ငိုက်သော)' }
              ].map(ex => (
                <button
                  key={ex.word}
                  type="button"
                  onClick={() => speakJapanese(ex.word)}
                  className="px-2.5 py-1.5 rounded-lg app-card border text-xs font-jp flex items-center gap-1.5 hover:border-sky-500 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5 text-sky-600 dark:text-[#38bdf8]" />
                  <span className="font-bold">{ex.word}</span>
                  <span className="app-muted font-mm">{ex.reading}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Exceptions & N3 Rules of Thumb */}
          <div className="p-4 rounded-xl app-subcard border space-y-2.5">
            <h3 className="text-sm font-bold">
              03. JLPT N3 重要ルールと例外 (Key Rules & Exceptions)
            </h3>
            <ul className="space-y-2 text-xs app-muted font-mm">
              <li>
                <strong>• 連濁 (Rendaku — အသံပြောင်းလဲခြင်း):</strong> စကားလုံးနှစ်လုံးပေါင်းသည့်အခါ ဒုတိယစကားလုံး၏ အစဗျည်းသည် အသံလေး (濁音 ゛) သို့ ပြောင်းတတ်ပါသည်။ ဥပမာ — 紙 + 袋 (ふくろ → <strong>かみぶくろ</strong>)၊ ごみ + 箱 (はこ → <strong>ごみばこ</strong>)။
              </li>
              <li>
                <strong>• 促音便 (Small っ ပြောင်းလဲခြင်း):</strong> 音読み တွင် つ・く・ち ဖြင့်ဆုံးသော ခန်းဂျီးနောက်တွင် か・さ・た・は လိုင်းလာပါက 「っ」 သို့ ပြောင်းပါသည်။ ဥပမာ — 出発 (しゅつ+はつ → <strong>しゅっぱつ</strong>)၊ 楽器 (がく+き → <strong>がっき</strong>)။
              </li>
              <li>
                <strong>• 熟字訓 (Jukujikun — အထူးအသံထွက်များ):</strong> ခန်းဂျီးတစ်လုံးချင်းမဟုတ်ဘဲ စကားလုံးတစ်ခုလုံးအနေဖြင့် ဖတ်ရသော ခြွင်းချက်များ — <strong>果物 (くだもの)</strong>၊ <strong>紅葉 (もみじ)</strong>၊ <strong>お土産 (おみやげ)</strong>၊ <strong>昨日 (きのう)</strong>။
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
