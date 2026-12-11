import React, { useRef, useState } from 'react';
import {
  X,
  BookOpen,
  Compass,
  Layers,
  CheckCircle2,
  Download,
  Upload,
  RotateCcw,
  Volume2,
  Flame,
  Smartphone,
  FileJson
} from 'lucide-react';
import { ActiveAppMode } from './TopHeader';
import type { SpeechSpeed } from '../utils/speech';
import type { StudyStreakState } from '../utils/kanjiLogic';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface MiniMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeMode: ActiveAppMode;
  onSelectMode: (mode: ActiveAppMode) => void;
  onResetToTextbook: () => void;
  learnedCount: number;
  reviewCount: number;
  srsCount: number;
  totalCount: number;
  streak: StudyStreakState;
  speechSpeed: SpeechSpeed;
  onChangeSpeechSpeed: (speed: SpeechSpeed) => void;
  onResetProgress: () => void;
  onExportProgressJson: () => void;
  onImportProgressJson: (jsonText: string) => { ok: boolean; message: string };
  onExportStandaloneHtml: () => void;
}

export const MiniMenuDrawer: React.FC<MiniMenuDrawerProps> = ({
  isOpen,
  onClose,
  activeMode,
  onSelectMode,
  onResetToTextbook,
  learnedCount,
  reviewCount,
  srsCount,
  totalCount,
  streak,
  speechSpeed,
  onChangeSpeechSpeed,
  onResetProgress,
  onExportProgressJson,
  onImportProgressJson,
  onExportStandaloneHtml
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [backupFeedback, setBackupFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [showIOSInstallHelp, setShowIOSInstallHelp] = useState<boolean>(false);
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  if (!isOpen) return null;

  const handleModeClick = (mode: ActiveAppMode) => {
    if (mode === 'textbook') {
      onResetToTextbook();
    } else {
      onSelectMode(mode);
    }
    onClose();
  };

  const handleImportFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const result = onImportProgressJson(text);
      setBackupFeedback({
        type: result.ok ? 'success' : 'error',
        text: result.message
      });
    };
    reader.onerror = () => {
      setBackupFeedback({
        type: 'error',
        text: 'Could not read the selected JSON file.'
      });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-[1100] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
      />

      {/* Slide-over panel */}
      <aside className="relative z-10 w-full max-w-sm app-card h-full shadow-2xl border-l flex flex-col justify-between overflow-y-auto">
        <div className="p-5 sm:p-6">
          {/* Drawer Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#e2e8f0] dark:border-slate-700">
            <div>
              <h2 className="text-lg font-bold tracking-tight">JLPT N3 漢字マスター</h2>
              <p className="text-xs app-muted font-mm">
                Speed Master N3 ခန်းဂျီး (၄၀၅) လုံး လေ့လာရေး
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg app-muted hover:opacity-80 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="mt-5 space-y-2.5" aria-label="Feature Modes">
            <button
              type="button"
              onClick={() => handleModeClick('textbook')}
              className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-start gap-3.5 cursor-pointer ${
                activeMode === 'textbook'
                  ? 'bg-sky-500/10 border-sky-500 dark:border-[#38bdf8]'
                  : 'app-subcard hover:opacity-90'
              }`}
            >
              <BookOpen className="w-5 h-5 text-sky-600 dark:text-[#38bdf8] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-sm">Major Menu · 教科書一覧 (Textbook View)</div>
                <p className="text-xs app-muted font-mm mt-0.5">
                  အခန်းအလိုက် ခန်းဂျီး ၄၀၅ လုံး၊ ဝေါဟာရ၊ ဝါကျနှင့် Active Recall လေ့ကျင့်ခန်း
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleModeClick('study')}
              className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-start gap-3.5 cursor-pointer ${
                activeMode === 'study'
                  ? 'bg-sky-500/10 border-sky-500 dark:border-[#38bdf8]'
                  : 'app-subcard hover:opacity-90'
              }`}
            >
              <Compass className="w-5 h-5 text-sky-600 dark:text-[#38bdf8] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-sm font-mm">#လေ့လာရန် (Study Mode)</div>
                <p className="text-xs app-muted font-mm mt-0.5">
                  KanjiVG တရားဝင်စုတ်ချက်အစီအစဉ် Animation နှင့် 音読み / 訓読み သီအိုရီလမ်းညွှန်
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleModeClick('practice')}
              className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-start gap-3.5 cursor-pointer ${
                activeMode === 'practice'
                  ? 'bg-sky-500/10 border-sky-500 dark:border-[#38bdf8]'
                  : 'app-subcard hover:opacity-90'
              }`}
            >
              <Layers className="w-5 h-5 text-sky-600 dark:text-[#38bdf8] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-sm font-mm">#လေ့ကျင့်ရန် (SRS Flashcards)</div>
                <p className="text-xs app-muted font-mm mt-0.5">
                  3D Flip Flashcards နှင့် Spaced Repetition (Again / Hard / Good) လေ့ကျင့်ခန်း
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleModeClick('exam')}
              className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-start gap-3.5 cursor-pointer ${
                activeMode === 'exam'
                  ? 'bg-sky-500/10 border-sky-500 dark:border-[#38bdf8]'
                  : 'app-subcard hover:opacity-90'
              }`}
            >
              <CheckCircle2 className="w-5 h-5 text-sky-600 dark:text-[#38bdf8] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-sm font-mm">#စမ်းသပ်ဖြေဆိုရန် (JLPT N3 Exam)</div>
                <p className="text-xs app-muted font-mm mt-0.5">
                  JLPT N3 စာမေးပွဲပုံစံ (漢字読み・表記・文脈規定) နှင့် Timer / 復習 စမ်းသပ်ဖြေဆိုရန်
                </p>
              </div>
            </button>
          </nav>

          {/* Global Japanese TTS Speech Speed Control */}
          <div className="mt-5 pt-4 border-t border-[#e2e8f0] dark:border-slate-700 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-sky-600 dark:text-[#38bdf8]" />
                <span>Japanese TTS Speed (音声速度)</span>
              </span>
              <span className="font-mono-num text-sky-700 dark:text-[#38bdf8]">
                {speechSpeed === 0.75 ? '0.75x' : '1.0x'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg app-subcard border">
              <button
                type="button"
                data-testid="drawer-tts-speed-normal"
                onClick={() => onChangeSpeechSpeed(1.0)}
                className={`min-h-[38px] px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  speechSpeed === 1.0
                    ? 'app-card text-sky-700 dark:text-[#38bdf8] shadow-2xs'
                    : 'app-muted'
                }`}
              >
                Normal (1.0x)
              </button>
              <button
                type="button"
                data-testid="drawer-tts-speed-slow"
                onClick={() => onChangeSpeechSpeed(0.75)}
                className={`min-h-[38px] px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  speechSpeed === 0.75
                    ? 'app-card text-sky-700 dark:text-[#38bdf8] shadow-2xs'
                    : 'app-muted'
                }`}
              >
                Slow (0.75x)
              </button>
            </div>
          </div>

          {/* Study Mastery & Daily Streak Summary */}
          <div className="mt-5 pt-4 border-t border-[#e2e8f0] dark:border-slate-700">
            <div className="flex items-center justify-between text-xs font-semibold mb-2">
              <span className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-500" />
                <span>Streak: {streak.currentStreak}d (Today: {streak.totalReviewsToday})</span>
              </span>
              <span className="font-mono-num">
                {learnedCount} / {totalCount} ({Math.round((learnedCount / totalCount) * 100)}%)
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${Math.min(100, (learnedCount / totalCount) * 100)}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-xs app-muted font-mono-num">
              <span>Learned: {learnedCount}</span>
              <span>·</span>
              <span>Review: {reviewCount}</span>
              <span>·</span>
              <span>SRS: {srsCount}</span>
            </div>
          </div>
        </div>

        {/* Footer Actions: Progress Backup (JSON), PWA Install, Offline HTML, Reset */}
        <div className="p-5 sm:p-6 border-t border-[#e2e8f0] dark:border-slate-700 app-subcard space-y-2.5">
          {/* Progress Backup: Export & Import JSON */}
          <div className="space-y-2">
            <div className="text-[11px] font-bold app-muted flex items-center gap-1.5">
              <FileJson className="w-3.5 h-3.5 text-sky-600 dark:text-[#38bdf8]" />
              <span>Progress Backup (Learned, Review, SRS &amp; Streak)</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                data-testid="export-progress-json"
                onClick={() => {
                  onExportProgressJson();
                  setBackupFeedback({
                    type: 'success',
                    text: 'Progress backup exported as JSON.'
                  });
                }}
                className="min-h-[42px] px-3 py-2 rounded-lg border app-card text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-90 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-sky-600 dark:text-[#38bdf8]" />
                <span>Export JSON</span>
              </button>

              <button
                type="button"
                data-testid="import-progress-json"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[42px] px-3 py-2 rounded-lg border app-card text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-90 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-sky-600 dark:text-[#38bdf8]" />
                <span>Import JSON</span>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFileChange}
                className="hidden"
                aria-label="Import progress JSON file"
              />
            </div>

            {backupFeedback && (
              <p
                role="status"
                data-testid="backup-feedback-message"
                className={`text-xs font-medium px-2.5 py-1.5 rounded-lg ${
                  backupFeedback.type === 'success'
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                }`}
              >
                {backupFeedback.text}
              </p>
            )}
          </div>

          {/* In-App PWA Install Prompt Button */}
          {!isInstalled && (isInstallable || isIOS) && (
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => {
                  if (isInstallable) {
                    void install();
                  } else {
                    setShowIOSInstallHelp(prev => !prev);
                  }
                }}
                className="w-full min-h-[42px] px-4 py-2 rounded-lg border border-sky-500/50 bg-sky-500/10 text-sky-700 dark:text-[#38bdf8] font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <Smartphone className="w-4 h-4" />
                <span>{isIOS ? 'Install on iPhone / iPad' : 'Install App (Offline PWA)'}</span>
              </button>

              {showIOSInstallHelp && (
                <p className="text-[11px] app-muted p-2.5 rounded-lg app-card border">
                  Tap Safari&apos;s <strong>Share</strong> icon, then choose{' '}
                  <strong>Add to Home Screen</strong> to install for offline study.
                </p>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={onExportStandaloneHtml}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 dark:bg-[#38bdf8] dark:hover:bg-sky-300 text-white dark:text-slate-950 font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Offline Self-Contained index.html</span>
          </button>

          {(learnedCount > 0 || reviewCount > 0 || srsCount > 0) && (
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setBackupFeedback({
                  type: 'success',
                  text: 'Progress, SRS schedule, and streak cleared.'
                });
              }}
              className="w-full min-h-[40px] px-3 py-2 rounded-lg border app-card text-xs font-medium app-muted hover:text-rose-600 dark:hover:text-rose-400 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Learned / SRS Progress</span>
            </button>
          )}
        </div>
      </aside>
    </div>
  );
};
