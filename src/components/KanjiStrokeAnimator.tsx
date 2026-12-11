import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  SkipBack,
  SkipForward,
  Hash,
  PenTool,
  Undo2,
  Eraser,
  RefreshCw,
  Compass,
  Sparkles
} from 'lucide-react';
import { KanjiItem } from '../data/kanjiData';
import { loadKanjiVgData, ParsedKanjiVg, KanjiVgStroke } from '../utils/kanjiVg';

export type AnimationSpeed = 0.5 | 1 | 1.5;

interface DrawnPoint {
  x: number;
  y: number;
}

interface KanjiStrokeAnimatorProps {
  kanjiItem: KanjiItem;
  isDark?: boolean;
  onStrokesLoaded?: (strokes: KanjiVgStroke[]) => void;
}

const BASE_STROKE_DURATION_MS = 650;
const STROKE_PAUSE_MS = 180;

export const KanjiStrokeAnimator: React.FC<KanjiStrokeAnimatorProps> = ({
  kanjiItem,
  onStrokesLoaded
}) => {
  const [vgData, setVgData] = useState<ParsedKanjiVg | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [retryToken, setRetryToken] = useState<number>(0);

  // Animator Mode vs Drawing Pad Mode
  const [padMode, setPadMode] = useState<'animator' | 'draw'>('animator');

  // Playback State
  // completedCount = number of strokes already drawn (0..total)
  // activeStrokeIdx = 0-based index of stroke currently animating (null if none actively animating)
  // activeProgress = 0..1 progress of currently animating stroke
  const [completedCount, setCompletedCount] = useState<number>(0);
  const [activeStrokeIdx, setActiveStrokeIdx] = useState<number | null>(null);
  const [activeProgress, setActiveProgress] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<AnimationSpeed>(1);
  const [showNumbers, setShowNumbers] = useState<boolean>(true);

  // Tip dot coordinates in 109x109 SVG space
  const [tipPoint, setTipPoint] = useState<{ x: number; y: number } | null>(null);
  const [pathLengths, setPathLengths] = useState<number[]>([]);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);

  // Drawing Pad State (with stroke history for Undo + Guided Stroke-by-Stroke Tracing)
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [drawnStrokes, setDrawnStrokes] = useState<DrawnPoint[][]>([]);
  const activeDrawRef = useRef<DrawnPoint[] | null>(null);
  const [guidedTracing, setGuidedTracing] = useState<boolean>(true);
  const [targetTraceIdx, setTargetTraceIdx] = useState<number>(0);

  const strokes = vgData?.strokes ?? [];
  const totalStrokes = strokes.length || kanjiItem.strokes;

  // Fetch official KanjiVG SVG whenever kanji changes
  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setIsPlaying(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    loadKanjiVgData(kanjiItem.kanji, controller.signal)
      .then(data => {
        setVgData(data);
        setIsLoading(false);
        setDrawnStrokes([]);
        setTargetTraceIdx(0);
        if (data.strokes.length > 0) {
          onStrokesLoaded?.(data.strokes);
          // Start immediately showing full kanji cleanly ready to play or animate from stroke 1
          setCompletedCount(data.strokes.length);
          setActiveStrokeIdx(null);
          setActiveProgress(1);
          setTipPoint(null);
        } else {
          onStrokesLoaded?.([]);
          setCompletedCount(0);
          setActiveStrokeIdx(null);
          setTipPoint(null);
        }
      })
      .catch(err => {
        if ((err as Error)?.name === 'AbortError') return;
        setIsLoading(false);
      });

    return () => {
      controller.abort();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [kanjiItem.kanji, retryToken]);

  // Measure SVG path lengths once paths mount
  useEffect(() => {
    if (strokes.length === 0) {
      setPathLengths([]);
      return;
    }
    const lengths = strokes.map((_, idx) => {
      const el = pathRefs.current[idx];
      try {
        return el ? Math.max(1, el.getTotalLength()) : 120;
      } catch {
        return 120;
      }
    });
    setPathLengths(lengths);
  }, [strokes, padMode]);

  // Animate a single stroke smoothly from 0 -> 1, optionally chaining to the next stroke
  const runStrokeAnimation = useCallback(
    (strokeIdx: number, chainToEnd: boolean) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (strokeIdx < 0 || strokeIdx >= strokes.length) {
        setIsPlaying(false);
        setActiveStrokeIdx(null);
        setTipPoint(null);
        return;
      }

      setCompletedCount(strokeIdx);
      setActiveStrokeIdx(strokeIdx);
      setActiveProgress(0);

      const el = pathRefs.current[strokeIdx];
      let totalLen = pathLengths[strokeIdx] || 120;
      if (el) {
        try {
          totalLen = Math.max(1, el.getTotalLength());
        } catch {
          // keep fallback length
        }
      }

      // Scale duration slightly by stroke length so short dots feel brisk and long curves feel natural
      const lengthFactor = Math.min(1.5, Math.max(0.55, totalLen / 70));
      const durationMs = (BASE_STROKE_DURATION_MS * lengthFactor) / speed;
      const pauseMs = STROKE_PAUSE_MS / speed;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        setActiveProgress(progress);

        if (el) {
          try {
            const pt = el.getPointAtLength(progress * totalLen);
            setTipPoint({ x: pt.x, y: pt.y });
          } catch {
            setTipPoint(null);
          }
        }

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          // Stroke finished
          setCompletedCount(strokeIdx + 1);
          if (chainToEnd && strokeIdx + 1 < strokes.length) {
            const waitStart = performance.now();
            const waitLoop = (t: number) => {
              if (t - waitStart >= pauseMs) {
                runStrokeAnimation(strokeIdx + 1, true);
              } else {
                rafRef.current = requestAnimationFrame(waitLoop);
              }
            };
            rafRef.current = requestAnimationFrame(waitLoop);
          } else {
            setIsPlaying(false);
            setActiveStrokeIdx(strokeIdx);
            setActiveProgress(1);
            setTipPoint(null);
          }
        }
      };

      rafRef.current = requestAnimationFrame(step);
    },
    [strokes.length, pathLengths, speed]
  );

  // Clean up animation frame on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Re-adjust active animation speed if speed changes while playing
  const handlePlayPause = () => {
    if (strokes.length === 0) return;
    if (isPlaying) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      setIsPlaying(false);
      return;
    }

    setPadMode('animator');
    setIsPlaying(true);
    const startIdx = completedCount >= strokes.length ? 0 : completedCount;
    runStrokeAnimation(startIdx, true);
  };

  const handleReplay = () => {
    if (strokes.length === 0) return;
    setPadMode('animator');
    setIsPlaying(true);
    runStrokeAnimation(0, true);
  };

  const handleStepPrev = () => {
    if (strokes.length === 0) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setIsPlaying(false);
    const nextCount = Math.max(0, (activeStrokeIdx !== null ? activeStrokeIdx : completedCount - 1));
    if (nextCount <= 0) {
      setCompletedCount(0);
      setActiveStrokeIdx(null);
      setActiveProgress(0);
      setTipPoint(null);
    } else {
      runStrokeAnimation(nextCount - 1, false);
    }
  };

  const handleStepNext = () => {
    if (strokes.length === 0) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setIsPlaying(false);
    const nextIdx = Math.min(strokes.length - 1, completedCount);
    runStrokeAnimation(nextIdx, false);
  };

  const handleSliderChange = (value: number) => {
    if (strokes.length === 0) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setIsPlaying(false);
    setTipPoint(null);
    if (value <= 0) {
      setCompletedCount(0);
      setActiveStrokeIdx(null);
      setActiveProgress(0);
    } else {
      setCompletedCount(value);
      setActiveStrokeIdx(value - 1);
      setActiveProgress(1);
    }
  };

  const handleJumpToStroke = (strokeIndex1Based: number) => {
    if (strokes.length === 0) return;
    if (padMode === 'draw') {
      setTargetTraceIdx(strokeIndex1Based - 1);
      return;
    }
    setIsPlaying(false);
    runStrokeAnimation(strokeIndex1Based - 1, false);
  };

  // Redraw user drawing canvas whenever drawnStrokes change
  const redrawCanvas = useCallback((allStrokes: DrawnPoint[][]) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#0284c7';

    for (const stroke of allStrokes) {
      if (stroke.length === 0) continue;
      ctx.beginPath();
      ctx.moveTo(stroke[0].x, stroke[0].y);
      if (stroke.length === 1) {
        ctx.lineTo(stroke[0].x + 0.1, stroke[0].y + 0.1);
      } else {
        for (let i = 1; i < stroke.length; i++) {
          ctx.lineTo(stroke[i].x, stroke[i].y);
        }
      }
      ctx.stroke();
    }
  }, []);

  useEffect(() => {
    if (padMode === 'draw') {
      redrawCanvas(drawnStrokes);
    }
  }, [drawnStrokes, padMode, redrawCanvas]);

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>): DrawnPoint => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getCanvasPoint(e);
    activeDrawRef.current = [pt];
    redrawCanvas([...drawnStrokes, activeDrawRef.current]);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!activeDrawRef.current) return;
    const pt = getCanvasPoint(e);
    activeDrawRef.current.push(pt);
    redrawCanvas([...drawnStrokes, activeDrawRef.current]);
  };

  const handlePointerUp = () => {
    if (!activeDrawRef.current) return;
    const finished = activeDrawRef.current;
    activeDrawRef.current = null;
    setDrawnStrokes(prev => [...prev, finished]);

    // In Guided Tracing Mode, advance target stroke highlight smoothly after each drawn stroke
    if (guidedTracing && strokes.length > 0) {
      setTargetTraceIdx(prev => (prev < strokes.length - 1 ? prev + 1 : prev));
    }
  };

  const handleUndoDrawing = () => {
    setDrawnStrokes(prev => {
      if (prev.length === 0) return prev;
      const next = prev.slice(0, -1);
      if (guidedTracing && strokes.length > 0) {
        setTargetTraceIdx(Math.min(next.length, strokes.length - 1));
      }
      return next;
    });
  };

  const handleClearDrawing = () => {
    setDrawnStrokes([]);
    setTargetTraceIdx(0);
  };

  // Current displayed stroke step (1-based for display)
  const displayStep =
    activeStrokeIdx !== null ? activeStrokeIdx + 1 : completedCount;

  // Find starting point of target stroke in guided tracing mode
  const guidedStartPoint = (() => {
    if (!guidedTracing || strokes.length === 0) return null;
    const el = pathRefs.current[targetTraceIdx];
    if (!el) return null;
    try {
      const pt = el.getPointAtLength(0);
      return { x: pt.x, y: pt.y };
    } catch {
      return null;
    }
  })();

  return (
    <div className="space-y-5" data-testid="kanji-stroke-animator">
      {/* Mode Switcher Bar: Animator vs Hand-Writing Drawing Pad */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Stroke study mode"
          className="inline-flex items-center p-1 rounded-lg app-subcard border"
        >
          <button
            type="button"
            role="tab"
            aria-selected={padMode === 'animator'}
            onClick={() => setPadMode('animator')}
            className={`min-h-[36px] px-3 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              padMode === 'animator'
                ? 'app-card shadow-2xs text-sky-700 dark:text-[#38bdf8]'
                : 'app-muted hover:opacity-80'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>筆順アニメーション (Stroke Order)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={padMode === 'draw'}
            onClick={() => {
              if (rafRef.current) cancelAnimationFrame(rafRef.current);
              setIsPlaying(false);
              setPadMode('draw');
            }}
            className={`min-h-[36px] px-3 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              padMode === 'draw'
                ? 'app-card shadow-2xs text-sky-700 dark:text-[#38bdf8]'
                : 'app-muted hover:opacity-80'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>手書き練習 (Drawing Pad)</span>
          </button>
        </div>

        {/* Show / Hide Stroke Numbers Toggle */}
        <button
          type="button"
          onClick={() => setShowNumbers(prev => !prev)}
          aria-pressed={showNumbers}
          data-testid="toggle-stroke-numbers"
          className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
            showNumbers
              ? 'bg-sky-500/10 border-sky-500/40 text-sky-700 dark:text-[#38bdf8]'
              : 'app-subcard app-muted'
          }`}
        >
          <Hash className="w-3.5 h-3.5" />
          <span>{showNumbers ? 'Hide Stroke Numbers' : 'Show Stroke Numbers'}</span>
        </button>
      </div>

      {/* Main Interactive Stage + Playback Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
        {/* Left: Traditional Tianzige (田字格) Calligraphy Grid Canvas */}
        <div className="relative aspect-square max-w-[300px] w-full mx-auto rounded-2xl app-subcard border-2 overflow-hidden flex items-center justify-center select-none">
          {/* Official KanjiVG SVG Stage */}
          <svg
            viewBox={vgData?.viewBox || '0 0 109 109'}
            className="w-full h-full"
            role="img"
            aria-label={`Stroke order diagram for Kanji ${kanjiItem.kanji}`}
          >
            {/* Traditional Tianzige (田字格) Guidelines */}
            <g aria-hidden="true">
              <line
                x1="54.5"
                y1="0"
                x2="54.5"
                y2="109"
                stroke="currentColor"
                strokeDasharray="3 3"
                className="text-slate-300 dark:text-slate-700"
                strokeWidth="0.65"
              />
              <line
                x1="0"
                y1="54.5"
                x2="109"
                y2="54.5"
                stroke="currentColor"
                strokeDasharray="3 3"
                className="text-slate-300 dark:text-slate-700"
                strokeWidth="0.65"
              />
              <line
                x1="0"
                y1="0"
                x2="109"
                y2="109"
                stroke="currentColor"
                strokeDasharray="2 4"
                className="text-slate-200 dark:text-slate-800"
                strokeWidth="0.45"
              />
              <line
                x1="109"
                y1="0"
                x2="0"
                y2="109"
                stroke="currentColor"
                strokeDasharray="2 4"
                className="text-slate-200 dark:text-slate-800"
                strokeWidth="0.45"
              />
            </g>

            {/* Layer 1: Subtle Ghost Guide of Full Kanji */}
            {strokes.length > 0 && (
              <g
                fill="none"
                stroke="currentColor"
                strokeWidth="3.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-slate-300/65 dark:text-slate-700/75"
              >
                {strokes.map(st => (
                  <path key={`ghost-${st.id}`} d={st.d} />
                ))}
              </g>
            )}

            {/* Layer 2 & 3 (Animator Mode): Completed Strokes + Currently Animating Stroke */}
            {padMode === 'animator' && strokes.length > 0 && (
              <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                {strokes.map((st, idx) => {
                  const len = pathLengths[idx] || 150;
                  const isCompleted = idx < completedCount && idx !== activeStrokeIdx;
                  const isActive = idx === activeStrokeIdx;
                  const isUpcoming = !isCompleted && !isActive;

                  let strokeDasharray: string | undefined;
                  let strokeDashoffset: number | undefined;

                  if (isActive) {
                    strokeDasharray = `${len}`;
                    strokeDashoffset = Math.max(0, len * (1 - activeProgress));
                  }

                  return (
                    <path
                      key={st.id}
                      ref={el => {
                        pathRefs.current[idx] = el;
                      }}
                      d={st.d}
                      strokeWidth={isActive ? '4.4' : '3.8'}
                      className={
                        isActive
                          ? 'stroke-[#0284c7] dark:stroke-[#38bdf8]'
                          : isCompleted
                          ? 'stroke-slate-900 dark:stroke-slate-100'
                          : 'stroke-transparent'
                      }
                      style={{
                        strokeDasharray,
                        strokeDashoffset,
                        opacity: isUpcoming ? 0 : 1
                      }}
                    />
                  );
                })}

                {/* Moving Stroke-Tip Dot during animation */}
                {isPlaying && tipPoint && (
                  <g aria-hidden="true">
                    <circle
                      cx={tipPoint.x}
                      cy={tipPoint.y}
                      r="4.2"
                      className="fill-[#0284c7]/25 dark:fill-[#38bdf8]/30"
                    />
                    <circle
                      cx={tipPoint.x}
                      cy={tipPoint.y}
                      r="2.4"
                      className="fill-[#0284c7] dark:fill-[#38bdf8]"
                    />
                  </g>
                )}
              </g>
            )}

            {/* Layer 2 (Drawing Mode): Guided Stroke-by-Stroke Target Highlight */}
            {padMode === 'draw' && strokes.length > 0 && (
              <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                {strokes.map((st, idx) => {
                  const isTarget = guidedTracing && idx === targetTraceIdx;
                  const isPastTarget = guidedTracing && idx < targetTraceIdx;
                  return (
                    <path
                      key={`trace-${st.id}`}
                      ref={el => {
                        pathRefs.current[idx] = el;
                      }}
                      d={st.d}
                      strokeWidth={isTarget ? '4.8' : '3.2'}
                      strokeDasharray={isTarget ? '4 2.5' : undefined}
                      className={
                        isTarget
                          ? 'stroke-[#0284c7] dark:stroke-[#38bdf8]'
                          : isPastTarget
                          ? 'stroke-emerald-500/45 dark:stroke-emerald-400/40'
                          : 'stroke-transparent'
                      }
                    />
                  );
                })}

                {guidedTracing && guidedStartPoint && (
                  <g aria-hidden="true">
                    <circle
                      cx={guidedStartPoint.x}
                      cy={guidedStartPoint.y}
                      r="4"
                      className="fill-[#0284c7]/25 dark:fill-[#38bdf8]/30"
                    />
                    <circle
                      cx={guidedStartPoint.x}
                      cy={guidedStartPoint.y}
                      r="2.2"
                      className="fill-[#0284c7] dark:fill-[#38bdf8]"
                    />
                  </g>
                )}
              </g>
            )}

            {/* Layer 4: Official KanjiVG Stroke Numbers */}
            {showNumbers && strokes.length > 0 && (
              <g className="pointer-events-none select-none">
                {strokes.map((st, idx) => {
                  if (!st.numberPos) return null;
                  const isVisible =
                    padMode === 'draw'
                      ? !guidedTracing || idx <= targetTraceIdx
                      : idx < completedCount || idx === activeStrokeIdx;

                  const isHighlighted =
                    padMode === 'draw'
                      ? guidedTracing && idx === targetTraceIdx
                      : idx === activeStrokeIdx;

                  if (!isVisible) return null;

                  return (
                    <text
                      key={`num-${st.id}`}
                      x={st.numberPos.x}
                      y={st.numberPos.y}
                      fontSize="7.2"
                      fontWeight="700"
                      className={
                        isHighlighted
                          ? 'fill-[#0284c7] dark:fill-[#38bdf8]'
                          : 'fill-slate-500 dark:fill-slate-400'
                      }
                    >
                      {st.index}
                    </text>
                  );
                })}
              </g>
            )}
          </svg>

          {/* Loading State */}
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/70 dark:bg-slate-900/70 backdrop-blur-xs text-xs font-semibold">
              <RefreshCw className="w-5 h-5 animate-spin text-sky-600 dark:text-[#38bdf8] mb-1.5" />
              <span>Loading KanjiVG…</span>
            </div>
          )}

          {/* Clean Offline Fallback if KanjiVG SVG could not be fetched */}
          {!isLoading && strokes.length === 0 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
              <span className="text-[138px] font-jp font-bold leading-none opacity-85">
                {kanjiItem.kanji}
              </span>
              <div className="mt-2 flex items-center gap-2 text-[11px] app-muted">
                <span>Offline fallback ({kanjiItem.strokes}画)</span>
                <button
                  type="button"
                  onClick={() => setRetryToken(t => t + 1)}
                  className="text-sky-600 dark:text-[#38bdf8] font-semibold underline cursor-pointer"
                >
                  Retry
                </button>
              </div>
            </div>
          )}

          {/* Interactive Pointer Drawing Canvas Overlay in Draw Mode */}
          {padMode === 'draw' && (
            <canvas
              ref={canvasRef}
              width={300}
              height={300}
              data-testid="kanji-practice-canvas"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
            />
          )}

          {/* Corner Stroke Indicator */}
          <div className="absolute bottom-2 right-2.5 text-[11px] font-mono-num font-bold app-muted pointer-events-none">
            {padMode === 'draw'
              ? guidedTracing && strokes.length > 0
                ? `Target: ${targetTraceIdx + 1} / ${totalStrokes}画`
                : `Drawn: ${drawnStrokes.length}画`
              : `${displayStep} / ${totalStrokes} 画`}
          </div>
        </div>

        {/* Right: Kanji Summary & Controls */}
        <div className="space-y-4">
          <div>
            <div className="text-xs font-mono-num app-muted">
              No. {kanjiItem.id} · 総画数 {totalStrokes} 画 · {kanjiItem.category}
            </div>
            <h2 className="text-2xl font-bold mt-0.5">
              「{kanjiItem.kanji}」 — {kanjiItem.english}
            </h2>
          </div>

          <div className="space-y-1.5 text-sm p-3.5 rounded-xl app-subcard border">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold app-muted">音読み (Onyomi):</span>
              <span className="font-jp font-bold">{kanjiItem.onyomi}</span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold app-muted">訓読み (Kunyomi):</span>
              <span className="font-jp font-bold text-sky-700 dark:text-[#38bdf8]">
                {kanjiItem.kunyomi}
              </span>
            </div>
            <div className="pt-1.5 border-t border-[#e2e8f0] dark:border-slate-700 text-xs font-mm">
              အဓိကဝေါဟာရ — {kanjiItem.vocab[0]?.word} ({kanjiItem.vocab[0]?.meaning})
            </div>
          </div>

          {padMode === 'animator' ? (
            <div className="space-y-3">
              {/* Primary Playback Controls: Play/Pause, Replay, Prev/Next Stroke */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handlePlayPause}
                  disabled={strokes.length === 0}
                  data-testid="stroke-play-pause"
                  className="flex-1 min-h-[42px] px-3 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 dark:bg-[#38bdf8] dark:hover:bg-sky-300 text-white dark:text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 disabled:opacity-40 transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleReplay}
                  disabled={strokes.length === 0}
                  aria-label="Replay stroke animation from start"
                  className="min-h-[42px] px-3 py-2 rounded-lg border app-card hover:opacity-90 text-xs font-semibold flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Replay</span>
                </button>

                <button
                  type="button"
                  onClick={handleStepPrev}
                  disabled={strokes.length === 0}
                  aria-label="Previous stroke"
                  title="Previous Stroke"
                  className="min-w-[42px] min-h-[42px] rounded-lg border app-card flex items-center justify-center hover:opacity-90 disabled:opacity-40 cursor-pointer"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleStepNext}
                  disabled={strokes.length === 0}
                  aria-label="Next stroke"
                  title="Next Stroke"
                  className="min-w-[42px] min-h-[42px] rounded-lg border app-card flex items-center justify-center hover:opacity-90 disabled:opacity-40 cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              {/* Speed Selector: 0.5x / 1x / 1.5x */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold app-muted">Animation Speed:</span>
                <div className="inline-flex items-center p-1 rounded-lg app-subcard border">
                  {([0.5, 1, 1.5] as AnimationSpeed[]).map(sp => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => setSpeed(sp)}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono-num font-semibold transition-colors cursor-pointer ${
                        speed === sp
                          ? 'app-card text-sky-700 dark:text-[#38bdf8] shadow-2xs'
                          : 'app-muted'
                      }`}
                    >
                      {sp}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Stroke Progress Slider */}
              <div>
                <label
                  htmlFor="stroke-step-slider"
                  className="flex items-center justify-between text-xs font-semibold app-muted mb-1"
                >
                  <span>Stroke Progress (画数ステップ)</span>
                  <span className="font-mono-num">
                    {displayStep} / {totalStrokes} 画
                  </span>
                </label>
                <input
                  id="stroke-step-slider"
                  type="range"
                  min={0}
                  max={totalStrokes}
                  value={displayStep}
                  disabled={strokes.length === 0}
                  onChange={e => handleSliderChange(Number(e.target.value))}
                  className="w-full accent-sky-600 dark:accent-[#38bdf8] cursor-pointer"
                />
              </div>
            </div>
          ) : (
            /* Upgraded Drawing Pad Controls */
            <div className="space-y-3">
              <p className="text-xs app-muted font-mm">
                ဘယ်ဘက်ရှိ 田字格 လေးထောင့်ကွက်ပေါ်တွင် 「{kanjiItem.kanji}」 ကို စုတ်ချက်အစီအစဉ်အတိုင်း လေ့ကျင့်ရေးဆွဲပါ။
              </p>

              {/* Guided Stroke-by-Stroke Tracing Mode Toggle */}
              <div className="p-3 rounded-xl app-subcard border space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-sky-600 dark:text-[#38bdf8]" />
                    <span>Guided Tracing (なぞり書き)</span>
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={guidedTracing}
                    onClick={() => setGuidedTracing(prev => !prev)}
                    className={`min-h-[32px] px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                      guidedTracing
                        ? 'bg-sky-600 text-white dark:bg-[#38bdf8] dark:text-slate-950'
                        : 'app-card border app-muted'
                    }`}
                  >
                    {guidedTracing ? 'ON' : 'OFF'}
                  </button>
                </div>

                {guidedTracing && strokes.length > 0 && (
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setTargetTraceIdx(prev => Math.max(0, prev - 1))}
                      disabled={targetTraceIdx === 0}
                      className="min-h-[34px] px-2.5 py-1 rounded-md app-card border disabled:opacity-40 cursor-pointer"
                    >
                      Prev Target
                    </button>
                    <span className="font-mono-num font-bold text-sky-700 dark:text-[#38bdf8]">
                      Stroke {targetTraceIdx + 1} / {strokes.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setTargetTraceIdx(prev => Math.min(strokes.length - 1, prev + 1))
                      }
                      disabled={targetTraceIdx >= strokes.length - 1}
                      className="min-h-[34px] px-2.5 py-1 rounded-md app-card border disabled:opacity-40 cursor-pointer"
                    >
                      Next Target
                    </button>
                  </div>
                )}
              </div>

              {/* Undo Last Stroke & Clear Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleUndoDrawing}
                  disabled={drawnStrokes.length === 0}
                  data-testid="draw-undo-btn"
                  className="flex-1 min-h-[42px] px-3 py-2 rounded-lg border app-card text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-90 disabled:opacity-40 cursor-pointer"
                >
                  <Undo2 className="w-4 h-4" />
                  <span>Undo Stroke (1画戻す)</span>
                </button>

                <button
                  type="button"
                  onClick={handleClearDrawing}
                  disabled={drawnStrokes.length === 0}
                  data-testid="draw-clear-btn"
                  className="flex-1 min-h-[42px] px-3 py-2 rounded-lg border app-card text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-90 disabled:opacity-40 cursor-pointer"
                >
                  <Eraser className="w-4 h-4" />
                  <span>Clear (消去)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Real Official KanjiVG Stroke Breakdown List */}
      <div className="pt-5 border-t border-[#e2e8f0] dark:border-slate-700">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h3 className="text-sm font-bold">
            KanjiVG 公式筆順・画数ステップ (Official Stroke Order: {totalStrokes} Strokes)
          </h3>
          {vgData?.source === 'kanjivg' && (
            <span className="text-[11px] font-mono-num app-muted">
              Unicode U+{vgData.hex.toUpperCase()}
            </span>
          )}
        </div>

        {strokes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-1">
            {strokes.map((st, idx) => {
              const isSelected =
                padMode === 'draw'
                  ? guidedTracing && idx === targetTraceIdx
                  : idx === activeStrokeIdx;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => handleJumpToStroke(st.index)}
                  className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-sky-500/10 border-sky-500 dark:border-[#38bdf8]'
                      : 'app-subcard hover:border-slate-400 dark:hover:border-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span>
                      第{st.index}画：{st.labelJp}
                    </span>
                    {st.kvgType && (
                      <span className="font-mono-num text-sky-700 dark:text-[#38bdf8]">
                        {st.kvgType}
                      </span>
                    )}
                  </div>
                  <div className="text-xs app-muted font-mm mt-0.5">
                    {st.labelMm} · {st.labelEn}
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-xs app-muted font-mm">
            {isLoading
              ? 'KanjiVG စုတ်ချက်ဒေတာများကို ဖွင့်နေပါသည်…'
              : 'အင်တာနက်မရှိသဖြင့် Offline Fallback ပြသထားပါသည်။ အွန်လိုင်းပြန်ရောက်သည့်အခါ Retry နှိပ်ပါ။'}
          </p>
        )}
      </div>
    </div>
  );
};
