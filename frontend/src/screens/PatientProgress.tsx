import {
  Sparkles,
  Brain,
  HeartHandshake,
  Mic,
  CalendarCheck,
  ArrowRight,
} from 'lucide-react';

import type { ActivityRecord, ScreenId } from '../types';

const getActivityDate = (activity: ActivityRecord): Date | null => {
  if (!activity.occurredAt) return null;

  const date = new Date(activity.occurredAt);

  return Number.isNaN(date.getTime()) ? null : date;
};

const isSameDay = (first: Date, second: Date) => {
  return (
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
};

const formatActivityDate = (activity: ActivityRecord) => {
  const date = getActivityDate(activity);

  if (!date) return activity.timestamp;

  const dateLabel = date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });

  const timeLabel = date.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
  });

  return `${dateLabel} - ${timeLabel}`;
};

export default function PatientProgress({
  activities,
  onNavigate,
}: {
  activities: ActivityRecord[];
  onNavigate: (screen: ScreenId) => void;
}) {
  const now = new Date();

  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);

  const weekStart = new Date(startOfToday);
  weekStart.setDate(weekStart.getDate() - 6);

  const weeklyActivities = activities.filter((activity) => {
    const date = getActivityDate(activity);

    return date !== null && date >= weekStart && date <= now;
  });

  const weeklyBars = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);

    const count = weeklyActivities.filter((activity) => {
      const activityDate = getActivityDate(activity);

      return activityDate !== null && isSameDay(activityDate, date);
    }).length;

    return {
      day: date.toLocaleDateString('en-IN', {
        weekday: 'short',
      }),
      count,
    };
  });

  const activeDays = weeklyBars.filter((bar) => bar.count > 0).length;

  const gameSessions = weeklyActivities.filter(
    (activity) => activity.type === 'Game'
  ).length;

  const voiceSessions = weeklyActivities.filter(
    (activity) => activity.type === 'Voice Saathi'
  ).length;

  const memoryActivities = weeklyActivities.filter(
    (activity) => activity.type === 'Memory Vault'
  ).length;

  const routineActivities = weeklyActivities.filter(
    (activity) => activity.type === 'Routine'
  ).length;

  const maxDailyCount = Math.max(
    1,
    ...weeklyBars.map((bar) => bar.count)
  );

  const recentActivities = [...activities]
    .sort((a, b) => {
      const dateA = getActivityDate(a)?.getTime() ?? 0;
      const dateB = getActivityDate(b)?.getTime() ?? 0;

      return dateB - dateA;
    })
    .slice(0, 5);

  const summaryCards = [
    {
      label: 'Active Days',
      value: activeDays,
      description: 'Days with recorded activity this week.',
      icon: CalendarCheck,
      tint: 'bg-sage-100 text-sage-700',
    },
    {
      label: 'Game Sessions',
      value: gameSessions,
      description: 'Recorded game sessions this week.',
      icon: Brain,
      tint: 'bg-lavender-50 text-lavender-700',
    },
    {
      label: 'Voice Saathi Sessions',
      value: voiceSessions,
      description: 'Recorded conversations this week.',
      icon: Mic,
      tint: 'bg-coral-50 text-coral-600',
    },
  ];

  const activityBreakdown = [
    {
      label: 'Games',
      count: gameSessions,
      color: 'bg-teal-700',
    },
    {
      label: 'Voice Saathi',
      count: voiceSessions,
      color: 'bg-coral-500',
    },
    {
      label: 'Memory Vault',
      count: memoryActivities,
      color: 'bg-lavender-500',
    },
    {
      label: 'Routines',
      count: routineActivities,
      color: 'bg-sage-700',
    },
  ];

  const maxCategoryCount = Math.max(
    1,
    ...activityBreakdown.map((item) => item.count)
  );

  return (
    <div className="space-y-8">

      {/* PAGE HEADER */}

      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
          My Progress
        </h1>

        <p className="text-base sm:text-lg text-navy-600 mt-2 max-w-2xl leading-relaxed">
          See your recent activities and the moments you have shared with Saathi.
        </p>
      </div>

      {/* SUMMARY CARDS */}

      <div className="grid md:grid-cols-3 gap-5">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="rounded-[2rem] bg-white border border-ivory-200 p-6 shadow-xs"
            >
              <div className="w-12 h-12 rounded-2xl bg-ivory-100 flex items-center justify-center">
                <Icon className={`w-6 h-6 ${card.tint.split(' ')[1]}`} />
              </div>

              <div className="font-display text-4xl font-extrabold text-navy-900 mt-4">
                {card.value}
              </div>

              <div className="font-display font-bold text-base text-navy-900 mt-1">
                {card.label}
              </div>

              <p className="text-sm text-navy-600 mt-1.5 leading-relaxed">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* WEEKLY ACTIVITY AND BREAKDOWN */}

      <div className="grid lg:grid-cols-12 gap-6">

        {/* WEEKLY CHART */}

        <section className="lg:col-span-7 bg-white rounded-[2rem] border border-ivory-200 p-6 sm:p-7 shadow-xs">

          <div className="mb-6">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-navy-900">
              Activity This Week
            </h2>

            <p className="text-sm text-navy-600 mt-1">
              Number of recorded activities each day.
            </p>
          </div>

          <div
            className="grid grid-cols-7 gap-3 items-end h-56 pt-4"
            role="img"
            aria-label="Recorded activities for each of the last seven days"
          >
            {weeklyBars.map((bar) => (
              <div
                key={bar.day}
                className="flex flex-col items-center gap-2.5 h-full justify-end"
              >
                <span className="text-xs font-bold text-navy-700">
                  {bar.count}
                </span>

                <div className="w-full max-w-12 rounded-2xl bg-ivory-100 h-40 flex items-end overflow-hidden p-1">

                  <div
                    style={{
                      height: `${(bar.count / maxDailyCount) * 100}%`,
                    }}
                    className="w-full rounded-xl bg-gradient-to-t from-teal-700 to-teal-500 transition-all"
                  />

                </div>

                <span className="text-sm font-semibold text-navy-600">
                  {bar.day}
                </span>
              </div>
            ))}
          </div>

        </section>

        {/* ACTIVITY BREAKDOWN */}

        <section className="lg:col-span-5 bg-white rounded-[2rem] border border-ivory-200 p-6 sm:p-7 shadow-xs space-y-6">

          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-navy-900">
              Activity Breakdown
            </h2>

            <p className="text-sm text-navy-600 mt-1">
              Activities recorded over the past seven days.
            </p>
          </div>

          {activityBreakdown.map((item) => (
            <div key={item.label}>

              <div className="flex items-center justify-between text-sm font-semibold text-navy-800 mb-2">

                <span>{item.label}</span>

                <span>{item.count}</span>

              </div>

              <div className="h-3 rounded-full bg-ivory-200 overflow-hidden">

                <div
                  style={{
                    width: `${(item.count / maxCategoryCount) * 100}%`,
                  }}
                  className={`h-full rounded-full ${item.color} transition-all`}
                />

              </div>

            </div>
          ))}

          <div className="pt-2">

            <button
              type="button"
              onClick={() => onNavigate('games-library')}
              className="w-full min-h-12 px-5 rounded-2xl bg-sage-100 hover:bg-sage-200/80 text-teal-800 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Explore Games</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>

        </section>

      </div>

      {/* RECENT ACTIVITIES */}

      <section className="bg-white rounded-[2rem] border border-ivory-200 p-6 sm:p-7 shadow-xs">

        <h2 className="font-display text-xl sm:text-2xl font-bold text-navy-900 mb-5">
          Recent Activity
        </h2>

        {recentActivities.length === 0 ? (

          <p className="text-sm text-navy-600 py-5">
            Your activities will appear here after you complete a session.
          </p>

        ) : (

          <div className="divide-y divide-ivory-200">

            {recentActivities.map((item) => (

              <div
                key={item.id}
                className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >

                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 rounded-2xl bg-sage-50 border border-sage-200 text-teal-700 flex items-center justify-center shrink-0">

                    {item.type === 'Voice Saathi' ? (
                      <Mic className="w-5 h-5" />
                    ) : item.type === 'Memory Vault' ? (
                      <HeartHandshake className="w-5 h-5" />
                    ) : item.type === 'Game' ? (
                      <Brain className="w-5 h-5" />
                    ) : (
                      <Sparkles className="w-5 h-5" />
                    )}

                  </div>

                  <div>

                    <div className="font-display font-bold text-base text-navy-900">
                      {item.title}
                    </div>

                    <div className="text-sm text-navy-600">
                      {item.outcome}
                    </div>

                  </div>

                </div>

                <div className="flex items-center gap-2.5 sm:text-right">

                  <span className="px-3 py-1 rounded-full bg-ivory-100 text-xs font-semibold text-navy-700">
                    {item.type}
                  </span>

                  <span className="text-xs font-medium text-navy-500">
                    {formatActivityDate(item)}
                  </span>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}