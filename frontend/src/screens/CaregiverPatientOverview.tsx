import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Plus,
  Stethoscope,
  Users,
  Clock,
  FileText,
} from 'lucide-react';
import { Modal } from '../components/ui/Primitives';
import type { CareNote, RoutineItem } from '../types';

interface CaregiverPatientOverviewProps {
  routines: RoutineItem[];
  careNotes: CareNote[];
  onToggleRoutine: (id: string) => void;
  onAddRoutine: (item: Omit<RoutineItem, 'id'>) => void;
  onAddCareNote: (note: Omit<CareNote, 'id' | 'date'>) => void;
  onNotify: (msg: string) => void;
}

export default function CaregiverPatientOverview({
  routines,
  careNotes,
  onToggleRoutine,
  onAddRoutine,
  onAddCareNote,
  onNotify,
}: CaregiverPatientOverviewProps) {
  const [routineModalOpen, setRoutineModalOpen] = useState(false);
  const [noteModalOpen, setNoteModalOpen] = useState(false);

  const [rtTime, setRtTime] = useState('5:30 PM');
  const [rtTitle, setRtTitle] = useState('');
  const [rtCat, setRtCat] = useState<RoutineItem['category']>('Wellness');
  const [rtNote, setRtNote] = useState('');

  const [noteTag, setNoteTag] = useState<CareNote['tag']>('Observation');
  const [noteText, setNoteText] = useState('');

  const submitRoutine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rtTitle.trim()) return;
    onAddRoutine({
      time: rtTime.trim() || '5:30 PM',
      title: rtTitle.trim(),
      category: rtCat,
      completed: false,
      note: rtNote.trim() || undefined,
    });
    setRtTitle('');
    setRtNote('');
    setRoutineModalOpen(false);
  };

  const submitNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    onAddCareNote({
      author: 'Ananya Sharma',
      role: 'Primary Caregiver (Daughter)',
      tag: noteTag,
      content: noteText.trim(),
    });
    setNoteText('');
    setNoteModalOpen(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
          Patient Overview
        </h1>
        <p className="text-base sm:text-lg text-navy-600 mt-1.5">
          Care plan profile, daily rhythm schedule, care circle contacts, and shared notes for Meera
          Sharma.
        </p>
      </div>

      <section className="bg-white rounded-[2rem] border border-ivory-200 p-6 sm:p-7 shadow-xs grid lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 flex items-center gap-5">
          <img
            src="/images/patient-meera.png"
            alt="Meera Sharma"
            className="w-22 h-22 rounded-3xl object-cover ring-3 ring-sage-200 shrink-0"
          />
          <div>

            <h2 className="font-display text-2xl font-extrabold text-navy-900">Meera Sharma</h2>
            <p className="text-sm text-navy-600 mt-0.5">72 years • English and Hindi • Pune</p>
            <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-100 text-teal-800 text-xs font-bold">
              Gentle Memory Support Focus
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 grid sm:grid-cols-3 gap-3.5">
          <div className="rounded-2xl bg-ivory-50 border border-ivory-200 p-4">
  <div className="text-xs font-semibold uppercase tracking-wider text-navy-500">
    Saved Memory Themes
  </div>
  <div className="font-display font-bold text-lg text-navy-900 mt-1">
    Family & Places
  </div>
  <div className="text-xs text-navy-600 mt-0.5">
    Themes represented in saved stories
  </div>
</div>
          <div className="rounded-2xl bg-ivory-50 border border-ivory-200 p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-navy-500">
              Soothing Anchors
            </div>
            <div className="font-display font-bold text-lg text-navy-900 mt-1">Family Voices</div>
            <div className="text-xs text-navy-600 mt-0.5">Jaipur &amp; tea stories</div>
          </div>
          <div className="rounded-2xl bg-ivory-50 border border-ivory-200 p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-navy-500">
              Companion Pace
            </div>
            <div className="font-display font-bold text-lg text-navy-900 mt-1">
  Untimed Mode
</div>
<div className="text-xs text-navy-600 mt-0.5">
  Available in Memory Match
</div>
          </div>
        </div>
      </section>

      <div className="grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white rounded-[2rem] border border-ivory-200 p-6 sm:p-7 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-navy-900">
                Daily Care Rhythm
              </h2>
              <p className="text-sm text-navy-600 mt-0.5">
                Synced live with Meera&apos;s Patient Dashboard check-ins.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRoutineModalOpen(true)}
              className="min-h-12 px-4 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Routine</span>
            </button>
          </div>

          <div className="space-y-3">
            {routines.map((rt) => (
              <button
                key={rt.id}
                type="button"
                onClick={() => onToggleRoutine(rt.id)}
                className={`w-full min-h-18 p-4 rounded-2xl border text-left flex items-start gap-4 transition-all cursor-pointer ${
                  rt.completed
                    ? 'bg-sage-50 border-sage-200'
                    : 'bg-ivory-50 border-ivory-200 hover:border-teal-600/40'
                }`}
              >
                {rt.completed ? (
                  <CheckCircle2 className="w-6 h-6 text-teal-700 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-6 h-6 text-navy-500 shrink-0 mt-0.5" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-teal-700 inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {rt.time}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white border border-ivory-200 text-xs font-semibold text-navy-600">
                      {rt.category}
                    </span>
                  </div>
                  <div
                    className={`font-display font-bold text-base mt-1 ${
                      rt.completed ? 'line-through text-navy-500' : 'text-navy-900'
                    }`}
                  >
                    {rt.title}
                  </div>
                  {rt.note && <p className="text-sm text-navy-600 mt-0.5">{rt.note}</p>}
                </div>
              </button>
            ))}
          </div>
        </section>

        <div className="lg:col-span-5 space-y-6">
          <section className="bg-white rounded-[2rem] border border-ivory-200 p-6 shadow-xs">
            <h2 className="font-display text-xl font-bold text-navy-900 mb-4">Care Circle</h2>
            <div className="space-y-3">
              {[
                {
                  name: 'Ananya Sharma',
                  role: 'Primary Caregiver (Daughter)',
                  icon: Users,
                  tint: 'bg-sage-100 text-teal-800',
                },

                {
                  name: 'Rohan Sharma',
                  role: 'Family Contributor (Son)',
                  icon: Users,
                  tint: 'bg-coral-50 text-coral-600',
                },
              ].map((person) => {
                const Icon = person.icon;
                return (
                  <div
                    key={person.name}
                    className="p-3.5 rounded-2xl bg-ivory-50 border border-ivory-200 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${person.tint}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm text-navy-900 truncate">
                          {person.name}
                        </div>
                        <div className="text-xs text-navy-600 truncate">{person.role}</div>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </section>

          <section className="bg-white rounded-[2rem] border border-ivory-200 p-6 shadow-xs">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="font-display text-xl font-bold text-navy-900">Care Notes</h2>
              <button
                type="button"
                onClick={() => setNoteModalOpen(true)}
                className="min-h-11 px-3.5 rounded-xl bg-sage-100 hover:bg-sage-200 text-teal-800 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Add Note</span>
              </button>
            </div>
            <div className="space-y-3">
              {careNotes.map((note) => (
                <div key={note.id} className="p-4 rounded-2xl bg-ivory-50 border border-ivory-200">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-sm text-navy-900">
                      {note.author}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white border border-ivory-200 text-[11px] font-semibold text-teal-800">
                      {note.tag}
                    </span>
                  </div>
                  <p className="text-sm text-navy-700 mt-1.5 leading-relaxed">{note.content}</p>
                  <div className="text-xs text-navy-500 mt-2">
                    {note.role} • {note.date}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <Modal
        open={routineModalOpen}
        onClose={() => setRoutineModalOpen(false)}
        title="Add Daily Routine Check-in"
        subtitle="Appears automatically on Meera's Patient Dashboard."
        size="md"
      >
        <form onSubmit={submitRoutine} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="rt-time" className="block text-sm font-bold text-navy-900 mb-1.5">
                Time
              </label>
              <input
                id="rt-time"
                value={rtTime}
                onChange={(e) => setRtTime(e.target.value)}
                className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900"
              />
            </div>
            <div>
              <label htmlFor="rt-cat" className="block text-sm font-bold text-navy-900 mb-1.5">
                Category
              </label>
              <select
                id="rt-cat"
                value={rtCat}
                onChange={(e) => setRtCat(e.target.value as RoutineItem['category'])}
                className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900"
              >
                <option value="Wellness">Wellness</option>
                <option value="Cognitive">Cognitive</option>
                <option value="Connection">Connection</option>
                <option value="Medication">Medication</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="rt-title" className="block text-sm font-bold text-navy-900 mb-1.5">
              Activity Title
            </label>
            <input
              id="rt-title"
              required
              value={rtTitle}
              onChange={(e) => setRtTitle(e.target.value)}
              placeholder="e.g., Sunset balcony music listening"
              className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900"
            />
          </div>
          <div>
            <label htmlFor="rt-note" className="block text-sm font-bold text-navy-900 mb-1.5">
              Gentle Note (optional)
            </label>
            <input
              id="rt-note"
              value={rtNote}
              onChange={(e) => setRtNote(e.target.value)}
              placeholder="e.g., Play classical flute playlist"
              className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setRoutineModalOpen(false)}
              className="min-h-12 px-5 rounded-2xl bg-ivory-100 hover:bg-ivory-200 text-navy-800 font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-12 px-6 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold cursor-pointer"
            >
              Add to Schedule
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={noteModalOpen}
        onClose={() => setNoteModalOpen(false)}
        title="Add Care Circle Note"
        size="md"
      >
        <form onSubmit={submitNote} className="space-y-4">
          <div>
            <label htmlFor="ov-note-tag" className="block text-sm font-bold text-navy-900 mb-1.5">
              Tag
            </label>
            <select
              id="ov-note-tag"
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
            <label htmlFor="ov-note-text" className="block text-sm font-bold text-navy-900 mb-1.5">
              Note
            </label>
            <textarea
              id="ov-note-text"
              required
              rows={4}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              className="w-full p-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900"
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
              Save Note
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
