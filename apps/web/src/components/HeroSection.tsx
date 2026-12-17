import React from 'react';
import { ArrowRight, Sparkles, BookOpen, Key, ShieldCheck, Database, Compass, Atom } from 'lucide-react';

interface HeroSectionProps {
  onExploreVault: () => void;
  onReadDocs: () => void;
  onOpenAuth: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreVault,
  onReadDocs,
  onOpenAuth,
}) => {
  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Centered Editorial Composition with Radial Burgundy-to-Azure Diffusion */}
      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Prestige Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border border-[rgba(15,23,42,0.08)] mb-8 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#8b0000] animate-ping" />
          <span className="text-[11px] font-mono tracking-wider text-[#0f172a]/80 uppercase">
            ASTROPIC ENTERPRISE COGNITIVE PRESERVATION
          </span>
          <span className="text-gray-300">|</span>
          <span className="text-[11px] font-mono text-[#0284c7] font-semibold">
            v3.8 QUANTUM COHERENCE
          </span>
        </div>

        {/* Master Headline (Bodoni Moda Serif) */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-[#0f172a] font-normal leading-[1.08] mb-6">
          Your Memories. <br />
          <span className="italic font-light text-[#8b0000]">Your Legacy.</span> Beyond Time.
        </h1>

        {/* Supporting Description (Tenor Sans Body) */}
        <p className="font-sans text-base sm:text-lg md:text-xl text-[#0f172a]/75 max-w-3xl mx-auto leading-relaxed mb-10 font-normal">
          Preserve meaningful memories, explore scientific ideas, create personal AI experiences,
          and make human knowledge more accessible across generations with enterprise-grade
          epistemological rigor and 5D spacetime simulations.
        </p>

        {/* Dual Action Buttons (Standardized 36-40px consistent heights) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-14">
          <button
            onClick={onExploreVault}
            className="w-full sm:w-auto h-11 px-6 rounded-lg text-sm font-medium text-white bg-[#8b0000] hover:bg-[#700000] transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
          >
            <span>Enter the Memory Vault</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onOpenAuth}
            className="w-full sm:w-auto h-11 px-5 rounded-lg text-sm font-mono font-medium text-[#0f172a] bg-white/90 hover:bg-white border border-[rgba(15,23,42,0.12)] transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <Key className="w-4 h-4 text-[#8b0000]" />
            <span>Get API Access</span>
          </button>

          <button
            onClick={onReadDocs}
            className="w-full sm:w-auto h-11 px-5 rounded-lg text-sm font-mono font-medium text-[#0284c7] bg-[#0284c7]/10 hover:bg-[#0284c7]/15 border border-[#0284c7]/20 transition-all flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>Read Documentation</span>
          </button>
        </div>

        {/* Editorial Metrics Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-[rgba(15,23,42,0.07)]">
          <div className="glass-panel p-4 rounded-xl text-left border border-[rgba(15,23,42,0.06)]">
            <div className="text-[11px] font-mono text-[#0284c7] font-semibold uppercase">Cryptographic Isolation</div>
            <div className="text-xl font-serif text-[#0f172a] mt-0.5">Post-Quantum</div>
            <div className="text-[11px] text-[#0f172a]/60 mt-1">Zero-trust memory boundary</div>
          </div>

          <div className="glass-panel p-4 rounded-xl text-left border border-[rgba(15,23,42,0.06)]">
            <div className="text-[11px] font-mono text-[#8b0000] font-semibold uppercase">Scientific Accuracy</div>
            <div className="text-xl font-serif text-[#0f172a] mt-0.5">100% Deterministic</div>
            <div className="text-[11px] text-[#0f172a]/60 mt-1">Lorentz & Schwarzschild math</div>
          </div>

          <div className="glass-panel p-4 rounded-xl text-left border border-[rgba(15,23,42,0.06)]">
            <div className="text-[11px] font-mono text-[#0f172a]/70 font-semibold uppercase">Cognitive Provenance</div>
            <div className="text-xl font-serif text-[#0f172a] mt-0.5">Explicit Source</div>
            <div className="text-[11px] text-[#0f172a]/60 mt-1">No AI hallucination in legacy</div>
          </div>

          <div className="glass-panel p-4 rounded-xl text-left border border-[rgba(15,23,42,0.06)]">
            <div className="text-[11px] font-mono text-[#0284c7] font-semibold uppercase">Universal Inclusion</div>
            <div className="text-xl font-serif text-[#0f172a] mt-0.5">WCAG 2.2 AA</div>
            <div className="text-[11px] text-[#0f172a]/60 mt-1">Web Speech TTS & AAC boards</div>
          </div>
        </div>
      </div>
    </section>
  );
};
