import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { EmptyState } from '../components/ui/Primitives';
import type { ActivityRecord, ActivityType } from '../types';

type Timeframe = '7d' | '30d' | '90d';

const TIMEFRAME_DAYS: Record<Timeframe, number> = {
  '7d': 7,
  '30d': 30,
  '90d': 90,
};

const formatActivityDate = (item: ActivityRecord) => {
  if (!item.occurredAt) return item.timestamp;

  const date = new Date(item.occurredAt);

  if (Number.isNaN(date.getTime())) return item.timestamp;

  return `${date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  })} - ${date.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
  })}`;
};

export default function CaregiverActivity({ activities }: { activities: ActivityRecord[] }) {
  const [timeframe, setTimeframe] = useState<Timeframe>('7d');
  const [typeFilter, setTypeFilter] = useState<'All' | ActivityType>('All');
  const [search, setSearch] = useState('');

  const now = new Date();
  const startDate = new Date(now);
  startDate.setHours(0, 0, 0, 0);
  startDate.setDate(startDate.getDate() - TIMEFRAME_DAYS[timeframe] + 1);

  const periodActivities = activities.filter((item) => {
    if (!item.occurredAt) return false;

    const activityDate = new Date(item.occurredAt);

    return (
      !Number.isNaN(activityDate.getTime()) &&
      activityDate >= startDate &&
      activityDate <= now
    );
  });

  const filtered = periodActivities.filter((item) => {
    const matchesType = typeFilter === 'All' || item.type === typeFilter;
    const q = search.trim().toLowerCase();

    const matchesSearch =
      q === '' ||
      item.title.toLowerCase().includes(q) ||
      item.outcome.toLowerCase().includes(q);

    return matchesType && matchesSearch;
  });

  const activityBreakdown = [
    {
      type: 'Game' as const,
      label: 'Games',
      count: periodActivities.filter((item) => item.type === 'Game').length,
      color: 'bg-teal-700',
    },
    {
      type: 'Voice Saathi' as const,
      label: 'Voice Saathi',
      count: periodActivities.filter((item) => item.type === 'Voice Saathi').length,
      color: 'bg-coral-500',
    },
    {
      type: 'Memory Vault' as const,
      label: 'Memory Vault',
      count: periodActivities.filter((item) => item.type === 'Memory Vault').length,
      color: 'bg-lavender-500',
    },
    {
      type: 'Routine' as const,
      label: 'Routines',
      count: periodActivities.filter((item) => item.type === 'Routine').length,
      color: 'bg-sage-700',
    },
  ];

  const maxActivityCount= Math.max(
    1,
    ...activityBreakdown.map((item) => item.count)
  );
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
            Activity Monitoring
          </h1>
          <p className="text-base sm:text-lg text-navy-600 mt-1.5">
            A clear view of activities recorded during the selected period.
          </p>
        </div>

        <div
          className="inline-flex bg-white border border-ivory-300 rounded-2xl p-1.5 self-start md:self-auto"
          role="tablist"
          aria-label="Select monitoring timeframe"
        >
          {(
            [
              { id: '7d', label: '7 Days' },
              { id: '30d', label: '30 Days' },
              { id: '90d', label: '90 Days' },
            ] as const
          ).map((tf) => (
            <button
              key={tf.id}
              type="button"
              role="tab"
              aria-selected={timeframe === tf.id}
              onClick={() => setTimeframe(tf.id)}
              className={`min-h-11 px-4 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                timeframe === tf.id
                  ? 'bg-navy-900 text-white'
                  : 'text-navy-700 hover:bg-ivory-100'
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>
      </div>

                  {/* Activity Breakdown */}
      <section className="bg-white rounded-[2rem] border border-ivory-200 p-6 sm:p-7 shadow-xs">
        <div className="mb-7">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-navy-900">
            Activity by Type
          </h2>
          <p className="text-sm text-navy-600 mt-1">
            Recorded activities in the selected period.
          </p>
        </div>

        <div className="space-y-6">
          {activityBreakdown.map((item) => (
            <div key={item.type} className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-navy-800">
                  {item.label}
                </span>
                <span className="text-sm font-bold text-navy-900">
                  {item.count} {item.count === 1 ? 'session' : 'sessions'}
                </span>
              </div>

              <div
                className="h-3 w-full rounded-full bg-ivory-100 overflow-hidden"
                role="progressbar"
                aria-label={`${item.label} recorded activities`}
                aria-valuemin={0}
                aria-valuemax={maxActivityCount}
                aria-valuenow={item.count}
              >
                <div
                  className={`h-full rounded-full ${item.color} transition-[width] duration-300`}
                  style={{
                    width: `${(item.count / maxActivityCount) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {periodActivities.length === 0 && (
          <p className="text-sm text-navy-500 mt-6 text-center">
            No activities were recorded during this period.
          </p>
        )}
      </section>

      {/* Filterable Session Log */}
      <section className="bg-white rounded-[2rem] border border-ivory-200 p-6 sm:p-7 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="w-4 h-4 text-navy-500 mr-1" />
            {(['All', 'Game', 'Voice Saathi', 'Memory Vault', 'Routine'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`min-h-11 px-4 rounded-2xl text-sm font-semibold transition-colors cursor-pointer ${
                  typeFilter === t
                    ? 'bg-teal-700 text-white'
                    : 'bg-ivory-100 text-navy-700 hover:bg-ivory-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="relative lg:w-72">
            <Search className="w-5 h-5 text-navy-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter activity log..."
              aria-label="Filter activity log"
              className="w-full min-h-12 pl-12 pr-4 rounded-2xl bg-ivory-50 border border-ivory-300 text-sm text-navy-900 focus:bg-white focus:border-teal-700"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={<Search className="w-6 h-6" />}
            title="No matching activity sessions"
            description="Try another category or search term, or choose a longer timeframe."
            onAction={() => {
  setTimeframe('90d');
  setTypeFilter('All');
  setSearch('');
}}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-ivory-200 text-xs font-bold uppercase tracking-wider text-navy-500">
                  <th className="py-3.5 pr-4">Session</th>
<th className="py-3.5 px-4">Type</th>
<th className="py-3.5 pl-4 text-right">Date & Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200 text-sm">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-ivory-50/70 transition-colors">
                    <td className="py-4 pr-4">
                      <div className="font-display font-bold text-base text-navy-900">
                        {item.title}
                      </div>
                      <div className="text-navy-600 mt-0.5">{item.outcome}</div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-3 py-1 rounded-full bg-sage-50 border border-sage-200 text-xs font-semibold text-teal-800 whitespace-nowrap">
                        {item.type}
                      </span>
                    </td>
                    <td className="py-4 pl-4 text-right text-navy-600 whitespace-nowrap">
                      {formatActivityDate(item)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
