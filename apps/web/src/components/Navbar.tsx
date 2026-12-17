import React, { useState } from 'react';
import { Menu, X, Shield, BookOpen, Key, Brain, Sparkles, Volume2, Globe, Cpu } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAuthModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenAuthModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Overview' },
    { id: 'vault', label: 'Memory Vault' },
    { id: 'legacy', label: 'Digital Legacy' },
    { id: 'chat', label: 'AI Chat' },
    { id: 'agent', label: 'Personal Agent' },
    { id: 'neuroscience', label: 'Neuroscience' },
    { id: 'genetics', label: 'Genetics & DNA' },
    { id: 'physics', label: 'Relativity & Physics' },
    { id: 'studio4d', label: '3D/4D/5D Studio' },
    { id: 'accessibility', label: 'Accessibility' },
    { id: 'research', label: 'Research' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[rgba(251,251,249,0.94)] backdrop-blur-md border-b border-[rgba(15,23,42,0.07)] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Area & Monogram Alignment */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer select-none group"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-[#8b0000] via-[#500000] to-[#0284c7] p-0.5 shadow-sm flex items-center justify-center transition-transform group-hover:scale-105">
              <div className="w-full h-full bg-[#0f172a] rounded-[7px] flex items-center justify-center">
                <span className="font-serif italic text-white font-bold text-lg leading-none">M</span>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-[17px] tracking-tight font-semibold text-[#0f172a]">
                  ASTROPIC
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#8b0000] font-bold bg-[#8b0000]/10 px-1.5 py-0.5 rounded">
                  MEMORA AI
                </span>
              </div>
              <span className="text-[10px] text-[#0f172a]/60 font-sans tracking-wide">
                Beyond Time · Digital Legacy Vault
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links (Horizontally aligned along uniform baseline) */}
          <nav className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-[#0f172a]/75">
            {navLinks.slice(0, 8).map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`py-1 transition-colors hover:text-[#8b0000] relative whitespace-nowrap ${
                  activeTab === link.id
                    ? 'text-[#8b0000] font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#8b0000]'
                    : ''
                }`}
              >
                {link.label}
              </button>
            ))}

            {/* Dropdown for Advanced Labs */}
            <div className="relative group">
              <button className="py-1 flex items-center gap-1 hover:text-[#8b0000] transition-colors">
                <span>Advanced Labs</span>
                <span className="text-[10px]">▾</span>
              </button>
              <div className="absolute right-0 mt-2 w-48 rounded-xl glass-panel shadow-lg py-1.5 hidden group-hover:block border border-[rgba(15,23,42,0.08)] bg-white/95">
                {navLinks.slice(8).map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className="w-full text-left px-4 py-2 text-xs text-[#0f172a]/80 hover:bg-[#8b0000]/5 hover:text-[#8b0000] transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
          </nav>

          {/* Consistent Action Buttons (Standardized 36px height) */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              onClick={() => handleNavClick('research')}
              className="h-9 px-3.5 text-xs font-mono font-medium rounded-lg text-[#0284c7] bg-[#0284c7]/10 hover:bg-[#0284c7]/15 border border-[#0284c7]/20 transition-all flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Read Docs</span>
            </button>

            <button
              onClick={onOpenAuthModal}
              className="h-9 px-4 text-xs font-medium rounded-lg text-white bg-[#8b0000] hover:bg-[#700000] transition-all shadow-sm flex items-center gap-1.5"
            >
              <Key className="w-3.5 h-3.5" />
              <span>Get API Access</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={onOpenAuthModal}
              className="h-8 px-3 text-xs font-medium rounded-md text-white bg-[#8b0000] hover:bg-[#700000]"
            >
              Access
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#0f172a] hover:bg-black/5"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Accessible Responsive Slide-Down Drawer (<1024px and <480px) */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[rgba(251,251,249,0.98)] border-b border-[rgba(15,23,42,0.1)] px-4 pt-3 pb-6 space-y-1 animate-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-2 gap-2 pb-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left px-3 py-2 rounded-lg text-xs transition-colors ${
                  activeTab === link.id
                    ? 'bg-[#8b0000] text-white font-semibold'
                    : 'text-[#0f172a]/80 hover:bg-black/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-[rgba(15,23,42,0.08)] flex gap-2">
            <button
              onClick={() => handleNavClick('research')}
              className="flex-1 h-9 rounded-lg text-xs font-mono font-medium text-[#0284c7] bg-[#0284c7]/10 border border-[#0284c7]/20 flex items-center justify-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Read Docs</span>
            </button>
            <button
              onClick={onOpenAuthModal}
              className="flex-1 h-9 rounded-lg text-xs font-medium text-white bg-[#8b0000] hover:bg-[#700000] flex items-center justify-center gap-1.5"
            >
              <Key className="w-3.5 h-3.5" />
              <span>Get API Access</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
