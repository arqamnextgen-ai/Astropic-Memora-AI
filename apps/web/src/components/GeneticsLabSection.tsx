import React, { useState } from 'react';
import { Dna, Activity, Lock, RefreshCw, CheckCircle2 } from 'lucide-react';

const codonTable: Record<string, string> = {
  AUG: 'Met (Start)',
  UUU: 'Phe', UUC: 'Phe', UUA: 'Leu', UUG: 'Leu',
  UCU: 'Ser', UCC: 'Ser', UCA: 'Ser', UCG: 'Ser',
  UAU: 'Tyr', UAC: 'Tyr', UAA: 'STOP', UAG: 'STOP',
  UGU: 'Cys', UGC: 'Cys', UGA: 'STOP', UGG: 'Trp',
  CUU: 'Leu', CUC: 'Leu', CUA: 'Leu', CUG: 'Leu',
  CCU: 'Pro', CCC: 'Pro', CCA: 'Pro', CCG: 'Pro',
  CAU: 'His', CAC: 'His', CAA: 'Gln', CAG: 'Gln',
  CGU: 'Arg', CGC: 'Arg', CGA: 'Arg', CGG: 'Arg',
  AUU: 'Ile', AUC: 'Ile', AUA: 'Ile',
  ACU: 'Thr', ACC: 'Thr', ACA: 'Thr', ACG: 'Thr',
  AAU: 'Asn', AAC: 'Asn', AAA: 'Lys', AAG: 'Lys',
  AGU: 'Ser', AGC: 'Ser', AGA: 'Arg', AGG: 'Arg',
  GUU: 'Val', GUC: 'Val', GUA: 'Val', GUG: 'Val',
  GCU: 'Ala', GCC: 'Ala', GCA: 'Ala', GCG: 'Ala',
  GAU: 'Asp', GAC: 'Asp', GAA: 'Glu', GAG: 'Glu',
  GGU: 'Gly', GGC: 'Gly', GGA: 'Gly', GGG: 'Gly',
};

export const GeneticsLabSection: React.FC = () => {
  const [dnaInput, setDnaInput] = useState('ATGCGATCGTACGATCGCTAGCTAGCTA');

  // Sanitize DNA input (only A, T, C, G)
  const cleanDna = dnaInput.toUpperCase().replace(/[^ATCG]/g, '');

  // Calculate GC-content
  const gCount = (cleanDna.match(/G/g) || []).length;
  const cCount = (cleanDna.match(/C/g) || []).length;
  const gcPercent = cleanDna.length > 0 ? (((gCount + cCount) / cleanDna.length) * 100).toFixed(1) : '0';

  // Transcribe to mRNA (DNA A->U, T->A, C->G, G->C)
  const mrna = cleanDna
    .split('')
    .map((base) => {
      if (base === 'A') return 'U';
      if (base === 'T') return 'A';
      if (base === 'C') return 'G';
      if (base === 'G') return 'C';
      return '';
    })
    .join('');

  // Translate codons to Amino Acids
  const codons: string[] = [];
  for (let i = 0; i < mrna.length - 2; i += 3) {
    codons.push(mrna.slice(i, i + 3));
  }
  const aminoAcids = codons.map((c) => codonTable[c] || 'Unknown');

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 text-xs font-mono text-[#059669] font-semibold tracking-wider uppercase mb-1">
          <Dna className="w-3.5 h-3.5" />
          <span>Phase 14 · Genetics, Genomics & Bioinformatics Lab</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#0f172a]">
          3D DNA Double Helix & Sequence Analyzer
        </h2>
        <p className="text-sm text-[#0f172a]/70 font-sans mt-1">
          Real-time transcription, translation, and nucleotide GC-content calculation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sequence Analyzer */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[rgba(15,23,42,0.1)] shadow-md space-y-6">
          <div>
            <label className="block text-xs font-mono uppercase text-[#0f172a]/70 mb-2">
              Sense DNA Strand (5' → 3')
            </label>
            <input
              type="text"
              value={dnaInput}
              onChange={(e) => setDnaInput(e.target.value)}
              className="w-full px-4 py-2.5 text-xs font-mono rounded-lg border border-[rgba(15,23,42,0.15)] bg-white focus:outline-none focus:border-[#059669] tracking-wider"
              placeholder="Enter nucleotide sequence (A, T, C, G)..."
            />
            <span className="text-[10px] text-[#0f172a]/50 font-mono mt-1 block">
              Length: {cleanDna.length} base pairs
            </span>
          </div>

          {/* Biological Metrics */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-white/80 border border-[rgba(15,23,42,0.08)] text-center">
              <div className="text-[9px] font-mono text-[#0f172a]/50">GC-CONTENT</div>
              <div className="font-serif text-xl text-[#059669] font-bold">{gcPercent}%</div>
              <div className="text-[10px] text-[#0f172a]/50">Thermal stability</div>
            </div>

            <div className="p-3 rounded-xl bg-white/80 border border-[rgba(15,23,42,0.08)] text-center">
              <div className="text-[9px] font-mono text-[#0f172a]/50">mRNA LENGTH</div>
              <div className="font-serif text-xl text-[#0284c7] font-bold">{mrna.length} nt</div>
              <div className="text-[10px] text-[#0f172a]/50">{codons.length} codons</div>
            </div>

            <div className="p-3 rounded-xl bg-white/80 border border-[rgba(15,23,42,0.08)] text-center">
              <div className="text-[9px] font-mono text-[#0f172a]/50">PEPTIDE CHAIN</div>
              <div className="font-serif text-xl text-[#8b0000] font-bold">{aminoAcids.length} aa</div>
              <div className="text-[10px] text-[#0f172a]/50">Synthesized</div>
            </div>
          </div>

          {/* Transcribed mRNA */}
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-1">
            <span className="text-[10px] font-mono text-[#0284c7] font-semibold uppercase block">
              Transcribed mRNA Sequence (3' → 5')
            </span>
            <div className="font-mono text-xs text-[#0f172a] break-all tracking-wider">
              {mrna || '—'}
            </div>
          </div>

          {/* Translated Polypeptide */}
          <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/60 space-y-1">
            <span className="text-[10px] font-mono text-[#059669] font-semibold uppercase block">
              Translated Polypeptide (Amino Acids)
            </span>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {aminoAcids.length > 0 ? (
                aminoAcids.map((aa, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded text-[11px] font-mono bg-white border border-emerald-200 text-emerald-900 shadow-2xs"
                  >
                    {aa}
                  </span>
                ))
              ) : (
                <span className="text-xs text-gray-400 font-mono">No complete codons</span>
              )}
            </div>
          </div>

          {/* Genetic Privacy */}
          <div className="p-3 rounded-lg bg-white border border-gray-200 text-[11px] text-[#0f172a]/70 flex items-start gap-2">
            <Lock className="w-4 h-4 text-[#8b0000] shrink-0 mt-0.5" />
            <div>
              <strong>Genetic Privacy Guarantee:</strong> Personal biological data is strictly isolated.
              This module operates on synthetic or educational sequences only; no clinical diagnoses are generated.
            </div>
          </div>
        </div>

        {/* 3D Double Helix Graphic Projection */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[rgba(15,23,42,0.1)] shadow-md flex flex-col items-center justify-between">
          <div className="w-full text-left">
            <span className="text-[11px] font-mono text-[#0f172a]/60 uppercase">
              Watson-Crick Double Helix (B-DNA Model)
            </span>
            <h3 className="font-serif text-2xl text-[#0f172a] mt-1">Antiparallel Complementarity</h3>
          </div>

          {/* SVG Animated Helix */}
          <div className="w-full h-64 my-4 flex items-center justify-center">
            <svg className="w-full h-full" viewBox="0 0 400 220">
              {/* Helix strand A and B */}
              {Array.from({ length: 14 }).map((_, i) => {
                const x = 30 + i * 26;
                const phase = (i / 14) * Math.PI * 4;
                const y1 = 110 + Math.sin(phase) * 55;
                const y2 = 110 - Math.sin(phase) * 55;
                const isMajor = Math.sin(phase) > 0;

                return (
                  <g key={i}>
                    {/* Base pair connection */}
                    <line
                      x1={x}
                      y1={y1}
                      x2={x}
                      y2={y2}
                      stroke={i % 2 === 0 ? 'rgba(139,0,0,0.4)' : 'rgba(2,132,199,0.4)'}
                      strokeWidth="2.5"
                      strokeDasharray={isMajor ? 'none' : '2,2'}
                    />
                    {/* Phosphate backbone nodes */}
                    <circle cx={x} cy={y1} r="4.5" fill="#8b0000" />
                    <circle cx={x} cy={y2} r="4.5" fill="#0284c7" />
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="w-full grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-2.5 rounded-lg bg-white/70 border border-gray-200">
              <span className="text-[10px] text-[#8b0000] font-semibold">BASE PAIRING RULE</span>
              <div className="text-[#0f172a] mt-0.5">A = T (2 H-bonds)</div>
              <div className="text-[#0f172a]">G ≡ C (3 H-bonds)</div>
            </div>
            <div className="p-2.5 rounded-lg bg-white/70 border border-gray-200">
              <span className="text-[10px] text-[#0284c7] font-semibold">HELICAL DIMENSIONS</span>
              <div className="text-[#0f172a] mt-0.5">Diameter: 2.0 nm</div>
              <div className="text-[#0f172a]">Pitch: 3.4 nm (10.5 bp)</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
