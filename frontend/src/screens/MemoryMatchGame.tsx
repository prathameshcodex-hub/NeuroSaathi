import React, { useState, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  RotateCcw,
  Lightbulb,
  Sun,
  Flower2,
  Coffee,
  BookOpen,
  Music,
  Feather,
  Leaf,
  Compass,
  CheckCircle2,
  Sparkles,
  Clock,
} from 'lucide-react';
import { Modal } from '../components/ui/Primitives';
import type { ScreenId } from '../types';

interface CardSymbol {
  key: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  tint: string;
  iconColor: string;
}

const SYMBOLS: CardSymbol[] = [
  { key: 'sun', label: 'Morning Sun', icon: Sun, tint: 'bg-coral-50 border-coral-100', iconColor: 'text-coral-600' },
  { key: 'flower', label: 'Marigold', icon: Flower2, tint: 'bg-lavender-50 border-lavender-100', iconColor: 'text-lavender-700' },
  { key: 'chai', label: 'Warm Chai', icon: Coffee, tint: 'bg-ivory-200/60 border-ivory-300', iconColor: 'text-navy-800' },
  { key: 'book', label: 'Storybook', icon: BookOpen, tint: 'bg-sage-100 border-sage-200', iconColor: 'text-teal-800' },
  { key: 'music', label: 'Melody', icon: Music, tint: 'bg-teal-50 border-teal-100', iconColor: 'text-teal-700' },
  { key: 'feather', label: 'Calm Feather', icon: Feather, tint: 'bg-lavender-50 border-lavender-100', iconColor: 'text-lavender-700' },
  { key: 'leaf', label: 'Garden Leaf', icon: Leaf, tint: 'bg-sage-100 border-sage-200', iconColor: 'text-sage-700' },
  { key: 'compass', label: 'Compass', icon: Compass, tint: 'bg-coral-50 border-coral-100', iconColor: 'text-coral-600' },
];

interface CardState {
  uid: string;
  symbolKey: string;
  matched: boolean;
}

type Difficulty = 'gentle' | 'balanced' | 'challenge';

const DIFFICULTY_CONFIG: Record<Difficulty, { pairs: number; label: string; cols: string }> = {
  gentle: { pairs: 3, label: 'Gentle (6 cards)', cols: 'grid-cols-2 sm:grid-cols-3' },
  balanced: { pairs: 6, label: 'Balanced (12 cards)', cols: 'grid-cols-3 sm:grid-cols-4' },
  challenge: { pairs: 8, label: 'Challenge (16 cards)', cols: 'grid-cols-4' },
};

function buildDeck(pairs: number): CardState[] {
  const chosen = SYMBOLS.slice(0, pairs);
  const doubled = [...chosen, ...chosen].map((sym, idx) => ({
    uid: `${sym.key}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
    symbolKey: sym.key,
    matched: false,
  }));
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

interface MemoryMatchGameProps {
  onNavigate: (screen: ScreenId) => void;
  onLogCompletion: (summary: string, minutes: number) => void;
}

export default function MemoryMatchGame({
  onNavigate,
  onLogCompletion,
}: MemoryMatchGameProps) {
  const [difficulty, setDifficulty] = useState<Difficulty>('balanced');
  const [cards, setCards] = useState<CardState[]>(() => buildDeck(DIFFICULTY_CONFIG.balanced.pairs));
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [hintIds, setHintIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [untimedMode, setUntimedMode] = useState(true);
  const [isChecking, setIsChecking] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [encouragement, setEncouragement] = useState(
    'Take your time. Tap any two cards to discover matching botanical pairs.'
  );

  const matchedPairs = cards.filter((c) => c.matched).length / 2;
  const totalPairs = DIFFICULTY_CONFIG[difficulty].pairs;

  const resetGame = useCallback((nextDiff: Difficulty) => {
    setDifficulty(nextDiff);
    setCards(buildDeck(DIFFICULTY_CONFIG[nextDiff].pairs));
    setFlippedIds([]);
    setHintIds([]);
    setMoves(0);
    setSeconds(0);
    setIsChecking(false);
    setCompleted(false);
    setEncouragement('Fresh cards are ready. Move at your own comfortable pace.');
  }, []);

  useEffect(() => {
    if (completed || untimedMode) return;
    const timer = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [completed, untimedMode]);

  const handleFlip = (card: CardState) => {
    if (isChecking || card.matched || flippedIds.includes(card.uid) || completed) return;

    const nextFlipped = [...flippedIds, card.uid];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      setIsChecking(true);
      const [firstId, secondId] = nextFlipped;
      const firstCard = cards.find((c) => c.uid === firstId);
      const secondCard = cards.find((c) => c.uid === secondId);

      if (firstCard && secondCard && firstCard.symbolKey === secondCard.symbolKey) {
        window.setTimeout(() => {
          setCards((prev) => {
            const updated = prev.map((c) =>
              c.uid === firstId || c.uid === secondId ? { ...c, matched: true } : c
            );
            const allDone = updated.every((c) => c.matched);
            if (allDone) {
              setCompleted(true);
              onLogCompletion(
                `${DIFFICULTY_CONFIG[difficulty].pairs} pairs matched calmly in ${moves + 1} moves`,
                Math.max(2, Math.ceil(seconds / 60))
              );
            }
            return updated;
          });
          setFlippedIds([]);
          setIsChecking(false);
          setEncouragement('Wonderful match! Take a calm breath and try the next pair.');
        }, 450);
      } else {
        window.setTimeout(() => {
          setFlippedIds([]);
          setIsChecking(false);
          setEncouragement('Almost—keep those positions gently in mind and try again.');
        }, 900);
      }
    }
  };

  const triggerGentleHint = () => {
    if (isChecking || completed) return;
    const unmatched = cards.filter((c) => !c.matched);
    if (unmatched.length < 2) return;
    const targetKey = unmatched[0].symbolKey;
    const pair = unmatched.filter((c) => c.symbolKey === targetKey).map((c) => c.uid);
    setHintIds(pair);
    setEncouragement('Here is a gentle peek at one matching pair.');
    window.setTimeout(() => setHintIds([]), 1500);
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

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
              Memory Match
            </h1>
            <p className="text-sm sm:text-base text-navy-600">Botanical Calm Edition</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['gentle', 'balanced', 'challenge'] as Difficulty[]).map((diff) => (
            <button
              key={diff}
              type="button"
              onClick={() => resetGame(diff)}
              className={`min-h-12 px-4 rounded-2xl text-sm font-semibold transition-colors cursor-pointer ${
                difficulty === diff
                  ? 'bg-teal-700 text-white'
                  : 'bg-white border border-ivory-300 text-navy-700 hover:bg-ivory-50'
              }`}
            >
              {DIFFICULTY_CONFIG[diff].label}
            </button>
          ))}
        </div>
      </div>

      {/* Calm Status Strip */}
      <div className="bg-white rounded-3xl border border-ivory-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-navy-500">Pairs Found</div>
            <div className="font-display text-2xl font-extrabold text-teal-700">
              {matchedPairs} / {totalPairs}
            </div>
          </div>
          <div className="w-px h-9 bg-ivory-200" />
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-navy-500">Moves</div>
            <div className="font-display text-2xl font-extrabold text-navy-900">{moves}</div>
          </div>
          {!untimedMode && (
            <>
              <div className="w-px h-9 bg-ivory-200" />
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-navy-500">Elapsed</div>
                <div className="font-display text-2xl font-extrabold text-navy-900">
                  {formatTime(seconds)}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setUntimedMode((v) => !v)}
            className={`min-h-12 px-4 rounded-2xl border text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
              untimedMode
                ? 'bg-sage-100 border-sage-200 text-teal-800'
                : 'bg-ivory-50 border-ivory-300 text-navy-700'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{untimedMode ? 'Untimed Calm Mode: On' : 'Show Timer'}</span>
          </button>
          <button
            type="button"
            onClick={triggerGentleHint}
            disabled={completed || isChecking}
            className="min-h-12 px-4 rounded-2xl bg-lavender-50 hover:bg-lavender-100 border border-lavender-100 text-lavender-700 font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Lightbulb className="w-4 h-4" />
            <span>Gentle Hint</span>
          </button>
          <button
            type="button"
            onClick={() => resetGame(difficulty)}
            className="min-h-12 px-4 rounded-2xl bg-ivory-100 hover:bg-ivory-200 text-navy-800 font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Restart</span>
          </button>
        </div>
      </div>

      {/* Gentle Encouragement Banner */}
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl bg-sage-50 border border-sage-200/80 px-5 py-3.5 text-base font-medium text-teal-800 flex items-center gap-3"
      >
        <Sparkles className="w-5 h-5 text-teal-700 shrink-0" />
        <span>{encouragement}</span>
      </div>

      {/* Card Grid */}
      <div className={`grid ${DIFFICULTY_CONFIG[difficulty].cols} gap-3.5 sm:gap-5 max-w-4xl mx-auto`}>
        {cards.map((card, index) => {
          const symbol = SYMBOLS.find((s) => s.key === card.symbolKey)!;
          const Icon = symbol.icon;
          const isVisible = card.matched || flippedIds.includes(card.uid) || hintIds.includes(card.uid);

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card)}
              aria-label={isVisible ? `${symbol.label} card${card.matched ? ', matched' : ''}` : `Hidden card ${index + 1}`}
              className={`min-h-32 sm:min-h-40 rounded-3xl border-2 p-4 flex flex-col items-center justify-center gap-2.5 transition-all cursor-pointer ${
                card.matched
                  ? 'bg-sage-100 border-teal-700/50 shadow-xs'
                  : isVisible
                    ? `${symbol.tint} shadow-md scale-[1.01]`
                    : 'bg-gradient-to-br from-navy-900 to-teal-800 border-navy-800 text-ivory-100 hover:from-navy-800 hover:to-teal-700 shadow-sm'
              }`}
            >
              {isVisible ? (
                <>
                  <div
                    className={`w-14 h-14 rounded-2xl bg-white shadow-xs flex items-center justify-center ${symbol.iconColor}`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="font-display font-bold text-sm sm:text-base text-navy-900">
                    {symbol.label}
                  </span>
                  {card.matched && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Matched
                    </span>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-teal-100" />
                  </div>
                  <span className="text-xs font-semibold tracking-wider uppercase text-ivory-200/80">
                    Card {index + 1}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      <Modal
        open={completed}
        onClose={() => setCompleted(false)}
        title="Beautifully completed"
        subtitle="Your calm session has been added to today's activity log."
        size="md"
      >
        <div className="text-center space-y-5 py-2">
          <div className="w-16 h-16 rounded-3xl bg-sage-100 text-teal-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <p className="text-lg text-navy-700 leading-relaxed">
            You matched all <strong className="text-navy-900">{totalPairs} botanical pairs</strong>{' '}
            in <strong className="text-navy-900">{moves} moves</strong>. Well done, Meera.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button
              type="button"
              onClick={() => resetGame(difficulty)}
              className="min-h-12 px-6 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold transition-colors cursor-pointer"
            >
              Play Another Round
            </button>
            <button
              type="button"
              onClick={() => onNavigate('patient-dashboard')}
              className="min-h-12 px-6 rounded-2xl bg-ivory-100 hover:bg-ivory-200 text-navy-900 font-semibold transition-colors cursor-pointer"
            >
              Return Home
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
