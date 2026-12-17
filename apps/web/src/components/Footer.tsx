import React from 'react';
import { Shield, Sparkles, BookOpen, Globe, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[rgba(251,251,249,0.95)] border-t border-[rgba(15,23,42,0.08)] py-16 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand & Philosophy */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#8b0000] via-[#500000] to-[#0284c7] p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-[#0f172a] rounded-[6px] flex items-center justify-center">
                  <span className="font-serif italic text-white font-bold text-base">M</span>
                </div>
              </div>
              <span className="font-serif text-lg tracking-tight font-semibold text-[#0f172a]">
                ASTROPIC MEMORA AI
              </span>
            </div>
            <p className="text-xs text-[#0f172a]/70 font-sans leading-relaxed">
              Your Memories. Your Legacy. Beyond Time. Enterprise-grade cognitive preservation, 5D spacetime simulations, and universal accessibility.
            </p>
            <div className="text-[11px] font-mono text-[#0284c7]">
              Epistemological Rigor · WCAG 2.2 AA
            </div>
          </div>

          {/* Col 2: Memory & Intelligence */}
          <div className="space-y-2 text-xs">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#8b0000] font-semibold mb-3">
              Cognitive Vault
            </h4>
            <ul className="space-y-2 text-[#0f172a]/75">
              <li>
                <button onClick={() => onNavigate('vault')} className="hover:text-[#8b0000] transition-colors">
                  Personal Memory Vault
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('legacy')} className="hover:text-[#8b0000] transition-colors">
                  Digital Legacy Profiles
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('chat')} className="hover:text-[#8b0000] transition-colors">
                  9-Mode Grounded AI Chat
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('agent')} className="hover:text-[#8b0000] transition-colors">
                  Personal AI Agent & Tools
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Scientific Simulations */}
          <div className="space-y-2 text-xs">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#0284c7] font-semibold mb-3">
              Scientific Laboratories
            </h4>
            <ul className="space-y-2 text-[#0f172a]/75">
              <li>
                <button onClick={() => onNavigate('physics')} className="hover:text-[#8b0000] transition-colors">
                  Special Relativity & Time Dilation
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('physics')} className="hover:text-[#8b0000] transition-colors">
                  Black Hole Event Horizon
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('neuroscience')} className="hover:text-[#8b0000] transition-colors">
                  Neuroscience & Hodgkin-Huxley
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('genetics')} className="hover:text-[#8b0000] transition-colors">
                  3D DNA Helix & Translation
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('studio4d')} className="hover:text-[#8b0000] transition-colors">
                  4D Tesseract Simulation Studio
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Inclusion & Compliance */}
          <div className="space-y-2 text-xs">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#059669] font-semibold mb-3">
              Inclusion & Standards
            </h4>
            <ul className="space-y-2 text-[#0f172a]/75">
              <li>
                <button onClick={() => onNavigate('accessibility')} className="hover:text-[#8b0000] transition-colors">
                  Accessibility Center (WCAG 2.2 AA)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('accessibility')} className="hover:text-[#8b0000] transition-colors">
                  Web Speech API Voice Synthesizer
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('research')} className="hover:text-[#8b0000] transition-colors">
                  Peer-Reviewed Research Library
                </button>
              </li>
              <li>
                <span className="text-[#0f172a]/50">NIST FIPS 203 Post-Quantum Encryption</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Epistemological Disclaimers */}
        <div className="pt-8 border-t border-[rgba(15,23,42,0.07)] text-[11px] text-[#0f172a]/60 leading-relaxed font-sans space-y-2">
          <p>
            <strong>Epistemological Disclaimer:</strong> Astropic Memora AI adheres to rigorous scientific truthfulness. Scientific simulation modules (relativistic kinematic calculators, Schwarzschild metric models, Hodgkin-Huxley electrophysiology, DNA codon analyzers) reflect validated mathematical formulas. Higher-dimensional 4D/5D geometries are mathematical projections. The system does not claim to manufacture physical time travel or extract human consciousness into silicon.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-[rgba(15,23,42,0.05)] text-[11px] font-mono text-[#0f172a]/50">
            <span>© 2026 ASTROPIC MEMORA AI. All rights reserved.</span>
            <span>Astropic Core Design Language: Editorial Luxury (#fbfbf9 / #8b0000 / #0284c7)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
