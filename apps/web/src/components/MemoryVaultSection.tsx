import React, { useState } from 'react';
import { Database, Plus, Search, Filter, Calendar, Tag, User, MapPin, Share2, CheckCircle2, ShieldAlert } from 'lucide-react';

export interface MemoryItem {
  id: string;
  title: string;
  content: string;
  category: 'Childhood' | 'Education' | 'Family' | 'Career' | 'Beliefs' | 'Milestones';
  eventDate: string;
  people: string[];
  location?: string;
  provenance: 'Direct User Verified' | 'Extracted Document' | 'AI Inferred (Unverified)';
  tags: string[];
}

const initialMemories: MemoryItem[] = [
  {
    id: 'mem-1',
    title: 'Grandfather’s Workshop & The Mechanical Clock',
    content: 'Summer of 1998 in Shimla. Grandfather spent two weeks teaching me the gear ratios of an antique pendulum clock. He said: "Time doesn’t vanish when the weight drops; it just becomes memory."',
    category: 'Childhood',
    eventDate: '1998-07-14',
    people: ['Grandfather Amar', 'Self'],
    location: 'Shimla, India',
    provenance: 'Direct User Verified',
    tags: ['Family', 'Philosophy', 'Horology'],
  },
  {
    id: 'mem-2',
    title: 'First Quantum Computing Simulation Breakthrough',
    content: 'Successfully executed the 16-qubit quantum phase estimation circuit. Realized that entropy in memory systems can be mathematically bounded.',
    category: 'Career',
    eventDate: '2024-03-22',
    people: ['Dr. Elena Rostova', 'Self'],
    location: 'Geneva CERN Laboratory',
    provenance: 'Direct User Verified',
    tags: ['Physics', 'Quantum', 'Milestone'],
  },
  {
    id: 'mem-3',
    title: 'Family Recipe: Festive Saffron Infusion',
    content: 'Transcribed from handwritten parchment note dated 1947. Three threads of pure saffron steeped in warm milk at dawn during the autumn equinox.',
    category: 'Family',
    eventDate: '1947-10-12',
    people: ['Great Grandmother Sita'],
    location: 'Kashmir Valley',
    provenance: 'Extracted Document',
    tags: ['Tradition', 'Culinary', 'Heritage'],
  },
  {
    id: 'mem-4',
    title: 'Philosophical Reflection on Human Continuity',
    content: 'Recorded during evening walk: "We are not merely our biology; we are the resonant echoes of decisions, lessons, and kindness bequeathed to those who outlive us."',
    category: 'Beliefs',
    eventDate: '2025-11-04',
    people: ['Self'],
    provenance: 'Direct User Verified',
    tags: ['Legacy', 'Ethics', 'Consciousness'],
  },
];

export const MemoryVaultSection: React.FC = () => {
  const [memories, setMemories] = useState<MemoryItem[]>(initialMemories);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeView, setActiveView] = useState<'grid' | 'timeline' | 'graph'>('grid');

  // New Memory Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState<MemoryItem['category']>('Family');
  const [newEventDate, setNewEventDate] = useState('2026-10-16');
  const [newTags, setNewTags] = useState('Personal, Heritage');

  const filteredMemories = memories.filter((m) => {
    const matchesSearch =
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || m.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCreateMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const newMem: MemoryItem = {
      id: `mem-${Date.now()}`,
      title: newTitle.trim(),
      content: newContent.trim(),
      category: newCategory,
      eventDate: newEventDate,
      people: ['Self'],
      provenance: 'Direct User Verified',
      tags: newTags.split(',').map((t) => t.trim()),
    };

    setMemories([newMem, ...memories]);
    setIsModalOpen(false);
    setNewTitle('');
    setNewContent('');
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-[rgba(15,23,42,0.08)]">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#8b0000] font-semibold tracking-wider uppercase mb-1">
            <Database className="w-3.5 h-3.5" />
            <span>Phase 4 · Personal Memory Vault</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#0f172a]">
            Cognitive Repository & Life Graph
          </h2>
          <p className="text-sm text-[#0f172a]/70 font-sans mt-1">
            Encrypted personal memories, provenance tracking, and interactive chronological timelines.
          </p>
        </div>

        <div className="mt-4 md:mt-0 flex items-center gap-2">
          {/* View Switcher */}
          <div className="flex bg-[#f1f1ed] p-1 rounded-lg text-xs font-mono">
            <button
              onClick={() => setActiveView('grid')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                activeView === 'grid' ? 'bg-white text-[#0f172a] shadow-sm font-semibold' : 'text-[#0f172a]/60'
              }`}
            >
              Cards
            </button>
            <button
              onClick={() => setActiveView('timeline')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                activeView === 'timeline' ? 'bg-white text-[#0f172a] shadow-sm font-semibold' : 'text-[#0f172a]/60'
              }`}
            >
              Timeline
            </button>
            <button
              onClick={() => setActiveView('graph')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                activeView === 'graph' ? 'bg-white text-[#0f172a] shadow-sm font-semibold' : 'text-[#0f172a]/60'
              }`}
            >
              Semantic Graph
            </button>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="h-9 px-4 rounded-lg text-xs font-medium text-white bg-[#8b0000] hover:bg-[#700000] transition-all flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Preserve New Memory</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-[#0f172a]/40" />
          <input
            type="text"
            placeholder="Search memories by keyword, person, place, or concept..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-lg glass-panel border border-[rgba(15,23,42,0.1)] focus:outline-none focus:border-[#8b0000]"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {['All', 'Childhood', 'Education', 'Family', 'Career', 'Beliefs', 'Milestones'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-[#0f172a] text-white font-medium'
                  : 'glass-panel text-[#0f172a]/70 hover:text-[#0f172a]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* VIEW A: Cards Grid */}
      {activeView === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredMemories.map((m) => (
            <article
              key={m.id}
              className="glass-panel p-6 rounded-2xl border border-[rgba(15,23,42,0.08)] hover:border-[rgba(139,0,0,0.25)] transition-all shadow-sm hover:shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#8b0000] font-semibold bg-[#8b0000]/10 px-2.5 py-0.5 rounded-full">
                    {m.category}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] font-mono text-[#0f172a]/50">
                    <Calendar className="w-3 h-3" />
                    <span>{m.eventDate}</span>
                  </div>
                </div>

                <h3 className="font-serif text-xl text-[#0f172a] font-normal mb-2 leading-snug">
                  {m.title}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-[#0f172a]/75 leading-relaxed mb-4">
                  "{m.content}"
                </p>
              </div>

              <div className="pt-3 border-t border-[rgba(15,23,42,0.06)] flex flex-wrap items-center justify-between gap-2 text-[11px]">
                {/* Provenance Badge */}
                <div className="flex items-center gap-1.5 font-mono">
                  {m.provenance === 'Direct User Verified' ? (
                    <span className="inline-flex items-center gap-1 text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span>Direct Verified</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      <ShieldAlert className="w-3 h-3 text-amber-600" />
                      <span>{m.provenance}</span>
                    </span>
                  )}
                </div>

                {/* Tags */}
                <div className="flex items-center gap-1 text-[#0284c7]">
                  <Tag className="w-3 h-3" />
                  <span className="font-mono text-[10px]">{m.tags.join(', ')}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* VIEW B: Interactive Timeline */}
      {activeView === 'timeline' && (
        <div className="glass-panel p-8 rounded-2xl border border-[rgba(15,23,42,0.08)] relative">
          <div className="absolute left-8 top-10 bottom-10 w-0.5 bg-gradient-to-b from-[#8b0000] via-[#0284c7] to-[#0f172a]" />

          <div className="space-y-8 pl-10">
            {filteredMemories.map((m) => (
              <div key={m.id} className="relative group">
                {/* Timeline Node Dot */}
                <div className="absolute -left-12 top-1.5 w-4 h-4 rounded-full bg-[#fbfbf9] border-2 border-[#8b0000] group-hover:scale-125 transition-transform" />

                <div className="glass-panel p-5 rounded-xl border border-[rgba(15,23,42,0.07)] hover:border-[#8b0000]/30 transition-all">
                  <div className="flex items-center justify-between text-xs font-mono text-[#8b0000] font-semibold mb-1">
                    <span>{m.eventDate} · {m.category}</span>
                    <span className="text-[10px] text-[#0f172a]/50">{m.provenance}</span>
                  </div>
                  <h4 className="font-serif text-lg text-[#0f172a] mb-1">{m.title}</h4>
                  <p className="text-xs text-[#0f172a]/70 leading-relaxed">{m.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW C: Semantic Memory Graph Canvas */}
      {activeView === 'graph' && (
        <div className="glass-panel p-6 rounded-2xl border border-[rgba(15,23,42,0.08)] text-center">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono uppercase text-[#0f172a]/60">
              Interactive Cognitive Knowledge Graph (Force-Directed Projection)
            </span>
            <span className="text-xs font-mono text-[#0284c7]">4 Entities · 8 Relations</span>
          </div>

          <div className="w-full h-80 bg-white/60 rounded-xl border border-[rgba(15,23,42,0.07)] relative overflow-hidden flex items-center justify-center">
            {/* Interactive Graph Simulation Nodes */}
            <svg className="w-full h-full absolute inset-0">
              <line x1="20%" y1="35%" x2="50%" y2="50%" stroke="rgba(15,23,42,0.15)" strokeWidth="1.5" strokeDasharray="3,3" />
              <line x1="80%" y1="30%" x2="50%" y2="50%" stroke="rgba(139,0,0,0.3)" strokeWidth="1.5" />
              <line x1="30%" y1="75%" x2="50%" y2="50%" stroke="rgba(2,132,199,0.3)" strokeWidth="1.5" />
              <line x1="75%" y1="70%" x2="50%" y2="50%" stroke="rgba(15,23,42,0.15)" strokeWidth="1.5" />
            </svg>

            {/* Central Node */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 rounded-2xl bg-[#0f172a] text-white shadow-xl text-center">
              <div className="text-[10px] font-mono text-[#0284c7] font-semibold uppercase">Ego Center</div>
              <div className="font-serif text-sm">Self (Consciousness Core)</div>
            </div>

            {/* Satellite Nodes */}
            <div className="absolute top-[28%] left-[16%] p-3 rounded-xl glass-panel border border-[rgba(15,23,42,0.1)] text-xs text-left">
              <span className="text-[9px] font-mono text-[#8b0000]">PEOPLE</span>
              <div className="font-semibold text-[#0f172a]">Grandfather Amar</div>
              <div className="text-[10px] text-[#0f172a]/60">Shimla 1998</div>
            </div>

            <div className="absolute top-[22%] right-[16%] p-3 rounded-xl glass-panel border border-[rgba(15,23,42,0.1)] text-xs text-left">
              <span className="text-[9px] font-mono text-[#0284c7]">BREAKTHROUGH</span>
              <div className="font-semibold text-[#0f172a]">Quantum QPE 16-Qubit</div>
              <div className="text-[10px] text-[#0f172a]/60">CERN Lab 2024</div>
            </div>

            <div className="absolute bottom-[20%] left-[24%] p-3 rounded-xl glass-panel border border-[rgba(15,23,42,0.1)] text-xs text-left">
              <span className="text-[9px] font-mono text-emerald-700">HERITAGE</span>
              <div className="font-semibold text-[#0f172a]">Saffron Infusion 1947</div>
              <div className="text-[10px] text-[#0f172a]/60">Parchment Archive</div>
            </div>

            <div className="absolute bottom-[20%] right-[20%] p-3 rounded-xl glass-panel border border-[rgba(15,23,42,0.1)] text-xs text-left">
              <span className="text-[9px] font-mono text-purple-700">REFLECTIONS</span>
              <div className="font-semibold text-[#0f172a]">Continuity of Kindness</div>
              <div className="text-[10px] text-[#0f172a]/60">November 2025</div>
            </div>
          </div>
        </div>
      )}

      {/* Memory Creation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="glass-panel bg-[#fbfbf9] p-6 sm:p-8 rounded-2xl max-w-lg w-full border border-[rgba(15,23,42,0.15)] shadow-2xl">
            <h3 className="font-serif text-2xl text-[#0f172a] mb-2">Preserve a Living Memory</h3>
            <p className="text-xs text-[#0f172a]/70 font-sans mb-6">
              Recorded memories are encrypted with tenant isolation and cryptographic provenance logs.
            </p>

            <form onSubmit={handleCreateMemory} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase text-[#0f172a]/70 mb-1">
                  Title / Event Identifier
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., The evening on Lake Geneva discussing relativity"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[rgba(15,23,42,0.15)] bg-white focus:outline-none focus:border-[#8b0000]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-[#0f172a]/70 mb-1">
                  Memory Narrative / Story
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Record your words, reflections, lessons, or sensory details..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[rgba(15,23,42,0.15)] bg-white focus:outline-none focus:border-[#8b0000]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-[#0f172a]/70 mb-1">
                    Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[rgba(15,23,42,0.15)] bg-white"
                  >
                    <option value="Childhood">Childhood</option>
                    <option value="Education">Education</option>
                    <option value="Family">Family</option>
                    <option value="Career">Career</option>
                    <option value="Beliefs">Beliefs</option>
                    <option value="Milestones">Milestones</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#0f172a]/70 mb-1">
                    Event Date
                  </label>
                  <input
                    type="date"
                    value={newEventDate}
                    onChange={(e) => setNewEventDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[rgba(15,23,42,0.15)] bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-[#0f172a]/70 mb-1">
                  Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={newTags}
                  onChange={(e) => setNewTags(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[rgba(15,23,42,0.15)] bg-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-[rgba(15,23,42,0.08)]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs rounded-lg border border-gray-300 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-medium rounded-lg text-white bg-[#8b0000] hover:bg-[#700000] shadow-sm"
                >
                  Save to Vault
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
