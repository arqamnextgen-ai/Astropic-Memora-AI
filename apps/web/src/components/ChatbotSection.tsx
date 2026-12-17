import React, { useState } from 'react';
import { MessageSquare, Send, Sparkles, Bot, User, BookOpen, Shield, RefreshCw, Copy, Check } from 'lucide-react';

export type ChatMode =
  | 'General'
  | 'Memory Vault'
  | 'Digital Legacy'
  | 'Scientific Sim'
  | 'Research Library'
  | 'Personal Agent'
  | 'Accessibility'
  | 'Cognitive Learning'
  | 'Emotional Reflection';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  citations?: string[];
  mode: ChatMode;
}

const initialMessages: Message[] = [
  {
    id: 'msg-1',
    sender: 'assistant',
    content:
      'Welcome to **Astropic Memora AI**. I am your epistemologically grounded intelligence interface. Select a context mode above to begin exploring your authorized memory vault, running relativistic physics calculations, or reviewing legacy records.',
    timestamp: 'Just now',
    mode: 'General',
  },
];

export const ChatbotSection: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [selectedMode, setSelectedMode] = useState<ChatMode>('Scientific Sim');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const modes: { name: ChatMode; desc: string; color: string }[] = [
    { name: 'General', desc: 'Everyday assistance and general reasoning', color: '#0f172a' },
    { name: 'Memory Vault', desc: 'Answers strictly from your authorized private memories', color: '#8b0000' },
    { name: 'Digital Legacy', desc: 'Preserved knowledge for future generations', color: '#500000' },
    { name: 'Scientific Sim', desc: 'Relativity, spacetime physics and neuroscience', color: '#0284c7' },
    { name: 'Research Library', desc: 'Scholarly citations and verified academic papers', color: '#0369a1' },
    { name: 'Personal Agent', desc: 'Deterministic tool calling and verified tasks', color: '#4338ca' },
    { name: 'Accessibility', desc: 'Plain-language, screen-reader friendly communication', color: '#059669' },
    { name: 'Cognitive Learning', desc: 'Age-aware educational personalization', color: '#d97706' },
    { name: 'Emotional Reflection', desc: 'Non-clinical expression of feelings and needs', color: '#7c3aed' },
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userText = input.trim();
    setInput('');

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      content: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode: selectedMode,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Contextual Grounded AI Simulation
    setTimeout(() => {
      let botResponse = '';
      let citations: string[] | undefined;

      if (selectedMode === 'Scientific Sim') {
        if (userText.toLowerCase().includes('dilation') || userText.toLowerCase().includes('time') || userText.toLowerCase().includes('relativity')) {
          botResponse = `### Special Relativity & Lorentz Time Dilation
According to Einstein's 1905 formulation of Special Relativity, time dilation for an observer moving at velocity $v$ relative to an inertial reference frame is given by:

$$t = \\gamma t_0 = \\frac{t_0}{\\sqrt{1 - \\frac{v^2}{c^2}}}$$

- **Lorentz Factor ($\\gamma$)**: At $v = 0.866c$, $\\gamma = 2.0$. Thus, 1 hour experienced by the traveler corresponds to exactly 2.0 hours for an Earth-bound observer.
- **Epistemological Status**: **Experimentally Verified** (Hafele-Keating cesium atomic clock experiment, 1971; CERN relativistic muon decay).
- **Causality Boundary**: No physical information or massive particle can exceed $c = 299,792,458\\text{ m/s}$.`;
          citations = ['Einstein, A. (1905). Annalen der Physik 17 (10): 891–921', 'Hafele & Keating (1972). Science 177 (4044): 168–170'];
        } else {
          botResponse = `In **Scientific Simulation Mode**, I execute deterministic physical formulas and peer-reviewed biological models. You can test our **Special Relativity**, **Schwarzschild Black Hole**, or **Hodgkin-Huxley Neuron** simulators via the navigation menu.`;
        }
      } else if (selectedMode === 'Memory Vault') {
        botResponse = `I searched your authorized personal memory vault for: *"${userText}"*.
- Found 2 relevant records:
  1. **Grandfather’s Workshop (1998)** [Category: Childhood · Direct Verified]
  2. **Lake Geneva Discussion on Continuity** [Category: Beliefs · Direct Verified]

*Notice:* I strictly cite verified personal memories and will never hallucinate or invent family history.`;
        citations = ['Vault Record: mem-1 (Shimla 1998)', 'Vault Record: mem-4 (Lake Geneva 2025)'];
      } else if (selectedMode === 'Digital Legacy') {
        botResponse = `Answering from authorized **Digital Legacy Profile**:
*"We are not merely our biology; we are the resonant echoes of decisions, lessons, and kindness bequeathed to those who outlive us."*
This statement was verified by the account holder on 4 November 2025 with explicit legacy release consent.`;
        citations = ['Legacy Consent Vault: Token #LEG-2025-ALPHA'];
      } else {
        botResponse = `[${selectedMode} Mode Active]: I have processed your inquiry with strict epistemological boundaries. All responses maintain source provenance and respect user privacy isolation.`;
      }

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        content: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mode: selectedMode,
        citations,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 900);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-[#0284c7] font-semibold tracking-wider uppercase mb-1">
          <Bot className="w-3.5 h-3.5" />
          <span>Phase 6 · Multi-Modal Conversational Suite</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#0f172a]">
          Memora Grounded Intelligence Engine
        </h2>
        <p className="text-sm text-[#0f172a]/70 font-sans mt-1">
          Context-aware AI with 9 distinct operating modes and cryptographic source grounding.
        </p>
      </div>

      {/* Mode Selector Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-thin">
        {modes.map((m) => (
          <button
            key={m.name}
            onClick={() => setSelectedMode(m.name)}
            className={`px-3.5 py-2 rounded-xl text-xs font-mono whitespace-nowrap transition-all border flex items-center gap-2 ${
              selectedMode === m.name
                ? 'bg-[#0f172a] text-white border-[#0f172a] shadow-sm font-medium'
                : 'glass-panel text-[#0f172a]/70 hover:text-[#0f172a] border-[rgba(15,23,42,0.08)]'
            }`}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: selectedMode === m.name ? '#0284c7' : m.color }}
            />
            <span>{m.name}</span>
          </button>
        ))}
      </div>

      {/* Main Chat Window */}
      <div className="glass-panel rounded-2xl border border-[rgba(15,23,42,0.1)] shadow-xl overflow-hidden flex flex-col h-[560px]">
        {/* Chat Status Bar */}
        <div className="px-5 py-3 border-b border-[rgba(15,23,42,0.07)] bg-white/70 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[#0f172a] font-semibold">{selectedMode} Mode</span>
            <span className="text-gray-400">·</span>
            <span className="text-[#0f172a]/60 text-[11px]">
              {modes.find((m) => m.name === selectedMode)?.desc}
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-[#0f172a]/50">
            <span className="hidden sm:inline">NIST FIPS 203 Cryptographic Boundary</span>
            <Shield className="w-3.5 h-3.5 text-[#0284c7]" />
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-3xl ${
                msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
              }`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  msg.sender === 'user'
                    ? 'bg-[#0f172a] text-white'
                    : 'bg-gradient-to-tr from-[#8b0000] to-[#0284c7] text-white shadow-sm'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              {/* Message Body */}
              <div
                className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed border ${
                  msg.sender === 'user'
                    ? 'bg-[#0f172a] text-white border-[#0f172a] rounded-tr-none'
                    : 'glass-panel bg-white/90 text-[#0f172a] border-[rgba(15,23,42,0.08)] rounded-tl-none shadow-sm'
                }`}
              >
                <div className="whitespace-pre-line font-sans">{msg.content}</div>

                {/* Citations Footer */}
                {msg.citations && msg.citations.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-[rgba(15,23,42,0.08)] space-y-1">
                    <span className="text-[10px] font-mono text-[#0284c7] font-semibold uppercase block">
                      Scholarly Citations & Provenance
                    </span>
                    {msg.citations.map((c, i) => (
                      <div key={i} className="text-[11px] font-mono text-[#0f172a]/70 flex items-center gap-1">
                        <BookOpen className="w-3 h-3 text-[#8b0000]" />
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Metadata & Copy Action */}
                <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-[#0f172a]/40 pt-1">
                  <span>{msg.timestamp}</span>
                  {msg.sender === 'assistant' && (
                    <button
                      onClick={() => handleCopy(msg.id, msg.content)}
                      className="hover:text-[#0f172a] transition-colors p-1"
                      title="Copy response"
                    >
                      {copiedId === msg.id ? (
                        <Check className="w-3 h-3 text-emerald-600" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 max-w-md">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#8b0000] to-[#0284c7] text-white flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-3.5 rounded-2xl rounded-tl-none glass-panel border border-[rgba(15,23,42,0.08)] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#8b0000] animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-[#0284c7] animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-[#0f172a] animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={handleSendMessage}
          className="p-3 sm:p-4 bg-white/90 border-t border-[rgba(15,23,42,0.07)] flex items-center gap-2"
        >
          <input
            type="text"
            placeholder={`Ask in ${selectedMode} Mode (e.g., Explain relativistic time dilation, or query memory vault)...`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9] focus:outline-none focus:border-[#8b0000] font-sans"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="h-10 px-4 rounded-xl text-xs font-medium text-white bg-[#8b0000] hover:bg-[#700000] disabled:opacity-50 transition-all flex items-center gap-1.5 shadow-sm"
          >
            <span>Transmit</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </section>
  );
};
