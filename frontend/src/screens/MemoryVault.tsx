import React, { useState } from 'react';
import {
  Search,
  Plus,
  Heart,
  MapPin,
  Users,
  Calendar,
  Mic,
  Image as ImageIcon,
} from 'lucide-react';
import { COVER_IMAGE_OPTIONS } from '../data/demoData';
import { EmptyState, Modal } from '../components/ui/Primitives';
import type { MemoryCategory, MemoryItem, ScreenId } from '../types';

interface MemoryVaultProps {
  memories: MemoryItem[];
  selectedMemory: MemoryItem | null;
  onSelectMemory: (memory: MemoryItem | null) => void;
  onToggleFavorite: (id: string) => void;
  onAddMemory: (item: Omit<MemoryItem, 'id'>) => void;
  onAskSaathi: (topic: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

export default function MemoryVault({
  memories,
  selectedMemory,
  onSelectMemory,
  onToggleFavorite,
  onAddMemory,
  onAskSaathi,
}: MemoryVaultProps) {
  const [filter, setFilter] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [addModalOpen, setAddModalOpen] = useState(false);

  // Add Memory form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<MemoryCategory>('Family');
  const [newYear, setNewYear] = useState('2025');
  const [newPeople, setNewPeople] = useState('Meera, Ananya');
  const [newLocation, setNewLocation] = useState('Home');
  const [newStory, setNewStory] = useState('');
  const [newImage, setNewImage] = useState(COVER_IMAGE_OPTIONS[0].url);

  const filters = ['All', 'Family', 'Places', 'Traditions', 'Favorites'];

  const filtered = memories.filter((m) => {
    const matchesFilter =
      filter === 'All'
        ? true
        : filter === 'Favorites'
          ? m.favorite
          : m.category === filter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      q === '' ||
      m.title.toLowerCase().includes(q) ||
      m.story.toLowerCase().includes(q) ||
      m.people.some((p) => p.toLowerCase().includes(q));
    return matchesFilter && matchesQuery;
  });

  const handleCreateMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newStory.trim()) return;
    onAddMemory({
      title: newTitle.trim(),
      category: newCategory,
      year: newYear.trim() || '2025',
      people: newPeople
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean),
      location: newLocation.trim() || 'Family Home',
      story: newStory.trim(),
      imageUrl: newImage,
      pinned: true,
      favorite: true,
      hasVoiceNote: false,
      addedBy: 'Meera Sharma',
    });
    setNewTitle('');
    setNewStory('');
    setAddModalOpen(false);
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
            Personal Memory Vault
          </h1>
          <p className="text-base sm:text-lg text-navy-600 mt-2 max-w-2xl leading-relaxed">
            A serene keepsake gallery of beloved people, meaningful places, and family stories.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAddModalOpen(true)}
          className="min-h-12 px-6 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-5 h-5" />
          <span>Add a Memory</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-3xl border border-ivory-200 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter memories">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`min-h-12 px-4 rounded-2xl text-sm font-semibold transition-colors cursor-pointer ${
                filter === f
                  ? 'bg-teal-700 text-white'
                  : 'bg-ivory-100 text-navy-700 hover:bg-ivory-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="relative lg:w-72">
          <Search className="w-5 h-5 text-navy-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search people or stories..."
            aria-label="Search memories"
            className="w-full min-h-12 pl-12 pr-4 rounded-2xl bg-ivory-50 border border-ivory-300 text-base text-navy-900 placeholder:text-navy-500 focus:bg-white focus:border-teal-700 transition-colors"
          />
        </div>
      </div>

      {/* Editorial Memory Cards */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<ImageIcon className="w-6 h-6" />}
          title="No memories match this view"
          description="Try viewing all memories or add a new story with your family."
          actionLabel="View All Memories"
          onAction={() => {
            setFilter('All');
            setQuery('');
          }}
        />
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((memory) => (
            <article
              key={memory.id}
              className="group rounded-[2rem] bg-white border border-ivory-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={memory.imageUrl}
                  alt={memory.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 cursor-pointer"
                  onClick={() => onSelectMemory(memory)}
                />
                <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-navy-900/75 text-ivory-50 text-xs font-semibold backdrop-blur-xs">
                  {memory.category} • {memory.year}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleFavorite(memory.id)}
                  aria-label={memory.favorite ? 'Remove from favorites' : 'Mark as favorite'}
                  className={`absolute top-3.5 right-3.5 min-w-12 min-h-12 rounded-2xl flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer ${
                    memory.favorite
                      ? 'bg-coral-500 text-white'
                      : 'bg-white/90 text-navy-700 hover:bg-white'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${memory.favorite ? 'fill-current' : ''}`} />
                </button>
                
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-2xl font-bold text-navy-900">{memory.title}</h2>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-navy-600 mt-2">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-teal-700" />
                      {memory.people.join(', ')}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-coral-500" />
                      {memory.location}
                    </span>
                  </div>
                  <p className="text-base text-navy-700 mt-3 leading-relaxed line-clamp-3">
                    {memory.story}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-ivory-200 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectMemory(memory)}
                    className="flex-1 min-h-12 px-5 rounded-2xl bg-sage-100 hover:bg-sage-200/80 text-teal-800 font-semibold text-sm transition-colors cursor-pointer"
                  >
                    Open Full Story
                  </button>
                  <button
                    type="button"
                    onClick={() => onAskSaathi(`Tell me about "${memory.title}"`)}
                    className="min-h-12 px-4 rounded-2xl bg-lavender-50 hover:bg-lavender-100 text-lavender-700 font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Mic className="w-4 h-4" />
                    <span>Talk with Saathi</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Memory Detail Modal */}
      <Modal
        open={Boolean(selectedMemory)}
        onClose={() => {
          onSelectMemory(null);
        }}
        title={selectedMemory?.title ?? ''}
        subtitle={
          selectedMemory
            ? `${selectedMemory.location} • ${selectedMemory.year} • Added by ${selectedMemory.addedBy}`
            : undefined
        }
        size="xl"
      >
        {selectedMemory && (
          <div className="space-y-6">
            <img
              src={selectedMemory.imageUrl}
              alt={selectedMemory.title}
              className="w-full h-64 sm:h-80 object-cover rounded-3xl"
            />

            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 rounded-2xl bg-sage-50 border border-sage-200 text-sm font-semibold text-teal-800 inline-flex items-center gap-2">
                <Users className="w-4 h-4" />
                {selectedMemory.people.join(', ')}
              </span>
              <span className="px-4 py-2 rounded-2xl bg-ivory-100 border border-ivory-200 text-sm font-semibold text-navy-700 inline-flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {selectedMemory.year}
              </span>
              <span className="px-4 py-2 rounded-2xl bg-coral-50 border border-coral-100 text-sm font-semibold text-coral-600 inline-flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {selectedMemory.location}
              </span>
            </div>

            <p className="text-lg text-navy-800 leading-relaxed">{selectedMemory.story}</p>

            <div className="pt-2 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  const title = selectedMemory.title;
                  onSelectMemory(null);
                  onAskSaathi(`Tell me about "${title}"`);
                }}
                className="min-h-12 px-6 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Mic className="w-4 h-4" />
                <span>Reminisce with Voice Saathi</span>
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Memory Modal */}
      <Modal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Add a Cherished Memory"
        subtitle="Saved immediately to your Personal Memory Vault and synced with Caregiver Management."
      >
        <form onSubmit={handleCreateMemory} className="space-y-5">
          <div>
            <label htmlFor="mem-title" className="block text-sm font-bold text-navy-900 mb-1.5">
              Memory Title
            </label>
            <input
              id="mem-title"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g., Monsoon Afternoon in the Courtyard"
              className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900 focus:bg-white focus:border-teal-700"
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="mem-cat" className="block text-sm font-bold text-navy-900 mb-1.5">
                Category
              </label>
              <select
                id="mem-cat"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as MemoryCategory)}
                className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900"
              >
                <option value="Family">Family</option>
                <option value="Places">Places</option>
                <option value="Traditions">Traditions</option>
              </select>
            </div>
            <div>
              <label htmlFor="mem-year" className="block text-sm font-bold text-navy-900 mb-1.5">
                Year
              </label>
              <input
                id="mem-year"
                value={newYear}
                onChange={(e) => setNewYear(e.target.value)}
                className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900"
              />
            </div>
            <div>
              <label htmlFor="mem-loc" className="block text-sm font-bold text-navy-900 mb-1.5">
                Place
              </label>
              <input
                id="mem-loc"
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900"
              />
            </div>
          </div>

          <div>
            <label htmlFor="mem-people" className="block text-sm font-bold text-navy-900 mb-1.5">
              People in this Memory (comma separated)
            </label>
            <input
              id="mem-people"
              value={newPeople}
              onChange={(e) => setNewPeople(e.target.value)}
              className="w-full min-h-12 px-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900"
            />
          </div>

          <div>
            <div className="block text-sm font-bold text-navy-900 mb-2">Choose Cover Photograph</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {COVER_IMAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.url}
                  type="button"
                  onClick={() => setNewImage(opt.url)}
                  className={`rounded-2xl overflow-hidden border-2 text-left transition-all cursor-pointer ${
                    newImage === opt.url ? 'border-teal-700 ring-2 ring-teal-700/25' : 'border-ivory-200'
                  }`}
                >
                  <img src={opt.url} alt={opt.label} className="w-full h-18 object-cover" />
                  <div className="px-2 py-1.5 text-[11px] font-semibold text-navy-800 truncate">
                    {opt.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="mem-story" className="block text-sm font-bold text-navy-900 mb-1.5">
              Story Details
            </label>
            <textarea
              id="mem-story"
              required
              rows={3}
              value={newStory}
              onChange={(e) => setNewStory(e.target.value)}
              placeholder="Write a few warm sentences to help bring this moment to life..."
              className="w-full p-4 rounded-2xl border border-ivory-300 bg-ivory-50 text-base text-navy-900 focus:bg-white focus:border-teal-700"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setAddModalOpen(false)}
              className="min-h-12 px-5 rounded-2xl bg-ivory-100 hover:bg-ivory-200 text-navy-800 font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-12 px-6 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-semibold cursor-pointer"
            >
              Save to Memory Vault
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
