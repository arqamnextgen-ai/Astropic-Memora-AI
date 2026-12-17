import React, { useState } from 'react';
import { Brain, Activity, Zap, Info, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface BrainRegion {
  id: string;
  name: string;
  latin: string;
  role: string;
  memoryFunction: string;
  color: string;
}

const brainRegions: BrainRegion[] = [
  {
    id: 'hippocampus',
    name: 'Hippocampus',
    latin: 'Cornu Ammonis',
    role: 'Central hub for converting short-term sensory experiences into long-term declarative memories.',
    memoryFunction: 'Episodic indexing & spatial map consolidation (Place cells & grid networks).',
    color: '#8b0000',
  },
  {
    id: 'frontal',
    name: 'Frontal Cortex',
    latin: 'Cortex Frontalis',
    role: 'Executive planning, working memory maintenance, cognitive flexibility, and moral reasoning.',
    memoryFunction: 'Working memory buffer (phonological loop & visuospatial sketchpad).',
    color: '#0284c7',
  },
  {
    id: 'temporal',
    name: 'Temporal Lobe',
    latin: 'Lobus Temporalis',
    role: 'Auditory processing, language comprehension (Wernicke area), and semantic knowledge storage.',
    memoryFunction: 'Storage of factual concepts, word meanings, and auditory memory traces.',
    color: '#059669',
  },
  {
    id: 'amygdala',
    name: 'Amygdala',
    latin: 'Corpus Amygdaloideum',
    role: 'Emotional valence tagging, fear conditioning, and fight-or-flight associative memory.',
    memoryFunction: 'Emotional arousal enhances memory consolidation via adrenergic signaling.',
    color: '#d97706',
  },
  {
    id: 'cerebellum',
    name: 'Cerebellum',
    latin: 'Cerebellum',
    role: 'Motor coordination, fine sensorimotor calibration, and procedural learning.',
    memoryFunction: 'Procedural non-declarative memory (riding a bicycle, musical instruments).',
    color: '#7c3aed',
  },
];

export const NeuroscienceLabSection: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<BrainRegion>(brainRegions[0]);
  const [stimulusCurrent, setStimulusCurrent] = useState<number>(12); // in pA or arbitrary current unit
  const [refractoryPeriodMs, setRefractoryPeriodMs] = useState<number>(3);

  // Neuron Spike Simulation (Leaky Integrate-and-Fire model)
  // Threshold = -55mV, Rest = -70mV, Reset = -75mV, Spike Peak = +30mV
  const threshold = -55;
  const rest = -70;
  const spikeRateHz = stimulusCurrent > 8 ? Math.min(85, Math.round((stimulusCurrent - 8) * 4.2)) : 0;

  // Generate 60-point waveform path for SVG
  const waveformPoints = Array.from({ length: 60 }, (_, i) => {
    let vm = rest;
    if (spikeRateHz > 0) {
      const period = Math.max(4, Math.round(60 / (spikeRateHz / 10)));
      const phase = i % period;
      if (phase === period - 1) {
        vm = 30; // action potential peak
      } else if (phase === period - 2) {
        vm = threshold; // threshold trigger
      } else if (phase === 0) {
        vm = -75; // hyperpolarization
      } else {
        vm = rest + (phase / period) * (threshold - rest); // subthreshold depolarization
      }
    }
    // Map -80mV to 120px SVG height
    const y = 130 - ((vm + 80) / 120) * 110;
    return `${i * 10},${y}`;
  }).join(' ');

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 text-xs font-mono text-[#0284c7] font-semibold tracking-wider uppercase mb-1">
          <Brain className="w-3.5 h-3.5" />
          <span>Phase 13 · Human Brain & Neuroscience Laboratory</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#0f172a]">
          Neuroanatomy & Electrophysiology Simulator
        </h2>
        <p className="text-sm text-[#0f172a]/70 font-sans mt-1">
          Explore memory consolidation structures and simulate real neuronal action potential spikes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* SUBSECTION 1: Anatomical Brain Explorer */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[rgba(15,23,42,0.1)] shadow-md flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-mono text-[#8b0000] font-semibold uppercase bg-[#8b0000]/10 px-2.5 py-0.5 rounded">
              Functional Neuroanatomy
            </span>
            <h3 className="font-serif text-2xl text-[#0f172a] mt-2 mb-4">
              Select Cortical or Subcortical Structure
            </h3>

            {/* Region Buttons */}
            <div className="flex flex-wrap gap-2 mb-6">
              {brainRegions.map((region) => (
                <button
                  key={region.id}
                  onClick={() => setSelectedRegion(region)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all border ${
                    selectedRegion.id === region.id
                      ? 'bg-[#0f172a] text-white border-[#0f172a] shadow-sm font-semibold'
                      : 'glass-panel text-[#0f172a]/80 hover:text-[#0f172a]'
                  }`}
                >
                  <span
                    className="inline-block w-2 h-2 rounded-full mr-1.5"
                    style={{ backgroundColor: region.color }}
                  />
                  <span>{region.name}</span>
                </button>
              ))}
            </div>

            {/* Region Details Panel */}
            <div className="p-5 rounded-xl bg-white/90 border border-[rgba(15,23,42,0.08)] shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <div>
                  <h4 className="font-serif text-lg text-[#0f172a]">{selectedRegion.name}</h4>
                  <span className="text-[11px] font-mono italic text-[#0f172a]/50">
                    {selectedRegion.latin}
                  </span>
                </div>
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: selectedRegion.color }}
                />
              </div>

              <div>
                <span className="text-[10px] font-mono text-[#0f172a]/50 uppercase block mb-0.5">
                  General Physiological Function
                </span>
                <p className="text-xs text-[#0f172a]/80 leading-relaxed font-sans">
                  {selectedRegion.role}
                </p>
              </div>

              <div className="pt-2 border-t border-gray-100">
                <span className="text-[10px] font-mono text-[#8b0000] font-semibold uppercase block mb-0.5">
                  Role in Memory & Legacy Preservation
                </span>
                <p className="text-xs text-[#0f172a]/80 leading-relaxed font-sans">
                  {selectedRegion.memoryFunction}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 p-3 rounded-lg bg-gray-50 border border-gray-200 text-[11px] text-[#0f172a]/70">
            <strong>Scientific Principle:</strong> Complex episodic memories are not stored in a single localized neuron, but rather across synchronized, distributed synaptic ensembles.
          </div>
        </div>

        {/* SUBSECTION 2: Leaky Integrate-and-Fire Electrophysiology */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[rgba(15,23,42,0.1)] shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-mono text-[#0284c7] font-semibold uppercase bg-[#0284c7]/10 px-2.5 py-0.5 rounded">
                Electrophysiology Simulator
              </span>
              <span className="text-xs font-mono text-[#0284c7]">
                Spike Freq: <strong>{spikeRateHz} Hz</strong>
              </span>
            </div>

            <h3 className="font-serif text-2xl text-[#0f172a] mb-2">
              Action Potential Waveform (V_m)
            </h3>
            <p className="text-xs text-[#0f172a]/70 leading-relaxed mb-6 font-sans">
              Adjust the depolarizing injection current I_inj to trigger threshold crossings (-55 mV) and evoke all-or-none Hodgkin-Huxley action potential spikes.
            </p>

            {/* Stimulus Slider */}
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#0f172a]/80">INJECTION CURRENT (I_inj)</span>
                <span className="text-[#8b0000] font-bold">{stimulusCurrent} pA</span>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                step="1"
                value={stimulusCurrent}
                onChange={(e) => setStimulusCurrent(parseInt(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#8b0000]"
              />
              <div className="flex justify-between text-[10px] font-mono text-[#0f172a]/40">
                <span>0 pA (Silent)</span>
                <span>8 pA (Threshold)</span>
                <span>20 pA (Tonic Firing)</span>
                <span>30 pA</span>
              </div>
            </div>

            {/* Oscilloscope SVG Waveform */}
            <div className="h-44 w-full bg-[#0f172a] rounded-xl relative overflow-hidden p-2 flex flex-col justify-between mb-4">
              {/* Grid lines */}
              <div className="absolute inset-0 grid grid-rows-4 grid-cols-6 pointer-events-none opacity-15 border border-white">
                {Array.from({ length: 24 }).map((_, i) => (
                  <div key={i} className="border border-white/20" />
                ))}
              </div>

              {/* Threshold indicator line */}
              <div className="absolute top-[48%] left-0 right-0 border-t border-dashed border-red-400/40 text-[9px] font-mono text-red-300 pl-2">
                Threshold: -55 mV
              </div>

              {/* Rest indicator line */}
              <div className="absolute top-[75%] left-0 right-0 border-t border-dashed border-sky-400/30 text-[9px] font-mono text-sky-300 pl-2">
                Rest: -70 mV
              </div>

              <svg className="w-full h-full relative z-10" viewBox="0 0 600 130" preserveAspectRatio="none">
                <polyline
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={waveformPoints}
                />
              </svg>

              <div className="flex justify-between text-[10px] font-mono text-white/50 relative z-10 px-1">
                <span>0 ms</span>
                <span>25 ms</span>
                <span>50 ms</span>
                <span>75 ms</span>
                <span>100 ms</span>
              </div>
            </div>

            {/* Telemetry readouts */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2 rounded-lg bg-white/80 border border-[rgba(15,23,42,0.08)]">
                <div className="text-[9px] font-mono text-[#0f172a]/50">RESTING POTENTIAL</div>
                <div className="font-serif text-sm font-semibold text-[#0f172a]">-70 mV</div>
              </div>
              <div className="p-2 rounded-lg bg-white/80 border border-[rgba(15,23,42,0.08)]">
                <div className="text-[9px] font-mono text-[#0f172a]/50">FIRING STATE</div>
                <div className="font-serif text-sm font-semibold text-[#8b0000]">
                  {spikeRateHz > 0 ? 'Tonic Spikes' : 'Subthreshold'}
                </div>
              </div>
              <div className="p-2 rounded-lg bg-white/80 border border-[rgba(15,23,42,0.08)]">
                <div className="text-[9px] font-mono text-[#0f172a]/50">REFRACTORY PERIOD</div>
                <div className="font-serif text-sm font-semibold text-[#0284c7]">3.0 ms</div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 rounded-lg bg-blue-50 border border-blue-200 text-[11px] text-blue-900">
            <strong>Biological Honesty:</strong> Artificial neural networks use continuous float weights ($w_i x_i + b$); biological neurons transmit binary all-or-none electrochemical spikes modulated by neurotransmitters.
          </div>
        </div>
      </div>
    </section>
  );
};
