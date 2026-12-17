import React, { useState } from 'react';
import { ShieldCheck, HeartHandshake, KeyRound, UserCheck, Lock, Clock, FileCheck } from 'lucide-react';

export const DigitalLegacySection: React.FC = () => {
  const [designatedContact, setDesignatedContact] = useState('Elena Rostova (Sister · Designated Trustee)');
  const [inactivityMonths, setInactivityMonths] = useState(24);
  const [releaseTrigger, setReleaseTrigger] = useState<'Posthumous Verified' | 'Specific Future Date' | 'Immediate Trustee Share'>('Posthumous Verified');
  const [consentConfirmed, setConsentConfirmed] = useState(true);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 text-xs font-mono text-[#8b0000] font-semibold tracking-wider uppercase mb-1">
          <HeartHandshake className="w-3.5 h-3.5" />
          <span>Phase 5 · Digital Legacy & Family Preservation</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#0f172a]">
          Posthumous Sovereignty & Generational Knowledge
        </h2>
        <p className="text-sm text-[#0f172a]/70 font-sans mt-1">
          Cryptographically governed consent policies ensuring your voice, wisdom, and memories outlive time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Legacy Profile Card */}
        <div className="lg:col-span-2 glass-panel p-6 sm:p-8 rounded-2xl border border-[rgba(15,23,42,0.1)] shadow-md space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div>
              <span className="text-[10px] font-mono text-[#8b0000] font-semibold uppercase">
                ACTIVE LEGACY CHARTER
              </span>
              <h3 className="font-serif text-2xl text-[#0f172a] mt-0.5">
                Living Digital Testament & Values
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium text-emerald-800 bg-emerald-50 border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Charter #LEG-2026-X1</span>
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase text-[#0f172a]/70 mb-1.5">
                Designated Legacy Trustee (Contact)
              </label>
              <input
                type="text"
                value={designatedContact}
                onChange={(e) => setDesignatedContact(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-lg border border-[rgba(15,23,42,0.15)] bg-white font-sans"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-[#0f172a]/70 mb-1.5">
                  Release Trigger Condition
                </label>
                <select
                  value={releaseTrigger}
                  onChange={(e) => setReleaseTrigger(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[rgba(15,23,42,0.15)] bg-white font-sans"
                >
                  <option value="Posthumous Verified">Two-Doctor Posthumous Verification</option>
                  <option value="Specific Future Date">Fixed Calendar Release (Year 2050)</option>
                  <option value="Immediate Trustee Share">Immediate Trustee Living Access</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-[#0f172a]/70 mb-1.5">
                  Account Inactivity Threshold
                </label>
                <select
                  value={inactivityMonths}
                  onChange={(e) => setInactivityMonths(parseInt(e.target.value))}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-[rgba(15,23,42,0.15)] bg-white font-sans"
                >
                  <option value={12}>12 Months Inactivity</option>
                  <option value={24}>24 Months Inactivity (Recommended)</option>
                  <option value={36}>36 Months Inactivity</option>
                </select>
              </div>
            </div>

            {/* Core Values Recorded */}
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
              <span className="text-[10px] font-mono text-[#8b0000] font-semibold uppercase block">
                Recorded Core Tenet for Heirs
              </span>
              <p className="text-xs italic text-[#0f172a]/80 font-serif leading-relaxed">
                "Treat scientific inquiry and compassionate empathy as non-negotiable foundations of living. What matters in the end is how much understanding you left in the world."
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[rgba(15,23,42,0.06)] flex items-center justify-between text-xs">
            <span className="text-[#0f172a]/60 font-mono text-[11px]">
              Consent Hash: SHA-256 [0x7f9a...83c1]
            </span>
            <button
              onClick={() => alert('Legacy Charter updated and cryptographically signed.')}
              className="px-4 py-1.5 rounded-lg text-xs font-medium text-white bg-[#8b0000] hover:bg-[#700000] shadow-xs"
            >
              Sign & Update Charter
            </button>
          </div>
        </div>

        {/* Legal & Epistemological Protections */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[rgba(15,23,42,0.1)] shadow-md flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-mono text-[#0284c7] font-semibold uppercase bg-[#0284c7]/10 px-2.5 py-0.5 rounded">
              Legal Safeguards
            </span>
            <h3 className="font-serif text-2xl text-[#0f172a] mt-2 mb-3">
              Anti-Impersonation Guarantee
            </h3>
            <p className="text-xs text-[#0f172a]/75 leading-relaxed font-sans mb-4">
              Astropic Memora AI strictly enforces non-consensual voice cloning prevention. The AI representation does not claim to hold your living soul or consciousness; it represents an archival conversational retrieval system grounded strictly in your verified records.
            </p>

            <div className="space-y-3 text-xs font-sans text-[#0f172a]/80">
              <div className="flex items-start gap-2">
                <FileCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Explicit opt-in required for every family member.</span>
              </div>
              <div className="flex items-start gap-2">
                <Lock className="w-4 h-4 text-[#8b0000] shrink-0 mt-0.5" />
                <span>Zero model training on private memory data without consent.</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#0284c7] shrink-0 mt-0.5" />
                <span>Revocable anytime with one-click data destruction.</span>
              </div>
            </div>
          </div>

          <div className="mt-6 p-3 rounded-lg bg-gray-50 border border-gray-200 text-[11px] text-[#0f172a]/70">
            <strong>Family Relationship Rule:</strong> Blood relations do not automatically confer access to private memoirs without explicit trustee designation in the charter.
          </div>
        </div>
      </div>
    </section>
  );
};
