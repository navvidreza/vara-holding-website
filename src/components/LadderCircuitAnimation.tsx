import {useEffect, useRef, useState, type KeyboardEvent} from 'react';
import {RotateCcw} from 'lucide-react';

type CircuitMode = 'latch' | 'simple';

export default function LadderCircuitAnimation() {
  const [mode, setMode] = useState<CircuitMode>('latch');

  // --- Mode 1: Motor Self-Latching (Start I0.0 + Stop NC I0.1 + Seal-in Q0.0) ---
  const [startPressed, setStartPressed] = useState(false);
  const [stopPressed, setStopPressed] = useState(false);
  const [motorRunning, setMotorRunning] = useState(false);
  const startPointerRef = useRef(false);
  const stopPointerRef = useRef(false);
  const startPulseTimerRef = useRef<number | null>(null);
  const stopPulseTimerRef = useRef<number | null>(null);

  // --- Mode 2: Simple Series Logic (I0.0 AND I0.1 -> Q0.0 -> Q0.1) ---
  const [simpleI00, setSimpleI00] = useState(false);
  const [simpleI01, setSimpleI01] = useState(false);

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    return () => {
      if (startPulseTimerRef.current) window.clearTimeout(startPulseTimerRef.current);
      if (stopPulseTimerRef.current) window.clearTimeout(stopPulseTimerRef.current);
    };
  }, []);

  // Pushbutton Start (I0.0) momentary handlers
  const pressStart = () => {
    if (startPulseTimerRef.current) {
      window.clearTimeout(startPulseTimerRef.current);
      startPulseTimerRef.current = null;
    }
    setStartPressed(true);
    if (!stopPressed) {
      setMotorRunning(true);
    }
  };

  const releaseStart = () => {
    startPointerRef.current = false;
    setStartPressed(false);
  };

  const handleStartClickFallback = () => {
    if (startPointerRef.current) {
      startPointerRef.current = false;
      return;
    }
    pressStart();
    startPulseTimerRef.current = window.setTimeout(() => {
      setStartPressed(false);
      startPulseTimerRef.current = null;
    }, 180);
  };

  // Pushbutton Stop (I0.1) momentary handlers (Normally Closed contact in ladder)
  const pressStop = () => {
    if (stopPulseTimerRef.current) {
      window.clearTimeout(stopPulseTimerRef.current);
      stopPulseTimerRef.current = null;
    }
    setStopPressed(true);
    setMotorRunning(false);
  };

  const releaseStop = () => {
    stopPointerRef.current = false;
    setStopPressed(false);
  };

  const handleStopClickFallback = () => {
    if (stopPointerRef.current) {
      stopPointerRef.current = false;
      return;
    }
    pressStop();
    stopPulseTimerRef.current = window.setTimeout(() => {
      setStopPressed(false);
      stopPulseTimerRef.current = null;
    }, 180);
  };

  const handleReset = () => {
    if (startPulseTimerRef.current) window.clearTimeout(startPulseTimerRef.current);
    if (stopPulseTimerRef.current) window.clearTimeout(stopPulseTimerRef.current);
    startPointerRef.current = false;
    stopPointerRef.current = false;
    setStartPressed(false);
    setStopPressed(false);
    setMotorRunning(false);
    setSimpleI00(false);
    setSimpleI01(false);
  };

  const handleModeKeyDown = (e: KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIdx = currentIdx === 0 ? 1 : 0;
      const nextMode: CircuitMode = nextIdx === 0 ? 'latch' : 'simple';
      setMode(nextMode);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const handleSimpleSvgKeyDown = (e: KeyboardEvent<SVGGElement>, action: () => void) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      action();
    }
  };

  // --- Mouse-responsive Animation 4: Pulse travels along energized path & contacts respond to proximity ---
  const [pointerActive, setPointerActive] = useState(false);
  const [cursorSvg, setCursorSvg] = useState({x: 95, y: 44});

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === 'touch') return;
    const svgEl = e.currentTarget;
    const rect = svgEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const x = Math.max(0, Math.min(420, ((e.clientX - rect.left) / rect.width) * 420));
    const y = Math.max(0, Math.min(176, ((e.clientY - rect.top) / rect.height) * 176));
    setCursorSvg({x, y});
    if (!pointerActive) setPointerActive(true);
  };

  const handleSvgPointerLeave = () => {
    setPointerActive(false);
  };

  // Contacts proximity detection (subtle tactile feedback without altering circuit logic)
  const startHovered = pointerActive && mode === 'latch' && Math.hypot(cursorSvg.x - 95, cursorSvg.y - 44) < 32;
  const stopHovered = pointerActive && mode === 'latch' && Math.hypot(cursorSvg.x - 201, cursorSvg.y - 44) < 32;
  const latchHovered = pointerActive && mode === 'latch' && Math.hypot(cursorSvg.x - 95, cursorSvg.y - 96) < 32;

  const simpleI00Hovered = pointerActive && mode === 'simple' && Math.hypot(cursorSvg.x - 98, cursorSvg.y - 52) < 32;
  const simpleI01Hovered = pointerActive && mode === 'simple' && Math.hypot(cursorSvg.x - 198, cursorSvg.y - 52) < 32;

  // Derived states
  const simpleQ00Active = simpleI00 && simpleI01;
  const latchBranchActive = startPressed || motorRunning;

  // Current pulse positioning along energized path towards cursor
  let pulseX = 24;
  let pulseY = 44;
  const pulseVisible = pointerActive;

  if (mode === 'latch') {
    const isLatchBranch = cursorSvg.y > 68 && cursorSvg.x <= 155;
    if (motorRunning && !stopPressed) {
      if (isLatchBranch) {
        pulseY = 96;
        pulseX = Math.max(24, Math.min(150, cursorSvg.x));
      } else {
        pulseY = 44;
        pulseX = Math.max(24, Math.min(396, cursorSvg.x));
      }
    } else if (startPressed && !stopPressed) {
      pulseY = 44;
      pulseX = Math.max(24, Math.min(396, cursorSvg.x));
    } else if (latchBranchActive && stopPressed) {
      pulseY = isLatchBranch ? 96 : 44;
      pulseX = Math.max(24, Math.min(184, cursorSvg.x));
    } else {
      pulseY = 44;
      pulseX = Math.max(24, Math.min(78, cursorSvg.x));
    }
  } else {
    pulseY = 52;
    if (simpleQ00Active) {
      pulseX = Math.max(24, Math.min(396, cursorSvg.x));
    } else if (simpleI00) {
      pulseX = Math.max(24, Math.min(182, cursorSvg.x));
    } else {
      pulseX = Math.max(24, Math.min(82, cursorSvg.x));
    }
  }

  const latchStatusText = stopPressed
    ? 'استاپ لحظه‌ای I0.1 فشرده شد؛ مسیر تغذیه قطع و موتور Q0.0 خاموش شد.'
    : motorRunning && startPressed
      ? 'استارت لحظه‌ای I0.0 زده شد؛ موتور Q0.0 روشن و کنتاکت خودنگهدار برقرار است.'
      : motorRunning
        ? 'استارت رها شد؛ موتور Q0.0 از طریق کنتاکت خودنگهدار روشن مانده است تا استاپ زده شود.'
        : 'برای راه‌اندازی موتور، دکمه لحظه‌ای استارت (I0.0) را بزنید.';

  const simpleStatusText = simpleQ00Active
    ? 'منطق برقرار؛ خروجی Q0.0 و Q0.1 با جریان آبی روشن شد.'
    : simpleI00 || simpleI01
      ? 'هر دو کنتاکت I0.0 و I0.1 باید بسته شوند تا خروجی Q0.0 فعال شود.'
      : 'برای تست مدار ساده، روی کنتاکت‌های I0.0 و I0.1 کلیک کنید.';

  const isOutputActive = mode === 'latch' ? motorRunning : simpleQ00Active;

  return (
    <div
      className="surface-card rounded-lg p-4 sm:p-5"
      aria-label="مدار لدر تعاملی PLC زیمنس"
    >
      {/* Top Row: Title + Mode Switch Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-3">
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-medium text-[var(--text-primary)]">
            شبیه‌ساز تعاملی مدار لدر
          </span>
          <span dir="ltr" className="font-mono text-[11px] text-[var(--blue-link)]">
            LAD · S7
          </span>
        </div>

        <div
          role="tablist"
          aria-label="انتخاب نوع مدار لدر"
          className="inline-flex items-center rounded-md border border-[var(--border-card)] bg-[var(--bg-canvas)] p-0.5"
        >
          <button
            ref={(el) => {
              tabRefs.current[0] = el;
            }}
            type="button"
            role="tab"
            id="ladder-tab-latch"
            aria-selected={mode === 'latch'}
            aria-controls="ladder-circuit-panel"
            tabIndex={mode === 'latch' ? 0 : -1}
            onClick={() => setMode('latch')}
            onKeyDown={(e) => handleModeKeyDown(e, 0)}
            className={`min-h-[30px] rounded px-2.5 py-1 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)] ${
              mode === 'latch'
                ? 'bg-[var(--bg-card-hover)] text-[var(--blue-link)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            خودنگهدار موتور
          </button>
          <button
            ref={(el) => {
              tabRefs.current[1] = el;
            }}
            type="button"
            role="tab"
            id="ladder-tab-simple"
            aria-selected={mode === 'simple'}
            aria-controls="ladder-circuit-panel"
            tabIndex={mode === 'simple' ? 0 : -1}
            onClick={() => setMode('simple')}
            onKeyDown={(e) => handleModeKeyDown(e, 1)}
            className={`min-h-[30px] rounded px-2.5 py-1 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)] ${
              mode === 'simple'
                ? 'bg-[var(--bg-card-hover)] text-[var(--blue-link)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            مدار ساده
          </button>
        </div>
      </div>

      {/* Interactive Controls Bar */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        {mode === 'latch' ? (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                startPointerRef.current = true;
                pressStart();
              }}
              onPointerUp={releaseStart}
              onPointerLeave={() => {
                if (startPressed && startPointerRef.current) releaseStart();
              }}
              onPointerCancel={releaseStart}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
                  e.preventDefault();
                  pressStart();
                }
              }}
              onKeyUp={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  releaseStart();
                }
              }}
              onBlur={releaseStart}
              onClick={handleStartClickFallback}
              aria-pressed={startPressed}
              aria-label="دکمه لحظه‌ای استارت موتور I0.0"
              className={`inline-flex min-h-[38px] select-none touch-manipulation items-center gap-2 rounded border px-3 py-1.5 text-[11px] font-medium whitespace-nowrap shrink-0 transition-[background-color,border-color,color,transform] duration-100 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)] ${
                startPressed
                  ? 'border-[var(--blue-link)] bg-[var(--blue-primary)] text-[var(--text-on-blue)]'
                  : 'border-[var(--border-card)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--blue-link)]/60 hover:text-[var(--blue-link)]'
              }`}
            >
              <span>استارت</span>
              <span dir="ltr" className="font-mono text-[10px] opacity-85">
                I0.0
              </span>
            </button>

            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                stopPointerRef.current = true;
                pressStop();
              }}
              onPointerUp={releaseStop}
              onPointerLeave={() => {
                if (stopPressed && stopPointerRef.current) releaseStop();
              }}
              onPointerCancel={releaseStop}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
                  e.preventDefault();
                  pressStop();
                }
              }}
              onKeyUp={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  releaseStop();
                }
              }}
              onBlur={releaseStop}
              onClick={handleStopClickFallback}
              aria-pressed={stopPressed}
              aria-label="دکمه لحظه‌ای استاپ موتور I0.1"
              className={`inline-flex min-h-[38px] select-none touch-manipulation items-center gap-2 rounded border px-3 py-1.5 text-[11px] font-medium whitespace-nowrap shrink-0 transition-[background-color,border-color,color,transform] duration-100 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)] ${
                stopPressed
                  ? 'border-[var(--text-primary)] bg-[var(--bg-card-hover)] text-[var(--text-primary)]'
                  : 'border-[var(--border-card)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span>استاپ</span>
              <span dir="ltr" className="font-mono text-[10px] opacity-85">
                I0.1
              </span>
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSimpleI00((prev) => !prev)}
              aria-pressed={simpleI00}
              dir="ltr"
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)] ${
                simpleI00
                  ? 'border-[var(--blue-link)] bg-[var(--blue-tint)] text-[var(--blue-link)]'
                  : 'border-[var(--border-card)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  simpleI00 ? 'bg-[var(--blue-link)]' : 'bg-[var(--text-muted)]'
                }`}
              />
              <span>I0.0</span>
            </button>

            <button
              type="button"
              onClick={() => setSimpleI01((prev) => !prev)}
              aria-pressed={simpleI01}
              dir="ltr"
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)] ${
                simpleI01
                  ? 'border-[var(--blue-link)] bg-[var(--blue-tint)] text-[var(--blue-link)]'
                  : 'border-[var(--border-card)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  simpleI01 ? 'bg-[var(--blue-link)]' : 'bg-[var(--text-muted)]'
                }`}
              />
              <span>I0.1</span>
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={handleReset}
          aria-label="بازنشانی مدار لدر"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[var(--border-card)] bg-[var(--bg-canvas)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[var(--border-card-hover)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>بازنشانی</span>
        </button>
      </div>

      {/* Interactive SVG Ladder Schematic Panel */}
      <div
        id="ladder-circuit-panel"
        role="tabpanel"
        aria-labelledby={mode === 'latch' ? 'ladder-tab-latch' : 'ladder-tab-simple'}
        className="mt-3 w-full overflow-hidden"
        dir="ltr"
      >
        {mode === 'latch' ? (
          <svg
            viewBox="0 0 420 176"
            className="h-auto w-full select-none"
            role="group"
            aria-label="شماتیک مدار خودنگهدار موتور با استارت I0.0، استاپ I0.1 و کنتاکت خودنگهدار Q0.0"
            onPointerMove={handleSvgPointerMove}
            onPointerLeave={handleSvgPointerLeave}
          >
            {/* Left & Right Power Rails */}
            <line
              x1="24"
              y1="14"
              x2="24"
              y2="164"
              stroke="var(--blue-link)"
              strokeWidth="2.2"
              opacity="0.88"
            />
            <line x1="396" y1="14" x2="396" y2="164" stroke="var(--border-card)" strokeWidth="2" />

            {/* RUNG 1: [ I0.0 Start ] OR [ Q0.0 Latch ] -> [ / I0.1 Stop ] -> ( Q0.0 Motor ) */}
            {/* Base Wires */}
            <path d="M24 44 H78" stroke="var(--blue-link)" strokeWidth="2" fill="none" opacity="0.5" />
            <path
              d="M112 44 H184 M218 44 H311 M341 44 H396"
              stroke="var(--border-card)"
              strokeWidth="1.75"
              fill="none"
            />
            <path
              d="M24 96 H78 M112 96 H150 V44"
              stroke="var(--border-card)"
              strokeWidth="1.75"
              fill="none"
            />

            {/* Energized Flow: Start branch (when I0.0 pushbutton is held) */}
            {startPressed && (
              <path
                d="M24 44 H78 M112 44 H150"
                stroke="var(--blue-link)"
                strokeWidth="2.4"
                fill="none"
                className="ladder-flow-active"
              />
            )}

            {/* Energized Flow: Latch parallel branch (when motor Q0.0 is running) */}
            {motorRunning && (
              <path
                d="M24 96 H78 M112 96 H150 V44"
                stroke="var(--blue-link)"
                strokeWidth="2.4"
                fill="none"
                className="ladder-flow-active"
              />
            )}

            {/* Energized Flow: Junction to Stop NC */}
            {latchBranchActive && (
              <path
                d="M150 44 H184"
                stroke="var(--blue-link)"
                strokeWidth="2.4"
                fill="none"
                className="ladder-flow-active"
              />
            )}

            {/* Energized Flow: Through NC I0.1 to Motor Coil Q0.0 & Right Rail */}
            {motorRunning && !stopPressed && (
              <path
                d="M218 44 H311 M341 44 H396"
                stroke="var(--blue-link)"
                strokeWidth="2.4"
                fill="none"
                className="ladder-flow-active"
              />
            )}

            {/* Interactive SVG Momentary Start Contact (I0.0 NO) */}
            <g
              role="button"
              tabIndex={0}
              aria-pressed={startPressed}
              aria-label="کنتاکت استارت لحظه‌ای I0.0"
              onPointerDown={(e) => {
                e.preventDefault();
                startPointerRef.current = true;
                pressStart();
              }}
              onPointerUp={releaseStart}
              onPointerLeave={() => {
                if (startPressed && startPointerRef.current) releaseStart();
              }}
              onPointerCancel={releaseStart}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
                  e.preventDefault();
                  pressStart();
                }
              }}
              onKeyUp={(e) => {
                if (e.key === 'Enter' || e.key === ' ') releaseStart();
              }}
              onBlur={releaseStart}
              onClick={handleStartClickFallback}
              className="cursor-pointer touch-manipulation outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--blue-primary)]"
            >
              <rect x="70" y="14" width="50" height="48" fill="transparent" />
              <rect
                x="78"
                y="30"
                width="34"
                height="28"
                rx="4"
                fill={
                  startPressed
                    ? 'var(--ladder-fill-strong)'
                    : startHovered
                      ? 'var(--ladder-fill-soft)'
                      : 'var(--ladder-fill-idle)'
                }
                stroke={startPressed || startHovered ? 'var(--blue-link)' : 'var(--border-card-hover)'}
                strokeWidth="1.5"
              />
              <line
                x1="89"
                y1="35"
                x2="89"
                y2="53"
                stroke={startPressed || startHovered ? 'var(--blue-link)' : 'var(--text-secondary)'}
                strokeWidth="1.85"
              />
              <line
                x1="101"
                y1="35"
                x2="101"
                y2="53"
                stroke={startPressed || startHovered ? 'var(--blue-link)' : 'var(--text-secondary)'}
                strokeWidth="1.85"
              />
              <text
                x="95"
                y="22"
                textAnchor="middle"
                fill={startPressed || startHovered ? 'var(--blue-link)' : 'var(--text-secondary)'}
                fontSize="9.5"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                I0.0 START
              </text>
            </g>

            {/* Latch Contact (Q0.0 NO in parallel branch) */}
            <g>
              <rect
                x="78"
                y="82"
                width="34"
                height="28"
                rx="4"
                fill={
                  motorRunning
                    ? 'var(--ladder-fill-mid)'
                    : latchHovered
                      ? 'var(--ladder-fill-soft)'
                      : 'var(--ladder-fill-idle-soft)'
                }
                stroke={motorRunning || latchHovered ? 'var(--blue-link)' : 'var(--border-card)'}
                strokeWidth="1.5"
              />
              <line
                x1="89"
                y1="87"
                x2="89"
                y2="105"
                stroke={motorRunning || latchHovered ? 'var(--blue-link)' : 'var(--text-muted)'}
                strokeWidth="1.8"
              />
              <line
                x1="101"
                y1="87"
                x2="101"
                y2="105"
                stroke={motorRunning || latchHovered ? 'var(--blue-link)' : 'var(--text-muted)'}
                strokeWidth="1.8"
              />
              <text
                x="95"
                y="76"
                textAnchor="middle"
                fill={motorRunning || latchHovered ? 'var(--blue-link)' : 'var(--text-muted)'}
                fontSize="9.5"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                Q0.0 LATCH
              </text>
            </g>

            {/* Interactive SVG Momentary Stop Contact (I0.1 Normally Closed / |/| ) */}
            <g
              role="button"
              tabIndex={0}
              aria-pressed={stopPressed}
              aria-label="کنتاکت استاپ لحظه‌ای I0.1"
              onPointerDown={(e) => {
                e.preventDefault();
                stopPointerRef.current = true;
                pressStop();
              }}
              onPointerUp={releaseStop}
              onPointerLeave={() => {
                if (stopPressed && stopPointerRef.current) releaseStop();
              }}
              onPointerCancel={releaseStop}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
                  e.preventDefault();
                  pressStop();
                }
              }}
              onKeyUp={(e) => {
                if (e.key === 'Enter' || e.key === ' ') releaseStop();
              }}
              onBlur={releaseStop}
              onClick={handleStopClickFallback}
              className="cursor-pointer touch-manipulation outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--blue-primary)]"
            >
              <rect x="176" y="14" width="50" height="48" fill="transparent" />
              <rect
                x="184"
                y="30"
                width="34"
                height="28"
                rx="4"
                fill={
                  stopPressed
                    ? 'var(--ladder-hover-fill)'
                    : stopHovered
                      ? 'var(--ladder-fill-soft)'
                      : motorRunning
                        ? 'var(--ladder-fill-mid)'
                        : 'var(--ladder-fill-idle)'
                }
                stroke={
                  stopPressed
                    ? 'var(--text-primary)'
                    : stopHovered || motorRunning
                      ? 'var(--blue-link)'
                      : 'var(--border-card-hover)'
                }
                strokeWidth="1.5"
              />
              <line
                x1="195"
                y1="35"
                x2="195"
                y2="53"
                stroke={
                  stopPressed
                    ? 'var(--text-primary)'
                    : stopHovered || motorRunning
                      ? 'var(--blue-link)'
                      : 'var(--text-secondary)'
                }
                strokeWidth="1.85"
              />
              <line
                x1="207"
                y1="35"
                x2="207"
                y2="53"
                stroke={
                  stopPressed
                    ? 'var(--text-primary)'
                    : stopHovered || motorRunning
                      ? 'var(--blue-link)'
                      : 'var(--text-secondary)'
                }
                strokeWidth="1.85"
              />
              {/* NC Diagonal Slash (fades when Stop is pressed & opened) */}
              <line
                x1="192"
                y1="52"
                x2="210"
                y2="36"
                stroke={
                  stopPressed
                    ? 'var(--text-muted)'
                    : stopHovered || motorRunning
                      ? 'var(--blue-link)'
                      : 'var(--text-secondary)'
                }
                strokeWidth="1.55"
                strokeDasharray={stopPressed ? '2 2' : undefined}
              />
              <text
                x="201"
                y="22"
                textAnchor="middle"
                fill={
                  stopPressed
                    ? 'var(--text-primary)'
                    : stopHovered || motorRunning
                      ? 'var(--blue-link)'
                      : 'var(--text-secondary)'
                }
                fontSize="9.5"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                I0.1 STOP
              </text>
            </g>

            {/* Motor Output Coil: Q0.0 */}
            <g>
              <circle
                cx="326"
                cy="44"
                r="15"
                fill={motorRunning ? 'var(--ladder-fill-strong)' : 'transparent'}
                stroke={motorRunning ? 'var(--blue-link)' : 'var(--border-card-hover)'}
                strokeWidth="1.6"
              />
              <path
                d="M319 35 C315 39 315 49 319 53 M333 35 C337 39 337 49 333 53"
                stroke={motorRunning ? 'var(--text-on-blue)' : 'var(--text-secondary)'}
                strokeWidth="1.6"
                fill="none"
              />
              <text
                x="326"
                y="22"
                textAnchor="middle"
                fill={motorRunning ? 'var(--blue-link)' : 'var(--text-muted)'}
                fontSize="9.5"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                Q0.0 MOTOR
              </text>
            </g>

            {/* RUNG 2: [ Q0.0 ] -> ( Q0.1 RUN ) */}
            <path d="M24 146 H78" stroke="var(--blue-link)" strokeWidth="2" fill="none" opacity="0.45" />
            <path
              d="M112 146 H311 M341 146 H396"
              stroke="var(--border-card)"
              strokeWidth="1.75"
              fill="none"
            />

            {motorRunning && (
              <>
                <path
                  d="M24 146 H78"
                  stroke="var(--blue-link)"
                  strokeWidth="2.3"
                  fill="none"
                  className="ladder-flow-active-delayed"
                />
                <path
                  d="M112 146 H311 M341 146 H396"
                  stroke="var(--blue-link)"
                  strokeWidth="2.3"
                  fill="none"
                  className="ladder-flow-active-delayed"
                />
              </>
            )}

            <g>
              <rect
                x="78"
                y="133"
                width="34"
                height="26"
                rx="4"
                fill={motorRunning ? 'var(--ladder-fill-mid)' : 'transparent'}
                stroke={motorRunning ? 'var(--blue-link)' : 'var(--border-card)'}
                strokeWidth="1.5"
              />
              <line
                x1="89"
                y1="138"
                x2="89"
                y2="154"
                stroke={motorRunning ? 'var(--blue-link)' : 'var(--text-muted)'}
                strokeWidth="1.8"
              />
              <line
                x1="101"
                y1="138"
                x2="101"
                y2="154"
                stroke={motorRunning ? 'var(--blue-link)' : 'var(--text-muted)'}
                strokeWidth="1.8"
              />
              <text
                x="95"
                y="126"
                textAnchor="middle"
                fill={motorRunning ? 'var(--blue-link)' : 'var(--text-muted)'}
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
              >
                Q0.0
              </text>
            </g>

            <g>
              <circle
                cx="326"
                cy="146"
                r="14"
                fill={motorRunning ? 'var(--ladder-fill-strong)' : 'transparent'}
                stroke={motorRunning ? 'var(--blue-link)' : 'var(--border-card)'}
                strokeWidth="1.6"
              />
              <path
                d="M320 138 C316 142 316 150 320 154 M332 138 C336 142 336 150 332 154"
                stroke={motorRunning ? 'var(--text-on-blue)' : 'var(--text-muted)'}
                strokeWidth="1.6"
                fill="none"
              />
              <text
                x="326"
                y="126"
                textAnchor="middle"
                fill={motorRunning ? 'var(--blue-link)' : 'var(--text-muted)'}
                fontSize="9.5"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                Q0.1 RUN
              </text>
            </g>

            {/* Mouse-responsive current pulse bead traveling along energized path */}
            {pulseVisible && (
              <g
                className="pointer-events-none motion-reduce:hidden transition-[transform] duration-75 ease-out"
                transform={`translate(${pulseX.toFixed(1)}, ${pulseY})`}
              >
                <circle r="7.5" fill="var(--blue-link)" opacity="0.22" />
                <circle r="3.2" fill="var(--blue-link)" opacity="0.95" />
                <line x1="-7" y1="0" x2="7" y2="0" stroke="var(--blue-link)" strokeWidth="1.6" opacity="0.65" />
              </g>
            )}
          </svg>
        ) : (
          <svg
            viewBox="0 0 420 176"
            className="h-auto w-full select-none"
            role="group"
            aria-label="شماتیک تعاملی دو پله مدار لدر ساده؛ برای تغییر وضعیت روی I0.0 و I0.1 کلیک کنید"
            onPointerMove={handleSvgPointerMove}
            onPointerLeave={handleSvgPointerLeave}
          >
            {/* Left & Right Power Rails */}
            <line
              x1="24"
              y1="14"
              x2="24"
              y2="164"
              stroke="var(--blue-link)"
              strokeWidth="2.2"
              opacity="0.88"
            />
            <line x1="396" y1="14" x2="396" y2="164" stroke="var(--border-card)" strokeWidth="2" />

            {/* RUNG 1: [ I0.0 ] -- [ I0.1 ] -- ( Q0.0 ) */}
            <path d="M24 52 H82" stroke="var(--blue-link)" strokeWidth="2" fill="none" opacity="0.55" />
            {simpleI00 && (
              <path
                d="M24 52 H82"
                stroke="var(--blue-link)"
                strokeWidth="2.4"
                fill="none"
                className="ladder-flow-active"
              />
            )}

            <path d="M114 52 H182" stroke="var(--border-card)" strokeWidth="1.75" fill="none" />
            {simpleI00 && (
              <path
                d="M114 52 H182"
                stroke="var(--blue-link)"
                strokeWidth="2.4"
                fill="none"
                className="ladder-flow-active"
              />
            )}

            <path
              d="M214 52 H316 M350 52 H396"
              stroke="var(--border-card)"
              strokeWidth="1.75"
              fill="none"
            />
            {simpleQ00Active && (
              <path
                d="M214 52 H316 M350 52 H396"
                stroke="var(--blue-link)"
                strokeWidth="2.4"
                fill="none"
                className="ladder-flow-active"
              />
            )}

            {/* Clickable Contact 1: NO I0.0 */}
            <g
              role="button"
              tabIndex={0}
              aria-pressed={simpleI00}
              aria-label={
                simpleI00
                  ? 'کنتاکت I0.0 روشن است؛ برای خاموش کردن کلیک کنید'
                  : 'کنتاکت I0.0 خاموش است؛ برای روشن کردن کلیک کنید'
              }
              onClick={() => setSimpleI00((prev) => !prev)}
              onKeyDown={(e) => handleSimpleSvgKeyDown(e, () => setSimpleI00((prev) => !prev))}
              className="cursor-pointer outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--blue-primary)]"
            >
              <rect x="74" y="20" width="48" height="52" fill="transparent" />
              <rect
                x="82"
                y="38"
                width="32"
                height="28"
                rx="4"
                fill={
                  simpleI00
                    ? 'var(--ladder-fill-mid)'
                    : simpleI00Hovered
                      ? 'var(--ladder-fill-soft)'
                      : 'var(--ladder-fill-idle)'
                }
                stroke={simpleI00 || simpleI00Hovered ? 'var(--blue-link)' : 'var(--border-card-hover)'}
                strokeWidth="1.5"
              />
              <line
                x1="92"
                y1="43"
                x2="92"
                y2="61"
                stroke={simpleI00 || simpleI00Hovered ? 'var(--blue-link)' : 'var(--text-secondary)'}
                strokeWidth="1.85"
              />
              <line
                x1="104"
                y1="43"
                x2="104"
                y2="61"
                stroke={simpleI00 || simpleI00Hovered ? 'var(--blue-link)' : 'var(--text-secondary)'}
                strokeWidth="1.85"
              />
              <text
                x="98"
                y="28"
                textAnchor="middle"
                fill={simpleI00 || simpleI00Hovered ? 'var(--blue-link)' : 'var(--text-secondary)'}
                fontSize="10"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                I0.0
              </text>
            </g>

            {/* Clickable Contact 2: NO I0.1 */}
            <g
              role="button"
              tabIndex={0}
              aria-pressed={simpleI01}
              aria-label={
                simpleI01
                  ? 'کنتاکت I0.1 روشن است؛ برای خاموش کردن کلیک کنید'
                  : 'کنتاکت I0.1 خاموش است؛ برای روشن کردن کلیک کنید'
              }
              onClick={() => setSimpleI01((prev) => !prev)}
              onKeyDown={(e) => handleSimpleSvgKeyDown(e, () => setSimpleI01((prev) => !prev))}
              className="cursor-pointer outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--blue-primary)]"
            >
              <rect x="174" y="20" width="48" height="52" fill="transparent" />
              <rect
                x="182"
                y="38"
                width="32"
                height="28"
                rx="4"
                fill={
                  simpleI01
                    ? 'var(--ladder-fill-mid)'
                    : simpleI01Hovered
                      ? 'var(--ladder-fill-soft)'
                      : 'var(--ladder-fill-idle)'
                }
                stroke={simpleI01 || simpleI01Hovered ? 'var(--blue-link)' : 'var(--border-card-hover)'}
                strokeWidth="1.5"
              />
              <line
                x1="192"
                y1="43"
                x2="192"
                y2="61"
                stroke={simpleI01 || simpleI01Hovered ? 'var(--blue-link)' : 'var(--text-secondary)'}
                strokeWidth="1.85"
              />
              <line
                x1="204"
                y1="43"
                x2="204"
                y2="61"
                stroke={simpleI01 || simpleI01Hovered ? 'var(--blue-link)' : 'var(--text-secondary)'}
                strokeWidth="1.85"
              />
              <text
                x="198"
                y="28"
                textAnchor="middle"
                fill={simpleI01 || simpleI01Hovered ? 'var(--blue-link)' : 'var(--text-secondary)'}
                fontSize="10"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                I0.1
              </text>
            </g>

            {/* Output Coil 1: Q0.0 */}
            <g>
              <circle
                cx="333"
                cy="52"
                r="15"
                fill={simpleQ00Active ? 'var(--ladder-fill-strong)' : 'transparent'}
                stroke={simpleQ00Active ? 'var(--blue-link)' : 'var(--border-card-hover)'}
                strokeWidth="1.6"
              />
              <path
                d="M326 43 C322 47 322 57 326 61 M340 43 C344 47 344 57 340 61"
                stroke={simpleQ00Active ? 'var(--text-on-blue)' : 'var(--text-secondary)'}
                strokeWidth="1.6"
                fill="none"
              />
              <text
                x="333"
                y="28"
                textAnchor="middle"
                fill={simpleQ00Active ? 'var(--blue-link)' : 'var(--text-muted)'}
                fontSize="10"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                Q0.0
              </text>
            </g>

            {/* RUNG 2: [ Q0.0 ] -- ( Q0.1 ) */}
            <path d="M24 128 H124" stroke="var(--blue-link)" strokeWidth="2" fill="none" opacity="0.55" />
            <path
              d="M156 128 H316 M350 128 H396"
              stroke="var(--border-card)"
              strokeWidth="1.75"
              fill="none"
            />

            {simpleQ00Active && (
              <>
                <path
                  d="M24 128 H124"
                  stroke="var(--blue-link)"
                  strokeWidth="2.4"
                  fill="none"
                  className="ladder-flow-active-delayed"
                />
                <path
                  d="M156 128 H316 M350 128 H396"
                  stroke="var(--blue-link)"
                  strokeWidth="2.4"
                  fill="none"
                  className="ladder-flow-active-delayed"
                />
              </>
            )}

            <g>
              <rect
                x="124"
                y="114"
                width="32"
                height="28"
                rx="4"
                fill={simpleQ00Active ? 'var(--ladder-fill-mid)' : 'transparent'}
                stroke={simpleQ00Active ? 'var(--blue-link)' : 'var(--border-card)'}
                strokeWidth="1.5"
              />
              <line
                x1="134"
                y1="119"
                x2="134"
                y2="137"
                stroke={simpleQ00Active ? 'var(--blue-link)' : 'var(--text-muted)'}
                strokeWidth="1.8"
              />
              <line
                x1="146"
                y1="119"
                x2="146"
                y2="137"
                stroke={simpleQ00Active ? 'var(--blue-link)' : 'var(--text-muted)'}
                strokeWidth="1.8"
              />
              <text
                x="140"
                y="104"
                textAnchor="middle"
                fill={simpleQ00Active ? 'var(--blue-link)' : 'var(--text-muted)'}
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                Q0.0
              </text>
            </g>

            <g>
              <circle
                cx="333"
                cy="128"
                r="15"
                fill={simpleQ00Active ? 'var(--ladder-fill-strong)' : 'transparent'}
                stroke={simpleQ00Active ? 'var(--blue-link)' : 'var(--border-card)'}
                strokeWidth="1.6"
              />
              <path
                d="M326 119 C322 123 322 133 326 137 M340 119 C344 123 344 133 340 137"
                stroke={simpleQ00Active ? 'var(--text-on-blue)' : 'var(--text-muted)'}
                strokeWidth="1.6"
                fill="none"
              />
              <text
                x="333"
                y="104"
                textAnchor="middle"
                fill={simpleQ00Active ? 'var(--blue-link)' : 'var(--text-muted)'}
                fontSize="10"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                Q0.1
              </text>
            </g>

            {/* Mouse-responsive current pulse bead traveling along energized path */}
            {pulseVisible && (
              <g
                className="pointer-events-none motion-reduce:hidden transition-[transform] duration-75 ease-out"
                transform={`translate(${pulseX.toFixed(1)}, ${pulseY})`}
              >
                <circle r="7.5" fill="var(--blue-link)" opacity="0.22" />
                <circle r="3.2" fill="var(--blue-link)" opacity="0.95" />
                <line x1="-7" y1="0" x2="7" y2="0" stroke="var(--blue-link)" strokeWidth="1.6" opacity="0.65" />
              </g>
            )}
          </svg>
        )}
      </div>

      {/* Motor Status & Clear Persian Explanation */}
      <div
        aria-live="polite"
        className="mt-3 flex flex-col gap-2 border-t border-[var(--border-hairline)] pt-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-3"
      >
        <span
          className={`leading-6 ${
            isOutputActive ? 'font-medium text-[var(--blue-link)]' : 'text-[var(--text-secondary)]'
          }`}
        >
          {mode === 'latch' ? latchStatusText : simpleStatusText}
        </span>

        <span
          className={`shrink-0 font-display text-[11px] font-semibold ${
            isOutputActive ? 'text-[var(--blue-link)]' : 'text-[var(--text-muted)]'
          }`}
        >
          {mode === 'latch'
            ? motorRunning
              ? 'وضعیت موتور: روشن (خودنگهدار)'
              : 'وضعیت موتور: خاموش'
            : simpleQ00Active
              ? 'وضعیت خروجی: روشن'
              : 'وضعیت خروجی: خاموش'}
        </span>
      </div>
    </div>
  );
}
