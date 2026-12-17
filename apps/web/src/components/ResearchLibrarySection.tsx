import React, { useState } from 'react';
import { BookOpen, ExternalLink, Search, CheckCircle2, Bookmark, FileText } from 'lucide-react';

interface ResearchPaper {
  id: string;
  title: string;
  authors: string;
  year: number;
  journal: string;
  discipline: 'Physics' | 'Neuroscience' | 'Genetics' | 'Cognitive Science';
  doiOrCitation: string;
  abstractSummary: string;
  epistemologicalGrade: 'Foundational Proof' | 'Validated Model' | 'Theoretical Framework';
}

const papers: ResearchPaper[] = [
  {
    id: 'paper-1',
    title: 'Zur Elektrodynamik bewegter Körper (On the Electrodynamics of Moving Bodies)',
    authors: 'Albert Einstein',
    year: 1905,
    journal: 'Annalen der Physik, 17(10), 891–921',
    discipline: 'Physics',
    doiOrCitation: 'Annalen der Physik 322 (10): 891–921',
    abstractSummary: 'Introduced the theory of Special Relativity, establishing that the laws of physics are invariant in all inertial frames and the speed of light in vacuum is constant regardless of motion of light source.',
    epistemologicalGrade: 'Foundational Proof',
  },
  {
    id: 'paper-2',
    title: 'Über das Gravitationsfeld eines Massenpunktes nach der Einsteinschen Theorie',
    authors: 'Karl Schwarzschild',
    year: 1916,
    journal: 'Sitzungsberichte der Königlich Preußischen Akademie der Wissenschaften',
    discipline: 'Physics',
    doiOrCitation: 'Sitzungsberichte 189–196 (1916)',
    abstractSummary: 'First exact solution to Einstein field equations in General Relativity for a non-rotating, spherically symmetric mass, establishing the Schwarzschild radius event horizon.',
    epistemologicalGrade: 'Foundational Proof',
  },
  {
    id: 'paper-3',
    title: 'A Quantitative Description of Membrane Current and Its Application to Conduction and Excitation in Nerve',
    authors: 'Alan L. Hodgkin, Andrew F. Huxley',
    year: 1952,
    journal: 'The Journal of Physiology, 117(4), 500–544',
    discipline: 'Neuroscience',
    doiOrCitation: 'doi:10.1113/jphysiol.1952.sp004764',
    abstractSummary: 'Nobel-prize winning differential equations modeling the initiation and propagation of action potentials in the squid giant axon via voltage-gated sodium and potassium conductances.',
    epistemologicalGrade: 'Validated Model',
  },
  {
    id: 'paper-4',
    title: 'Molecular Structure of Nucleic Acids: A Structure for Deoxyribose Nucleic Acid',
    authors: 'James D. Watson, Francis H. C. Crick',
    year: 1953,
    journal: 'Nature, 171, 737–738',
    discipline: 'Genetics',
    doiOrCitation: 'doi:10.1038/171737a0',
    abstractSummary: 'Deduced the double-helical structure of DNA based on Rosalind Franklin and Maurice Wilkins X-ray diffraction data, illustrating specific base pairing (A=T, G≡C).',
    epistemologicalGrade: 'Foundational Proof',
  },
  {
    id: 'paper-5',
    title: 'Wormholes in Spacetime and Their Use for Interstellar Travel: A Tool for Teaching General Relativity',
    authors: 'Michael S. Morris, Kip S. Thorne',
    year: 1988,
    journal: 'American Journal of Physics, 56(5), 395–412',
    discipline: 'Physics',
    doiOrCitation: 'doi:10.1119/1.15620',
    abstractSummary: 'Theoretical mathematical exploration of traversable wormholes requiring negative energy densities (exotic matter), rigorously demarcated as hypothetical solutions.',
    epistemologicalGrade: 'Theoretical Framework',
  },
];

export const ResearchLibrarySection: React.FC = () => {
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('All');
  const [search, setSearch] = useState('');

  const filteredPapers = papers.filter((p) => {
    const matchesDisc = selectedDiscipline === 'All' || p.discipline === selectedDiscipline;
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.authors.toLowerCase().includes(search.toLowerCase()) ||
      p.abstractSummary.toLowerCase().includes(search.toLowerCase());
    return matchesDisc && matchesSearch;
  });

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-xs font-mono text-[#0369a1] font-semibold tracking-wider uppercase mb-1">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Phase 25 · Scientific Research Library & Bibliography</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#0f172a]">
          Scholarly Evidence & Verified Literature
        </h2>
        <p className="text-sm text-[#0f172a]/70 font-sans mt-1">
          Peer-reviewed foundation papers with verifiable citations and zero synthetic or fabricated references.
        </p>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-[#0f172a]/40" />
          <input
            type="text"
            placeholder="Search papers by author, title, or discovery..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-lg glass-panel border border-[rgba(15,23,42,0.1)] focus:outline-none focus:border-[#0369a1]"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {['All', 'Physics', 'Neuroscience', 'Genetics'].map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDiscipline(d)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all ${
                selectedDiscipline === d
                  ? 'bg-[#0f172a] text-white font-medium'
                  : 'glass-panel text-[#0f172a]/70 hover:text-[#0f172a]'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Papers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredPapers.map((paper) => (
          <article
            key={paper.id}
            className="glass-panel p-6 rounded-2xl border border-[rgba(15,23,42,0.08)] hover:border-[#0369a1]/30 transition-all shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#0f172a]/50 mb-2">
                <span className="text-[#0369a1] font-semibold">{paper.discipline} · {paper.year}</span>
                <span className="bg-blue-50 text-blue-800 px-2 py-0.5 rounded text-[10px] border border-blue-200">
                  {paper.epistemologicalGrade}
                </span>
              </div>

              <h3 className="font-serif text-lg text-[#0f172a] font-normal leading-snug mb-1">
                {paper.title}
              </h3>

              <div className="text-xs font-medium text-[#8b0000] font-sans mb-3">
                {paper.authors} — <span className="italic text-[#0f172a]/60">{paper.journal}</span>
              </div>

              <p className="text-xs text-[#0f172a]/75 font-sans leading-relaxed mb-4">
                {paper.abstractSummary}
              </p>
            </div>

            <div className="pt-3 border-t border-[rgba(15,23,42,0.06)] flex items-center justify-between text-xs font-mono text-[#0f172a]/50">
              <span className="text-[10px] truncate max-w-[240px]">{paper.doiOrCitation}</span>
              <span className="text-emerald-700 flex items-center gap-1 text-[11px]">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Verified Reference</span>
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
