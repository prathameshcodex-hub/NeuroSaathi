import React, { useState } from 'react';
import {
  Brain,
  Sparkles,
  Search,
  Play,
  Clock,
  Lock,
  CheckCircle2,
} from 'lucide-react';
import { EmptyState } from '../components/ui/Primitives';
import type { ScreenId } from '../types';

interface GameCatalogItem {
  id: string;
  title: string;
  category: 'Visual Memory' | 'Pattern & Sequence' | 'Language & Calm';
  duration: string;
  level: string;
  description: string;
  benefits: string;
  playable: boolean;
  screen?: ScreenId;
  accent: 'sage' | 'lavender' | 'coral' | 'ivory';
  icon: React.ComponentType<{ className?: string }>;
}

const GAME_CATALOG: GameCatalogItem[] = [
  {
    id: 'memory-match',
    title: 'Memory Match: Botanical Garden',
    category: 'Visual Memory',
    duration: '5-8 min',
    level: 'Gentle to Balanced',
    description:
      'Match pairs of botanical and familiar household pictures. Take your time and play without a timer.',
    benefits: 'Practice visual matching and short-term recall',
    playable: true,
    screen: 'memory-match',
    accent: 'sage',
    icon: Brain,
  },
  {
    id: 'sequence-challenge',
    title: 'Sequence Challenge: Harmonic Steps',
    category: 'Pattern & Sequence',
    duration: '4-6 min',
    level: 'Adaptive Pace',
    description:
      'Watch the pattern, then repeat it by tapping the four coloured tiles in the same order. Soft chimes play along.',
    benefits: 'Practise remembering patterns and following sequences',
    playable: true,
    screen: 'sequence-challenge',
    accent: 'lavender',
    icon: Sparkles,
  },
  
];

export default function GamesLibrary({
  onNavigate,
  sessionsThisWeek,
}: {
  onNavigate: (screen: ScreenId) => void;
  sessionsThisWeek: number;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const categories = ['All', 'Visual Memory', 'Pattern & Sequence'];

  const filtered = GAME_CATALOG.filter((game) => {
    const matchesCat = selectedCategory === 'All' || game.category === selectedCategory;
    const matchesQuery =
      query.trim() === '' ||
      game.title.toLowerCase().includes(query.toLowerCase()) ||
      game.description.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const accentClasses = {
    sage: 'bg-sage-50 border-sage-200',
    lavender: 'bg-lavender-50 border-lavender-100',
    coral: 'bg-coral-50/70 border-coral-100',
    ivory: 'bg-ivory-50 border-ivory-200',
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
            Cognitive Games Library
          </h1>
          <p className="text-base sm:text-lg text-navy-600 mt-2 max-w-2xl leading-relaxed">
            Thoughtfully paced exercises designed to feel peaceful, encouraging, and never rushed.
          </p>
        </div>
        <div className="rounded-2xl bg-sage-100 border border-sage-200 px-5 py-3.5 inline-flex items-center gap-3 self-start md:self-auto">
          <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0" />
          <div>
            <div className="font-display font-bold text-base text-navy-900">
              {sessionsThisWeek} sessions this week
            </div>
            </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-ivory-200 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter games by category">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-12 px-4 rounded-2xl text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-teal-700 text-white'
                    : 'bg-ivory-100 text-navy-700 hover:bg-ivory-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative lg:w-72">
          <Search className="w-5 h-5 text-navy-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search exercises..."
            aria-label="Search cognitive exercises"
            className="w-full min-h-12 pl-12 pr-4 rounded-2xl bg-ivory-50 border border-ivory-300 text-base text-navy-900 placeholder:text-navy-500 focus:bg-white focus:border-teal-700 transition-colors"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="w-6 h-6" />}
          title="No matching exercises found"
          description="Try clearing your search or choosing another cognitive focus area."
          actionLabel="Show All Exercises"
          onAction={() => {
            setSelectedCategory('All');
            setQuery('');
          }}
        />
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((game) => {
            const Icon = game.icon;
            return (
              <article
                key={game.id}
                className={`rounded-[2rem] border p-6 sm:p-7 flex flex-col justify-between transition-all ${
                  game.playable
                    ? `${accentClasses[game.accent]} shadow-xs hover:shadow-md`
                    : 'bg-white/75 border-ivory-200 opacity-85'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-white border border-ivory-200 flex items-center justify-center text-teal-700 shadow-xs">
                      <Icon className="w-7 h-7" />
                    </div>
                    <div className="flex flex-wrap gap-2 justify-end">
                      <span className="px-3 py-1 rounded-full bg-white/90 border border-ivory-200 text-xs font-semibold text-navy-700 inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-teal-700" />
                        {game.duration}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/90 border border-ivory-200 text-xs font-semibold text-navy-700">
                        {game.category}
                      </span>
                    </div>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-navy-900 mt-5">
                    {game.title}
                  </h2>
                  <p className="text-base text-navy-600 mt-2 leading-relaxed">{game.description}</p>

                  <div className="mt-4 pt-4 border-t border-navy-900/10 text-sm font-medium text-teal-800">
                    {game.benefits}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-navy-600">{game.level}</span>
                  {game.playable && game.screen ? (
                    <button
                      type="button"
                      onClick={() => onNavigate(game.screen!)}
                      className="min-h-12 px-6 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold inline-flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>Start Exercise</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="min-h-12 px-5 rounded-2xl bg-ivory-200 text-navy-500 font-semibold inline-flex items-center gap-2 cursor-not-allowed"
                    >
                      <Lock className="w-4 h-4" />
                      <span>Coming Soon</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
