import React, { useState } from 'react';
import {
  Plus,
  Pin,
  Volume2,
  Trash2,
  Edit3,
  Sparkles,
  Search,
  Images,
} from 'lucide-react';
import { COVER_IMAGE_OPTIONS } from '../data/demoData';
import { EmptyState, Modal } from '../components/ui/Primitives';
import type { MemoryCategory, MemoryItem } from '../types';

interface CaregiverMemoryManagementProps {
  memories: MemoryItem[];
  onAddMemory: (item: Omit<MemoryItem, 'id'>) => void;
  onUpdateMemory: (id: string, patch: Partial<MemoryItem>) => void;
  onDeleteMemory: (id: string) => void;
}

export default function CaregiverMemoryManagement({
  memories,
  onAddMemory,
  onUpdateMemory,
  onDeleteMemory,
}: CaregiverMemoryManagementProps) {
  const [query, setQuery] = useState('');
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<MemoryItem | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<MemoryCategory>('Family');
  const [year, setYear] = useState('2025');
  const [location, setLocation] = useState('Home');
  const [people, setPeople] = useState('Meera, Ananya');
  const [story, setStory] = useState('');
  const [imageUrl, setImageUrl] = useState(COVER_IMAGE_OPTIONS[0].url);
  const [pinned, setPinned] = useState(true);

  const filtered = memories.filter(
    (m) =>
      query.trim() === '' ||
      m.title.toLowerCase().includes(query.toLowerCase()) ||
      m.people.some((p) => p.toLowerCase().includes(query.toLowerCase()))
  );

  const openNewModal = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Family');
    setYear('2025');
    setLocation('Pune Home');
    setPeople('Meera, Ananya');
    setStory('');
    setImageUrl(COVER_IMAGE_OPTIONS[0].url);
    setPinned(true);
    setEditorOpen(true);
  };

  const openEditModal = (item: MemoryItem) => {
    setEditingId(item.id);
    setTitle(item.title);
    setCategory(item.category);
    setYear(item.year);
    setLocation(item.location);
    setPeople(item.people.join(', '));
    setStory(item.story);
    setImageUrl(item.imageUrl);
    setPinned(item.pinned);
    setEditorOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !story.trim()) return;
    const payload = {
      title: title.trim(),
      category,
      year: year.trim() || '2025',
      location: location.trim() || 'Home',
      people: people
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean),
      story: story.trim(),
      imageUrl,
      pinned,
      favorite: false,
      hasVoiceNote: false,
      scheduledPrompt: pinned,
      addedBy: 'Ananya Sharma',
    };

    if (editingId) {
      onUpdateMemory(editingId, payload);
    } else {
      onAddMemory(payload);
    }
    setEditorOpen(false);
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
            Memory Management
          </h1>
          <p className="text-base sm:text-lg text-navy-600 mt-1.5 max-w-2xl">
            Curate photographs, family stories, and pinned shortcuts shown in Meera's Personal Memory Vault.
          </p>
        </div>
        <button
          type="button"
          onClick={openNewModal}
          className="min-h-12 px-6 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold inline-flex items-center gap-2 shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          <span>Curate New Memory</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-ivory-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-sm font-medium text-navy-700">
          <strong>{memories.length}</strong> stories curated •{' '}
          <strong className="text-teal-700">{memories.filter((m) => m.pinned).length}</strong>{' '}
          pinned to Patient Home
        </div>
        <div className="relative sm:w-72">
          <Search className="w-5 h-5 text-navy-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search curated stories..."
            aria-label="Search curated memories"
            className="w-full min-h-12 pl-12 pr-4 rounded-2xl bg-ivory-50 border border-ivory-300 text-sm text-navy-900 focus:bg-white focus:border-teal-700"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Images className="w-6 h-6" />}
          title="No curated memories found"
          description="Clear your search or add a new cherished family photograph for Meera."
          actionLabel="Curate New Memory"
          onAction={openNewModal}
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((mem) => (
            <article
              key={mem.id}
              className="rounded-[1.75rem] bg-white border border-ivory-200 p-4 sm:p-5 shadow-xs flex flex-col md:flex-row gap-5 items-start md:items-center"
            >
              <img
                src={mem.imageUrl}
                alt={mem.title}
                className="w-full md:w-44 h-40 md:h-32 rounded-2xl object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-ivory-100 text-xs font-semibold text-navy-700">
                    {mem.category} • {mem.year}
                  </span>
                  {mem.pinned && (
                    <span className="px-2.5 py-0.5 rounded-full bg-sage-100 text-teal-800 text-xs font-bold inline-flex items-center gap-1">
                      <Pin className="w-3 h-3" />
                      Pinned to Home
                    </span>
                  )}

                </div>
                <h2 className="font-display text-xl font-bold text-navy-900">{mem.title}</h2>
                <p className="text-sm text-navy-600 mt-1 line-clamp-2 leading-relaxed">
                  {mem.story}
                </p>
                <div className="text-xs text-navy-500 mt-2">
                  People: {mem.people.join(', ')} • Place: {mem.location}
                </div>
              </div>

              <div className="flex flex-wrap md:flex-col gap-2 w-full md:w-auto shrink-0">
                <button
                  type="button"
                  onClick={() => onUpdateMemory(mem.id, { pinned: !mem.pinned })}
                  className={`flex-1 md:flex-none min-h-12 px-4 rounded-2xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    mem.pinned
                      ? 'bg-sage-100 text-teal-800 hover:bg-sage-200'
                      : 'bg-ivory-100 text-navy-700 hover:bg-ivory-200'
                  }`}
                >
                  <Pin className="w-4 h-4" />
                  <span>{mem.pinned ? 'Pinned' : 'Pin to Home'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateMemory(mem.id, { scheduledPrompt: !mem.scheduledPrompt })
                  }
                  className={`flex-1 md:flex-none min-h-12 px-4 rounded-2xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    mem.scheduledPrompt
                      ? 'bg-lavender-50 text-lavender-700 border border-lavender-100'
                      : 'bg-ivory-100 text-navy-700 hover:bg-ivory-200'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{mem.scheduledPrompt ? 'Saathi Prompt On' : 'Prompt Off'}</span>
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEditModal(mem)}
                    aria-label={`Edit ${mem.title}`}
                    className="flex-1 min-w-12 min-h-12 px-3 rounded-2xl bg-ivory-100 hover:bg-ivory-200 text-navy-800 flex items-center justify-center cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(mem)}
                    aria-label={`Remove ${mem.title}`}
                    className="flex-1 min-w-12 min-h-12 px-3 rounded-2xl bg-coral-50 hover:bg-coral-100 text-coral-600 flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Create / Edit Memory Modal */}
      <Modal
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        title={editingId ? 'Edit Curated Memory' : 'Curate New Family Memory'}
        subtitle="Updates Meera's Personal Memory Vault immediately."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label htmlFor="cg-mem-title" className="block text-sm font-bold text-navy-900 mb-1.5">
              Title
            </label>
            <input
              id="cg-mem-title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900"
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="cg-mem-cat" className="block text-sm font-bold text-navy-900 mb-1.5">
                Category
              </label>
              <select
                id="cg-mem-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as MemoryCategory)}
                className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900"
              >
                <option value="Family">Family</option>
                <option value="Places">Places</option>
                <option value="Traditions">Traditions</option>
              </select>
            </div>
            <div>
              <label htmlFor="cg-mem-yr" className="block text-sm font-bold text-navy-900 mb-1.5">
                Year
              </label>
              <input
                id="cg-mem-yr"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900"
              />
            </div>
            <div>
              <label htmlFor="cg-mem-loc" className="block text-sm font-bold text-navy-900 mb-1.5">
                Location
              </label>
              <input
                id="cg-mem-loc"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900"
              />
            </div>
          </div>

          <div>
            <label htmlFor="cg-mem-ppl" className="block text-sm font-bold text-navy-900 mb-1.5">
              People Tagged
            </label>
            <input
              id="cg-mem-ppl"
              value={people}
              onChange={(e) => setPeople(e.target.value)}
              className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900"
            />
          </div>

          <div>
            <div className="block text-sm font-bold text-navy-900 mb-2">Cover Photo</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {COVER_IMAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.url}
                  type="button"
                  onClick={() => setImageUrl(opt.url)}
                  className={`rounded-2xl overflow-hidden border-2 text-left cursor-pointer ${
                    imageUrl === opt.url ? 'border-teal-700' : 'border-ivory-200'
                  }`}
                >
                  <img src={opt.url} alt={opt.label} className="w-full h-16 object-cover" />
                  <div className="px-2 py-1 text-[11px] font-semibold text-navy-800 truncate">
                    {opt.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="cg-mem-story" className="block text-sm font-bold text-navy-900 mb-1.5">
              Warm Narrative Story
            </label>
            <textarea
              id="cg-mem-story"
              required
              rows={3}
              value={story}
              onChange={(e) => setStory(e.target.value)}
              className="w-full p-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900"
            />
          </div>

          <div className="flex flex-wrap gap-5 pt-1">
            <label className="inline-flex items-center gap-2.5 text-sm font-semibold text-navy-800 cursor-pointer min-h-12">
              <input
                type="checkbox"
                checked={pinned}
                onChange={(e) => setPinned(e.target.checked)}
                className="w-5 h-5 accent-teal-700"
              />
              <span>Pin to Meera&apos;s Dashboard</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setEditorOpen(false)}
              className="min-h-12 px-5 rounded-2xl bg-ivory-100 hover:bg-ivory-200 text-navy-800 font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-12 px-6 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold cursor-pointer"
            >
              {editingId ? 'Save Changes' : 'Publish to Vault'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Remove this memory?"
        subtitle="This will remove the story from both Caregiver Management and Meera's Memory Vault."
        size="md"
      >
        {deleteTarget && (
          <div className="space-y-5">
            <div className="p-4 rounded-2xl bg-coral-50 border border-coral-100 text-sm text-navy-800">
              You are about to remove <strong>{deleteTarget.title}</strong>.
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="min-h-12 px-5 rounded-2xl bg-ivory-100 hover:bg-ivory-200 text-navy-800 font-semibold cursor-pointer"
              >
                Keep Memory
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteMemory(deleteTarget.id);
                  setDeleteTarget(null);
                }}
                className="min-h-12 px-6 rounded-2xl bg-coral-600 hover:bg-coral-500 text-white font-semibold cursor-pointer"
              >
                Remove Story
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
