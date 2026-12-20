import React from 'react';
import {
  Mic,
  Brain,
  HeartHandshake,
  TrendingUp,
  Play,
  Calendar,
  Clock,
  Sparkles,
  ArrowRight,
  Volume2,
  CheckCircle2,
  Circle,
} from 'lucide-react';
import type { AccessibilityPrefs, MemoryItem, RoutineItem, ScreenId } from '../types';

interface PatientDashboardProps {
  prefs: AccessibilityPrefs;
  memories: MemoryItem[];
  routines: RoutineItem[];
  onToggleRoutine: (id: string) => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenMemory: (memory: MemoryItem) => void;
}

export default function PatientDashboard({
  prefs,
  memories,
  routines,
  onToggleRoutine,
  onNavigate,
  onOpenMemory,
}: PatientDashboardProps) {
  const pinnedMemories = memories.filter((m) => m.pinned).slice(0, 3);
  const nextRoutines = routines.slice(0, 3);
  const completedCount = routines.filter((r) => r.completed).length;

  const todayFormatted = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date());

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] bg-gradient-to-br from-navy-900 via-navy-800 to-teal-800 text-ivory-50 p-6 sm:p-8 lg:p-10 shadow-lg relative overflow-hidden">
        <div
          className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-teal-500/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-5">
            <img
              src="/images/patient-meera.png"
              alt={`${prefs.preferredName} Sharma`}
              className="w-18 h-18 sm:w-22 sm:h-22 rounded-3xl object-cover ring-3 ring-white/20 shrink-0 shadow-md"
            />
            <div>
              <div className="inline-flex items-center gap-2 text-teal-100 text-sm font-medium mb-1.5">
                <Calendar className="w-4 h-4" />
                <span>{todayFormatted}</span>
              </div>
              <h1
  className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
  style={{ color: '#FFFFFF' }}
>
  Good morning, {prefs.preferredName || 'Meera'}
</h1>
              <p
  className="text-base sm:text-lg mt-2 max-w-xl leading-relaxed"
  style={{ color: 'rgba(255, 255, 255, 0.9)' }}
>
  Explore a familiar activity, revisit a saved memory, or spend some time talking
  with Saathi.
</p>
            </div>
          </div>

          <div className="lg:w-84 rounded-3xl bg-white/10 border border-white/15 backdrop-blur-sm p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-lavender-500/30 border border-lavender-100/30 flex items-center justify-center shrink-0">
                <Mic className="w-6 h-6 text-ivory-50" />
              </div>
              <div>
                <div className="font-display font-bold text-base text-white">Voice Saathi</div>
                <div className="text-xs text-teal-100">Ready whenever you want to talk</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('voice-saathi')}
              className="w-full min-h-12 px-5 rounded-2xl bg-ivory-50 hover:bg-white text-navy-900 font-semibold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Mic className="w-5 h-5 text-teal-700" />
              <span>Start a Conversation</span>
            </button>
          </div>
        </div>
      </section>

      <section aria-labelledby="quick-actions-heading">
        <div className="flex items-center justify-between mb-4">
          <h2 id="quick-actions-heading" className="font-display text-xl sm:text-2xl font-bold text-navy-900">
            Quick Actions
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: 'Memory Match',
              desc: 'Calm botanical cards',
              icon: Brain,
              bg: 'bg-sage-100 hover:bg-sage-200/75 border-sage-200',
              iconColor: 'text-teal-800 bg-white',
              screen: 'memory-match' as ScreenId,
            },
            {
              title: 'Sequence Rhythm',
              desc: 'Gentle pattern recall',
              icon: Sparkles,
              bg: 'bg-lavender-50 hover:bg-lavender-100/80 border-lavender-100',
              iconColor: 'text-lavender-700 bg-white',
              screen: 'sequence-challenge' as ScreenId,
            },
            {
              title: 'Memory Vault',
              desc: 'Photos & family voices',
              icon: HeartHandshake,
              bg: 'bg-coral-50 hover:bg-coral-100/75 border-coral-100',
              iconColor: 'text-coral-600 bg-white',
              screen: 'memory-vault' as ScreenId,
            },
            {
              title: 'My Progress',
              desc: 'Calm weekly moments',
              icon: TrendingUp,
              bg: 'bg-white hover:bg-ivory-50 border-ivory-300',
              iconColor: 'text-navy-800 bg-ivory-100',
              screen: 'patient-progress' as ScreenId,
            },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.title}
                type="button"
                onClick={() => onNavigate(action.screen)}
                className={`p-5 rounded-3xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-36 ${action.bg}`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-xs ${action.iconColor}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="mt-4">
                  <div className="font-display font-bold text-lg text-navy-900">{action.title}</div>
                  <div className="text-sm text-navy-600 mt-0.5">{action.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid lg:grid-cols-12 gap-6">
        <section
          aria-labelledby="recommended-heading"
          className="lg:col-span-7 bg-white rounded-[2rem] border border-ivory-200 p-6 sm:p-7 shadow-xs"
        >
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 id="recommended-heading" className="font-display text-xl sm:text-2xl font-bold text-navy-900">
                Recommended for Today
              </h2>
              <p className="text-sm sm:text-base text-navy-600 mt-1">
                Short, pressure-free activities matched to your morning energy.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('games-library')}
              className="min-h-12 px-4 rounded-2xl text-teal-700 hover:bg-teal-50 font-semibold text-sm inline-flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
            >
              <span>All Games</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-3xl bg-sage-50 border border-sage-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-800">
                  <Clock className="w-3.5 h-3.5" />
                  <span>5-8 minutes | No timer</span>
                </div>
                <h3 className="font-display text-xl font-bold text-navy-900">
                  Memory Match: Botanical Garden
                </h3>
                <p className="text-sm sm:text-base text-navy-600 leading-relaxed">
                  Match familiar home and nature pairs with clear labels and gentle hints.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('memory-match')}
                className="min-h-12 px-6 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold inline-flex items-center justify-center gap-2 shrink-0 transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Play Now</span>
              </button>
            </div>

            <div className="p-5 rounded-3xl bg-lavender-50/80 border border-lavender-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-lavender-700">
                  <Clock className="w-3.5 h-3.5" />
                  <span>5 Minutes • Soft Chimes</span>
                </div>
                <h3 className="font-display text-xl font-bold text-navy-900">
                  Sequence Challenge: Harmonic Steps
                </h3>
                <p className="text-sm sm:text-base text-navy-600 leading-relaxed">
                  Follow a peaceful sequence of four colors and soothing musical tones.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('sequence-challenge')}
                className="min-h-12 px-6 rounded-2xl bg-navy-900 hover:bg-navy-800 text-white font-semibold inline-flex items-center justify-center gap-2 shrink-0 transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Begin</span>
              </button>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="rhythm-heading"
          className="lg:col-span-5 bg-white rounded-[2rem] border border-ivory-200 p-6 sm:p-7 shadow-xs flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <h2 id="rhythm-heading" className="font-display text-xl sm:text-2xl font-bold text-navy-900">
                  Today&apos;s Rhythm
                </h2>
                <p className="text-sm text-navy-600 mt-0.5">
                  {completedCount} of {routines.length} gentle check-ins complete
                </p>
              </div>
            </div>

            <div className="space-y-3 mt-4">
              {nextRoutines.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onToggleRoutine(item.id)}
                  className={`w-full min-h-16 p-4 rounded-2xl border text-left flex items-start gap-3.5 transition-all cursor-pointer ${
                    item.completed
                      ? 'bg-sage-50/70 border-sage-200/80'
                      : 'bg-ivory-50 border-ivory-200 hover:border-teal-600/40'
                  }`}
                >
                  {item.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-teal-700 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-6 h-6 text-navy-500 shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-teal-700">{item.time}</div>
                    <div
                      className={`font-semibold text-base ${
                        item.completed ? 'line-through text-navy-500' : 'text-navy-900'
                      }`}
                    >
                      {item.title}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-navy-500 mt-4">
            Tap any item above to gently check it off as you go through your day.
          </p>
        </section>
      </div>

      <section aria-labelledby="memories-shortcuts-heading">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2
              id="memories-shortcuts-heading"
              className="font-display text-xl sm:text-2xl font-bold text-navy-900"
            >
              Cherished Memory Shortcuts
            </h2>
            <p className="text-sm sm:text-base text-navy-600 mt-0.5">
              Pinned family moments ready to revisit or listen to anytime.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('memory-vault')}
            className="min-h-12 px-5 rounded-2xl bg-white border border-ivory-300 hover:border-teal-700 text-navy-900 font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>Open Memory Vault</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {pinnedMemories.map((memory) => (
            <button
              key={memory.id}
              type="button"
              onClick={() => onOpenMemory(memory)}
              className="group text-left rounded-[1.75rem] bg-white border border-ivory-200 overflow-hidden shadow-xs hover:shadow-md hover:border-teal-700/40 transition-all cursor-pointer flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={memory.imageUrl}
                  alt={memory.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-navy-900/75 text-ivory-50 text-xs font-semibold backdrop-blur-xs">
                  {memory.year} • {memory.category}
                </span>
                
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-navy-900 group-hover:text-teal-700 transition-colors">
                    {memory.title}
                  </h3>
                  <p className="text-sm text-navy-600 mt-1.5 line-clamp-2 leading-relaxed">
                    {memory.story}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-ivory-200 text-xs font-semibold text-teal-700 flex items-center justify-between">
                  <span>With {memory.people.join(', ')}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
