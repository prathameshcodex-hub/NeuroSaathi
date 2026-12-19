import React, { useState } from 'react';
import {
  Activity,
  HeartHandshake,
  Mic,
  CheckCircle2,
  ArrowUpRight,
  Plus,
  FileText,
  Download,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { Modal } from '../components/ui/Primitives';
import type { ActivityRecord, CareNote, MemoryItem, RoutineItem, ScreenId } from '../types';

interface CaregiverDashboardProps {
  activities: ActivityRecord[];
  memories: MemoryItem[];
  routines: RoutineItem[];
  showDailyCareSummary: boolean;
  careNotes: CareNote[];
  onAddCareNote: (note: Omit<CareNote, 'id' | 'date'>) => void;
  onNavigate: (screen: ScreenId) => void;
  onNotify: (msg: string) => void;
}
const formatActivityDate = (activity: ActivityRecord): string => {
  if (!activity.occurredAt) return activity.timestamp;

  const date = new Date(activity.occurredAt);

  if (Number.isNaN(date.getTime())) return activity.timestamp;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const activityDay = new Date(date);
  activityDay.setHours(0, 0, 0, 0);

  const time = date.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
  });

  if (activityDay.getTime() === today.getTime()) {
    return `Today - ${time}`;
  }

  if (activityDay.getTime() === yesterday.getTime()) {
    return `Yesterday - ${time}`;
  }

  const formattedDate = date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });

  return `${formattedDate} - ${time}`;
};

export default function CaregiverDashboard({
  activities,
  memories,
  routines,
  showDailyCareSummary,
  careNotes,
  onAddCareNote,
  onNavigate,
  onNotify,
}: CaregiverDashboardProps) {
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [noteContent, setNoteContent] = useState('');
  const [noteTag, setNoteTag] = useState<CareNote['tag']>('Observation');

  const completedRoutines = routines.filter((r) => r.completed).length;
  const routinePct = Math.round((completedRoutines / Math.max(1, routines.length)) * 100);

  const now = new Date();
const todayStart = new Date(now);
todayStart.setHours(0, 0, 0, 0);

const todayActivities = activities.filter((activity) => {
  if (!activity.occurredAt) return false;

  const activityDate = new Date(activity.occurredAt);

  return (
    !Number.isNaN(activityDate.getTime()) &&
    activityDate >= todayStart &&
    activityDate <= now
  );
});

const todayCompletedRoutines = routines.filter(
  (routine) => routine.completed
).length;

const todayPendingRoutines = routines.length - todayCompletedRoutines;

const todayRoutinePct = Math.round(
  (todayCompletedRoutines / Math.max(1, routines.length)) * 100
);

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteContent.trim()) return;
    onAddCareNote({
      author: 'Ananya Sharma',
      role: 'Primary Caregiver (Daughter)',
      tag: noteTag,
      content: noteContent.trim(),
    });
    setNoteContent('');
    setNoteModalOpen(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
            Caregiver Dashboard
          </h1>
          <p className="text-base sm:text-lg text-navy-600 mt-1.5">
            A clear view of Meera's recorded activities, routines, and saved memories.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setNoteModalOpen(true)}
            className="min-h-12 px-5 rounded-2xl bg-white border border-ivory-300 hover:border-teal-700 text-navy-900 font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4 text-teal-700" />
            <span>Log Care Note</span>
          </button>
          <button
            type="button"
            onClick={() => setExportModalOpen(true)}
            className="min-h-12 px-5 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm inline-flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Share Summary</span>
          </button>
        </div>
      </div>

      <section className="rounded-[2rem] bg-white border border-ivory-200 p-6 sm:p-7 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-5">
          <img
            src="/images/patient-meera.png"
            alt="Meera Sharma"
            className="w-18 h-18 rounded-3xl object-cover ring-3 ring-sage-200 shrink-0"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-display text-2xl font-extrabold text-navy-900">Meera Sharma</h2>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-100 text-teal-800 text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-teal-600" />
                Care Profile
              </span>
            </div>
            <p className="text-sm sm:text-base text-navy-600 mt-1.5">
              Age 72 - Memory Support
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('caregiver-patient-overview')}
            className="min-h-12 px-5 rounded-2xl bg-sage-100 hover:bg-sage-200/80 text-teal-800 font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>Patient Overview</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('caregiver-memories')}
            className="min-h-12 px-5 rounded-2xl bg-ivory-100 hover:bg-ivory-200 text-navy-900 font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>Curate Memories ({memories.length})</span>
          </button>
        </div>
      </section>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {[
          {
            label: 'Game Sessions',
            value: `${activities.filter((a) => a.type === 'Game').length}`,
            delta: 'Recorded sessions',
            icon: Activity,
            tint: 'bg-teal-50 text-teal-700',
          },
          {
            label: 'Daily Current Progress',
            value: `${routinePct}%`,
            delta: `${completedRoutines} of ${routines.length} today`,
            icon: CheckCircle2,
            tint: 'bg-sage-100 text-sage-700',
          },
          {
            label: 'Voice Saathi Sessions',
            value: `${activities.filter((a) => a.type === 'Voice Saathi').length}`,
            delta: 'Recorded check-ins',
            icon: Mic,
            tint: 'bg-lavender-50 text-lavender-700',
          },
          {
            label: 'Memory Vault Stories',
            value: `${memories.length}`,
            delta: `${memories.filter((m) => m.pinned).length} pinned to home`,
            icon: HeartHandshake,
            tint: 'bg-coral-50 text-coral-600',
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-3xl bg-white border border-ivory-200 p-6 shadow-xs flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-navy-600">{kpi.label}</span>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${kpi.tint}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4">
                <div className="font-display text-3xl font-extrabold text-navy-900">{kpi.value}</div>
                <div className="text-xs font-medium text-navy-500 mt-1">{kpi.delta}</div>
              </div>
            </div>
          );
        })}
      </div>
{showDailyCareSummary && (
  <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
          Daily Overview
        </p>
        <h2 className="mt-1 text-xl font-bold text-slate-900">
          Daily Care Summary
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          A snapshot of today's recorded activities and current routine statuses.
        </p>
      </div>

      <span className="w-fit rounded-full bg-teal-50 px-3 py-1.5 text-sm font-medium text-teal-700">
        {todayActivities.length} sessions recorded today
      </span>
    </div>

    <div className="mt-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
      <div className="rounded-2xl bg-slate-50 p-4">
        <p className="text-sm text-slate-500">Activity Sessions</p>
        <p className="mt-2 text-3xl font-bold text-slate-900">
          {todayActivities.length}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Recorded today
        </p>
      </div>

      <div className="rounded-2xl bg-emerald-50 p-4">
        <p className="text-sm text-emerald-700">Completed</p>
        <p className="mt-2 text-3xl font-bold text-emerald-800">
          {todayCompletedRoutines}
        </p>
        <p className="mt-1 text-xs text-emerald-700">
          Currently Marked Complete
        </p>
      </div>

      <div className="rounded-2xl bg-amber-50 p-4">
        <p className="text-sm text-amber-700">Pending</p>
        <p className="mt-2 text-3xl font-bold text-amber-800">
          {todayPendingRoutines}
        </p>
        <p className="mt-1 text-xs text-amber-700">
          Not yet completed
        </p>
      </div>

      <div className="rounded-2xl bg-violet-50 p-4">
        <p className="text-sm text-violet-700">Current Progress</p>
        <p className="mt-2 text-3xl font-bold text-violet-800">
          {todayRoutinePct}%
        </p>
        <p className="mt-1 text-xs text-violet-700">
          {todayCompletedRoutines} of {routines.length} currently marked complete
        </p>
      </div>
    </div>

    <div className="mt-5">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-700">
          Current routine completion
        </span>
        <span className="font-semibold text-slate-900">
          {todayRoutinePct}%
        </span>
      </div>

      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-teal-600 transition-all"
          style={{ width: `${todayRoutinePct}%` }}
        />
      </div>
    </div>

    <p className="mt-4 text-xs text-slate-400">
      This summary reflects activities and routine statuses recorded in the app. It is not a clinical assessment.
    </p>
  </section>
)}
      <div className="grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white rounded-[2rem] border border-ivory-200 p-6 sm:p-7 shadow-xs">
          <div className="flex items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-navy-900">
                Recent Patient Updates
              </h2>
              <p className="text-sm text-navy-600 mt-0.5">
                Recent activity recorded during patient sessions.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('caregiver-activity')}
              className="min-h-12 px-4 rounded-2xl text-teal-700 hover:bg-teal-50 font-semibold text-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Full Monitoring</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3.5">
            {activities.slice(0, 5).map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-ivory-50 border border-ivory-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display font-bold text-base text-navy-900">
                      {item.title}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white border border-ivory-300 text-xs font-semibold text-teal-800">
                      {item.type}
                    </span>
                  </div>
                  <p className="text-sm text-navy-600 mt-1">{item.outcome}</p>
                </div>
                <div className="text-xs font-semibold text-navy-500 shrink-0">
                  {formatActivityDate(item)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="lg:col-span-5 space-y-6">

          <section className="bg-white rounded-[2rem] border border-ivory-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-bold text-navy-900">Care Circle Notes</h2>
              <button
                type="button"
                onClick={() => setNoteModalOpen(true)}
                className="text-sm font-semibold text-teal-700 hover:underline py-1 cursor-pointer"
              >
                + Add Note
              </button>
            </div>
            <div className="space-y-3">
              {careNotes.slice(0, 2).map((note) => (
                <div key={note.id} className="p-4 rounded-2xl bg-sage-50 border border-sage-200/70">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-teal-800">
                    <span>{note.author}</span>
                    <span>{note.date}</span>
                  </div>
                  <p className="text-sm text-navy-700 mt-1.5 leading-relaxed">{note.content}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <Modal
        open={noteModalOpen}
        onClose={() => setNoteModalOpen(false)}
        title="Log a Care Circle Note"
        subtitle="Shared across Caregiver Dashboard and Patient Overview."
        size="md"
      >
        <form onSubmit={handleSaveNote} className="space-y-4">
          <div>
            <label htmlFor="dash-note-tag" className="block text-sm font-bold text-navy-900 mb-1.5">
              Note Category
            </label>
            <select
              id="dash-note-tag"
              value={noteTag}
              onChange={(e) => setNoteTag(e.target.value as CareNote['tag'])}
              className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900"
            >
              <option value="Observation">Observation</option>
              <option value="Routine">Routine</option>
              <option value="Family Update">Family Update</option>
            </select>
          </div>
          <div>
            <label htmlFor="dash-note-body" className="block text-sm font-bold text-navy-900 mb-1.5">
              Note Details
            </label>
            <textarea
              id="dash-note-body"
              required
              rows={4}
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="Write a helpful observation for family members or consulting clinicians..."
              className="w-full p-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900 focus:bg-white focus:border-teal-700"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setNoteModalOpen(false)}
              className="min-h-12 px-5 rounded-2xl bg-ivory-100 hover:bg-ivory-200 text-navy-800 font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-12 px-6 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold cursor-pointer"
            >
              Save Care Note
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        title="Weekly Care Summary Preview"
        subtitle="A weekly overview of Meera's activities, routines and recent check-ins."
        size="md"
      >
        <div className="space-y-5">
          <div className="rounded-2xl bg-ivory-50 border border-ivory-200 p-5 space-y-2 text-sm text-navy-700">
            <div className="flex items-center gap-2 font-display font-bold text-base text-navy-900">
              <FileText className="w-5 h-5 text-teal-700" />
              <span>Weekly Care Summary for Meera Sharma</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-navy-500">
              <Calendar className="w-4 h-4" />
              <span>Weekly Overview</span>
            </div>
            <ul className="list-disc pl-5 space-y-1.5 pt-2">
              <li>Calm daily engagement across Memory Match, Sequence Rhythm, and Voice Saathi.</li>
              <li>{completedRoutines} of {routines.length} daily currently marked complete today.</li>
              <li>{memories.length} curated family memories active in Personal Memory Vault.</li>
            </ul>
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setExportModalOpen(false)}
              className="min-h-12 px-5 rounded-2xl bg-ivory-100 hover:bg-ivory-200 text-navy-800 font-semibold cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
  const reportWindow = window.open(
    "",
    "_blank",
    "width=900,height=700"
  );

  if (!reportWindow) {
    onNotify("Please allow pop-ups to save the care summary.");
    return;
  }

  const reportDate = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  reportWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <title>NeuroSaathi Care Summary</title>
        <style>
          @page {
            size: A4;
            margin: 20mm;
          }

          body {
            font-family: Arial, sans-serif;
            color: #1A3147;
            line-height: 1.7;
            padding: 20px;
          }

          header {
            border-bottom: 3px solid #167682;
            padding-bottom: 18px;
          }

          h1 {
            color: #0E1F2F;
          }

          h2 {
            margin-top: 30px;
          }

          .section {
            background: #F8FAF9;
            border: 1px solid #E2EAE5;
            border-radius: 12px;
            padding: 20px;
            margin-top: 20px;
          }

          .notice {
            margin-top: 35px;
            font-size: 11px;
            color: #64748B;
            border-top: 1px solid #ddd;
            padding-top: 15px;
          }
        </style>
      </head>

      <body>
        <header>
          <h1>NeuroSaathi</h1>
          <p>AI Powered Cognitive Companion</p>
        </header>

        <h2>Care Summary for Meera Sharma</h2>
        <p>Report date: ${reportDate}</p>

        <div class="section">
          <h3>Today's Current Progress</h3>
          <p>${completedRoutines} of ${routines.length} currently marked complete.</p>
        </div>

        <div class="section">
          <h3>Saved Family Memories</h3>
          <p>${memories.length} memories currently saved.</p>
        </div>

        <p class="notice">
          This summary is based on sample profile information and is not intended for clinical use.
        </p>
      </body>
    </html>
  `);

  reportWindow.document.close();
  setExportModalOpen(false);

  window.setTimeout(() => {
    reportWindow.focus();
    reportWindow.print();
  }, 500);
}}
              className="min-h-12 px-6 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Save as PDF</span>
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
