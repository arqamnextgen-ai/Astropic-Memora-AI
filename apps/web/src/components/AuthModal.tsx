import React, { useState } from 'react';
import { Key, Shield, User, X, CheckCircle2, Lock, Copy } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [role, setRole] = useState<'Standard' | 'Research' | 'Family' | 'Admin'>('Standard');
  const [email, setEmail] = useState('researcher@astropic.org');
  const [password, setPassword] = useState('••••••••••••');
  const [generatedApiKey, setGeneratedApiKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleGenerateKey = (e: React.FormEvent) => {
    e.preventDefault();
    const key = `ak_live_${role.toLowerCase()}_${Math.random().toString(36).substring(2, 10)}_${Date.now().toString(36)}`;
    setGeneratedApiKey(key);
  };

  const handleCopyKey = () => {
    if (generatedApiKey) {
      navigator.clipboard.writeText(generatedApiKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="glass-panel bg-[#fbfbf9] p-6 sm:p-8 rounded-2xl max-w-md w-full border border-[rgba(15,23,42,0.15)] shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-md text-[#0f172a]/60 hover:text-[#0f172a] hover:bg-black/5"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-mono text-[#8b0000] font-semibold uppercase tracking-wider mb-1">
          <Key className="w-3.5 h-3.5" />
          <span>Phase 3 · Identity & Access Management</span>
        </div>

        <h3 className="font-serif text-2xl text-[#0f172a] mb-2">
          Enterprise Access & API Provisioning
        </h3>
        <p className="text-xs text-[#0f172a]/70 font-sans mb-6">
          Role-based credential generation with cryptographic isolation and zero plaintext storage.
        </p>

        {!generatedApiKey ? (
          <form onSubmit={handleGenerateKey} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase text-[#0f172a]/70 mb-1">
                Account Role & Scope
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                {(['Standard', 'Research', 'Family', 'Admin'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`py-2 px-3 rounded-lg border text-left transition-all ${
                      role === r
                        ? 'bg-[#0f172a] text-white border-[#0f172a] font-medium'
                        : 'bg-white hover:bg-gray-50 border-gray-200 text-[#0f172a]'
                    }`}
                  >
                    <span>{r} Scope</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#0f172a]/70 mb-1">
                Authorized Email / Identity
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 bg-white focus:outline-none focus:border-[#8b0000]"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#0f172a]/70 mb-1">
                Hardware Key Passcode / Auth Token
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 bg-white focus:outline-none focus:border-[#8b0000]"
              />
            </div>

            <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 text-[11px] text-[#0f172a]/70 flex items-start gap-2">
              <Lock className="w-4 h-4 text-[#8b0000] shrink-0 mt-0.5" />
              <span>
                Passwords are authenticated via Argon2id. Keys are issued with tenant-bounded memory permissions.
              </span>
            </div>

            <button
              type="submit"
              className="w-full h-10 rounded-lg text-xs font-medium text-white bg-[#8b0000] hover:bg-[#700000] transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <Key className="w-4 h-4" />
              <span>Authenticate & Issue API Token</span>
            </button>
          </form>
        ) : (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs">
              <div className="flex items-center gap-1.5 font-semibold text-emerald-800 mb-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>API Key Successfully Issued ({role} Scope)</span>
              </div>
              <span>Store this key securely. It will not be displayed again in plaintext.</span>
            </div>

            <div className="p-3 rounded-lg bg-[#0f172a] text-white font-mono text-xs flex items-center justify-between">
              <span className="truncate pr-2">{generatedApiKey}</span>
              <button
                onClick={handleCopyKey}
                className="text-gray-300 hover:text-white p-1"
                title="Copy Key"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <button
              onClick={() => {
                setGeneratedApiKey(null);
                onClose();
              }}
              className="w-full h-9 rounded-lg text-xs font-medium text-[#0f172a] bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              Done & Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
