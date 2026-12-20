import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  ArrowLeft,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  Waves,
  Sun,
  Moon,
  Leaf,
  Sparkles,
  RefreshCw,
} from 'lucide-react';
import type { ScreenId } from '../types';

interface PadItem {
  id: number;
  label: string;
  keyHint: string;
  freq: number;
  icon: React.ComponentType<{ className?: string }>;
  baseStyle: string;
  activeStyle: string;
}

const PADS: PadItem[] = [
  {
    id: 0,
    label: 'River Teal',
    keyHint: '1',
    freq: 329.63, // E4
    icon: Waves,
    baseStyle: 'bg-teal-700 text-white border-teal-800',
    activeStyle: 'bg-teal-500 text-white border-white ring-4 ring-teal-500/45 scale-[1.03]',
  },
  {
    id: 1,
    label: 'Warm Sun',
    keyHint: '2',
    freq: 392.0, // G4
    icon: Sun,
    baseStyle: 'bg-coral-500 text-white border-coral-600',
    activeStyle: 'bg-coral-100 text-navy-900 border-coral-600 ring-4 ring-coral-500/45 scale-[1.03]',
  },
  {
    id: 2,
    label: 'Evening Lavender',
    keyHint: '3',
    freq: 440.0, // A4
    icon: Moon,
    baseStyle: 'bg-lavender-500 text-white border-lavender-700',
    activeStyle: 'bg-lavender-100 text-navy-900 border-lavender-700 ring-4 ring-lavender-500/45 scale-[1.03]',
  },
  {
    id: 3,
    label: 'Garden Sage',
    keyHint: '4',
    freq: 523.25, // C5
    icon: Leaf,
    baseStyle: 'bg-sage-700 text-white border-navy-900/20',
    activeStyle: 'bg-sage-200 text-navy-900 border-sage-700 ring-4 ring-sage-700/40 scale-[1.03]',
  },
];

interface SequenceChallengeProps {
  onNavigate: (screen: ScreenId) => void;
  onLogCompletion: (summary: string, minutes: number) => void;
}

export default function SequenceChallengeGame({
  onNavigate,
  onLogCompletion,
}: SequenceChallengeProps) {
  const [sequence, setSequence] = useState<number[]>([]);
  const [userIndex, setUserIndex] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'showing' | 'listening' | 'paused'>('idle');
  const [activePad, setActivePad] = useState<number | null>(null);
  const [bestLevel, setBestLevel] = useState(4);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [statusMessage, setStatusMessage] = useState(
    'Press Start Sequence to watch a calm pattern, then repeat it at your own pace.'
  );
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timeoutsRef = useRef<number[]>([]);

  const clearTimers = () => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const playTone = useCallback(
    (freq: number) => {
      if (!soundEnabled) return;
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.42);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.45);
      } catch {
        // Audio context blocked or unavailable; visual cues remain fully functional
      }
    },
    [soundEnabled]
  );

  const demonstrateSequence = useCallback(
    (seq: number[]) => {
      clearTimers();
      setPhase('showing');
      setUserIndex(0);
      setStatusMessage(`Watch closely — ${seq.length} gentle ${seq.length === 1 ? 'step' : 'steps'}...`);

      seq.forEach((padId, idx) => {
        const startAt = 500 + idx * 900;
        const t1 = window.setTimeout(() => {
          setActivePad(padId);
          playTone(PADS[padId].freq);
        }, startAt);
        const t2 = window.setTimeout(() => {
          setActivePad(null);
        }, startAt + 520);
        timeoutsRef.current.push(t1, t2);
      });

      const finishTimer = window.setTimeout(() => {
        setPhase('listening');
        setStatusMessage('Your turn! Tap the tiles (or press keys 1–4) in the same calm order.');
      }, 500 + seq.length * 900 + 180);
      timeoutsRef.current.push(finishTimer);
    },
    [playTone]
  );

  const startFresh = () => {
    const first = Math.floor(Math.random() * 4);
    const initial = [first];
    setSequence(initial);
    demonstrateSequence(initial);
  };

  const handlePadPress = useCallback(
    (padId: number) => {
      if (phase !== 'listening') return;
      setActivePad(padId);
      playTone(PADS[padId].freq);
      const clearHighlight = window.setTimeout(() => setActivePad(null), 280);
      timeoutsRef.current.push(clearHighlight);

      if (sequence[userIndex] === padId) {
        const nextIdx = userIndex + 1;
        if (nextIdx === sequence.length) {
          const reached = sequence.length;
          setBestLevel((prev) => Math.max(prev, reached));
          setStatusMessage(`Lovely! You completed Step ${reached}. Preparing the next gentle note...`);
          setPhase('showing');
          if (reached >= 3) {
            onLogCompletion(`Completed Sequence Challenge level ${reached}`, Math.max(2, reached));
          }
          const nextSeq = [...sequence, Math.floor(Math.random() * 4)];
          setSequence(nextSeq);
          const nextTimer = window.setTimeout(() => demonstrateSequence(nextSeq), 1050);
          timeoutsRef.current.push(nextTimer);
        } else {
          setUserIndex(nextIdx);
          setStatusMessage(`Great — ${sequence.length - nextIdx} more ${sequence.length - nextIdx === 1 ? 'step' : 'steps'} to go.`);
        }
      } else {
        setPhase('paused');
        setStatusMessage(
          'That was a different tile—no rush at all. You can replay this same pattern or start fresh.'
        );
      }
    },
    [phase, playTone, sequence, userIndex, demonstrateSequence, onLogCompletion]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase !== 'listening') return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        handlePadPress(Number(e.key) - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, handlePadPress]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('games-library')}
            className="min-h-12 px-4 rounded-2xl bg-white border border-ivory-300 hover:bg-ivory-50 text-navy-800 font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Games</span>
          </button>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900">
              Sequence Challenge
            </h1>
            <p className="text-sm sm:text-base text-navy-600">Harmonic Pattern Recall</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSoundEnabled((v) => !v)}
            className="min-h-12 px-4 rounded-2xl bg-white border border-ivory-300 hover:bg-ivory-50 text-navy-800 font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-teal-700" />
                <span>Soft Chimes: On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-navy-500" />
                <span>Muted</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={startFresh}
            className="min-h-12 px-5 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            {phase === 'idle' ? <Play className="w-4 h-4 fill-current" /> : <RotateCcw className="w-4 h-4" />}
            <span>{phase === 'idle' ? 'Start Sequence' : 'New Round'}</span>
          </button>
        </div>
      </div>

      {/* Metrics & Replay Bar */}
      <div className="bg-white rounded-3xl border border-ivory-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-navy-500">Current Level</div>
            <div className="font-display text-2xl font-extrabold text-teal-700">
              {sequence.length || 'Ready'}
            </div>
          </div>
          <div className="w-px h-9 bg-ivory-200" />
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-navy-500">
              Personal Best (Demo)
            </div>
            <div className="font-display text-2xl font-extrabold text-navy-900">
              Level {bestLevel}
            </div>
          </div>
        </div>

        <button
          type="button"
          disabled={sequence.length === 0 || phase === 'showing'}
          onClick={() => demonstrateSequence(sequence)}
          className="min-h-12 px-5 rounded-2xl bg-lavender-50 hover:bg-lavender-100 border border-lavender-100 text-lavender-700 font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Replay This Pattern</span>
        </button>
      </div>

      {/* Accessible Status */}
      <div
        role="status"
        aria-live="polite"
        className={`rounded-2xl border px-5 py-4 text-base font-medium flex items-center gap-3 ${
          phase === 'paused'
            ? 'bg-coral-50 border-coral-100 text-coral-600'
            : 'bg-lavender-50 border-lavender-100 text-lavender-700'
        }`}
      >
        <Sparkles className="w-5 h-5 shrink-0" />
        <span>{statusMessage}</span>
      </div>

      {/* 4 Large High-Contrast Nature Pads */}
      <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-2xl mx-auto pt-2">
        {PADS.map((pad) => {
          const Icon = pad.icon;
          const isLit = activePad === pad.id;
          return (
            <button
              key={pad.id}
              type="button"
              disabled={phase !== 'listening'}
              onClick={() => handlePadPress(pad.id)}
              aria-label={`${pad.label}, keyboard key ${pad.keyHint}`}
              className={`min-h-40 sm:min-h-48 rounded-[2rem] border-2 p-6 flex flex-col items-center justify-center gap-3 shadow-md transition-all cursor-pointer disabled:cursor-default ${
                isLit ? pad.activeStyle : pad.baseStyle
              } ${phase === 'listening' ? 'hover:brightness-105' : 'opacity-95'}`}
            >
              <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center">
                <Icon className="w-8 h-8" />
              </div>
              <div className="font-display font-bold text-lg sm:text-xl">{pad.label}</div>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-black/15">
                Key {pad.keyHint}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
