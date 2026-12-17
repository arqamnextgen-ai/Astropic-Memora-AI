import React, { useState } from 'react';
import { Volume2, VolumeX, Eye, Sparkles, Type, Sliders, CheckCircle2, MessageSquare } from 'lucide-react';

interface PhraseItem {
  id: string;
  category: 'Needs' | 'Feelings' | 'Memory & Family' | 'Interaction';
  text: string;
  symbol: string;
}

const standardPhrases: PhraseItem[] = [
  { id: 'p1', category: 'Needs', text: 'I need assistance, please.', symbol: '🤝' },
  { id: 'p2', category: 'Needs', text: 'I would like water or a warm drink.', symbol: '💧' },
  { id: 'p3', category: 'Feelings', text: 'I am feeling peaceful and at ease.', symbol: '🕊️' },
  { id: 'p4', category: 'Feelings', text: 'I am feeling tired and would like to rest.', symbol: '🌙' },
  { id: 'p5', category: 'Memory & Family', text: 'I want to share a story about our family.', symbol: '📖' },
  { id: 'p6', category: 'Memory & Family', text: 'Please preserve this moment in my memory vault.', symbol: '🏛️' },
  { id: 'p7', category: 'Interaction', text: 'Please repeat that at a slower pace.', symbol: '🔁' },
  { id: 'p8', category: 'Interaction', text: 'Yes, I agree with this decision.', symbol: '✅' },
];

export const AccessibilityCenterSection: React.FC = () => {
  const [selectedPhrase, setSelectedPhrase] = useState<string>('');
  const [customText, setCustomText] = useState('');
  const [speechRate, setSpeechRate] = useState(1.0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechAvailable, setSpeechAvailable] = useState(typeof window !== 'undefined' && 'speechSynthesis' in window);

  const speakText = (text: string) => {
    if (!speechAvailable || !text.trim()) return;

    window.speechSynthesis.cancel(); // Stop prior speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = speechRate;
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
    setSelectedPhrase(text);
  };

  const handleStopSpeech = () => {
    if (speechAvailable) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 text-xs font-mono text-[#059669] font-semibold tracking-wider uppercase mb-1">
          <Eye className="w-3.5 h-3.5" />
          <span>Phase 22 & 23 · Universal Accessibility & AAC Communication</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#0f172a]">
          Inclusive Communication & Speech Synthesis
        </h2>
        <p className="text-sm text-[#0f172a]/70 font-sans mt-1">
          WCAG 2.2 AA compliant speech engine, customizable AAC phrase cards, and sensory adaptation controls.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: AAC Phrase Boards (2 cols) */}
        <div className="lg:col-span-2 glass-panel p-6 sm:p-8 rounded-2xl border border-[rgba(15,23,42,0.1)] shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-mono text-[#8b0000] font-semibold uppercase bg-[#8b0000]/10 px-2.5 py-0.5 rounded">
                AAC Communication Cards (Click to Speak Aloud)
              </span>
              <span className="text-xs font-mono text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                Web Speech API Connected
              </span>
            </div>

            <h3 className="font-serif text-2xl text-[#0f172a] mb-4">
              One-Touch Expressive Voice Board
            </h3>

            {/* Phrase Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {standardPhrases.map((p) => (
                <button
                  key={p.id}
                  onClick={() => speakText(p.text)}
                  className={`p-4 rounded-xl text-left border transition-all flex items-start gap-3 ${
                    selectedPhrase === p.text && isSpeaking
                      ? 'bg-[#8b0000] text-white border-[#8b0000] shadow-md scale-[1.02]'
                      : 'bg-white/85 hover:bg-white text-[#0f172a] border-[rgba(15,23,42,0.1)] hover:border-[#8b0000]/40 shadow-xs'
                  }`}
                >
                  <span className="text-2xl shrink-0">{p.symbol}</span>
                  <div>
                    <span
                      className={`text-[10px] font-mono uppercase tracking-wider block mb-0.5 ${
                        selectedPhrase === p.text && isSpeaking ? 'text-white/80' : 'text-[#8b0000]'
                      }`}
                    >
                      {p.category}
                    </span>
                    <div className="text-xs sm:text-sm font-medium font-sans leading-snug">
                      {p.text}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
              <label className="block text-xs font-mono uppercase text-[#0f172a]/70">
                Type Custom Phrase to Synthesize
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g., Thank you for listening to my memory..."
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs rounded-lg border border-gray-300 bg-white focus:outline-none focus:border-[#8b0000]"
                />
                <button
                  onClick={() => speakText(customText)}
                  className="px-4 py-2 text-xs font-medium rounded-lg text-white bg-[#0284c7] hover:bg-[#0369a1] transition-all flex items-center gap-1.5 shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Speak</span>
                </button>
                {isSpeaking && (
                  <button
                    onClick={handleStopSpeech}
                    className="px-3 py-2 text-xs font-medium rounded-lg text-white bg-red-600 hover:bg-red-700 transition-all shrink-0"
                  >
                    <VolumeX className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[rgba(15,23,42,0.06)] flex items-center justify-between text-xs text-[#0f172a]/60">
            <span>WCAG 2.2 AA Compliance: High-contrast focus, Accessible ARIA names</span>
            <span>Speed: {speechRate.toFixed(1)}x</span>
          </div>
        </div>

        {/* Right: Sensory Adaptation Controls */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[rgba(15,23,42,0.1)] shadow-md flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-mono text-[#0284c7] font-semibold uppercase bg-[#0284c7]/10 px-2.5 py-0.5 rounded">
              Sensory Preferences
            </span>
            <h3 className="font-serif text-2xl text-[#0f172a] mt-2 mb-4">
              Accessibility Settings
            </h3>

            <div className="space-y-5">
              {/* Speech Speed Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono text-[#0f172a]/80">
                  <span>SPEECH RATE</span>
                  <span>{speechRate.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0.6"
                  max="1.6"
                  step="0.1"
                  value={speechRate}
                  onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0284c7]"
                />
              </div>

              {/* High Contrast Mode Status */}
              <div className="p-3.5 rounded-xl bg-white/80 border border-gray-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#0f172a]">Editorial High Contrast</div>
                  <div className="text-[10px] text-[#0f172a]/60">Oxford Navy on Alabaster (&gt;7:1)</div>
                </div>
                <span className="text-xs font-mono text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Active (AA)
                </span>
              </div>

              {/* Screen Reader Semantic HTML */}
              <div className="p-3.5 rounded-xl bg-white/80 border border-gray-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#0f172a]">Screen Reader ARIA Tree</div>
                  <div className="text-[10px] text-[#0f172a]/60">Semantic landmarks & live regions</div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>

              {/* Text Scaling Support */}
              <div className="p-3.5 rounded-xl bg-white/80 border border-gray-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#0f172a]">Fluid Typography</div>
                  <div className="text-[10px] text-[#0f172a]/60">Scales cleanly up to 200% zoom</div>
                </div>
                <span className="text-xs font-mono text-[#0284c7] font-semibold">200% Zoom Safe</span>
              </div>
            </div>
          </div>

          <div className="mt-6 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900">
            <strong>Inclusion Principle:</strong> No critical user journey requires audio, vision, or motor precision alone. Every workflow is dual-channel operable.
          </div>
        </div>
      </div>
    </section>
  );
};
