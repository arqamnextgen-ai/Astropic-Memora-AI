import React, { useState } from 'react';
import { Compass, Clock, Activity, Zap, ShieldCheck, AlertCircle, HelpCircle } from 'lucide-react';

export const RelativitySpacetimeSection: React.FC = () => {
  // Special Relativity State
  const [velocityFraction, setVelocityFraction] = useState(0.866); // 0.866c gives gamma ~ 2.0
  const [properTimeYears, setProperTimeYears] = useState(5.0);

  // Black Hole State
  const [blackHoleMassSolar, setBlackHoleMassSolar] = useState(10.0); // 10 Solar Masses

  // Calculations: Special Relativity
  const c = 299792458; // m/s
  const v = velocityFraction * c;
  const beta = velocityFraction;
  // Lorentz factor gamma = 1 / sqrt(1 - beta^2)
  const gamma = 1 / Math.sqrt(Math.max(0.0001, 1 - beta * beta));
  const observerTimeYears = properTimeYears * gamma;
  const lengthContractionPercent = ((1 - 1 / gamma) * 100).toFixed(1);

  // Calculations: Schwarzschild Radius
  // G = 6.6743e-11, M_sun = 1.989e30 kg
  // r_s = 2 * G * M / c^2 = 2.953 km * (M / M_sun)
  const rsKm = 2.95325 * blackHoleMassSolar;
  const photonSphereKm = rsKm * 1.5;
  const iscoKm = rsKm * 3.0;

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 text-xs font-mono text-[#8b0000] font-semibold tracking-wider uppercase mb-1">
          <Compass className="w-3.5 h-3.5" />
          <span>Phase 16 & 17 · Physics, Relativity & Gravitational Physics</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#0f172a]">
          Space-Time Dilation & Black Hole Simulator
        </h2>
        <p className="text-sm text-[#0f172a]/70 font-sans mt-1">
          Mathematically validated calculations using Einstein’s Field Equations and Special Relativity kinematics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* SIMULATOR 1: Special Relativity Time Dilation */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[rgba(15,23,42,0.1)] shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-mono text-[#0284c7] font-semibold uppercase bg-[#0284c7]/10 px-2.5 py-0.5 rounded">
                Special Relativity (SR-1905)
              </span>
              <span className="text-xs font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                Experimentally Verified
              </span>
            </div>

            <h3 className="font-serif text-2xl text-[#0f172a] mb-2">Lorentz Time Dilation</h3>
            <p className="text-xs text-[#0f172a]/70 leading-relaxed mb-6 font-sans">
              As relative velocity $v$ approaches $c$, elapsed proper time $t_0$ for the moving observer
              slows down relative to a stationary coordinate observer $t$.
            </p>

            {/* Slider 1: Relative Velocity */}
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#0f172a]/80">RELATIVE VELOCITY ($v/c$)</span>
                <span className="text-[#8b0000] font-bold">{(velocityFraction * 100).toFixed(1)}% of $c$</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="0.999"
                step="0.001"
                value={velocityFraction}
                onChange={(e) => setVelocityFraction(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#8b0000]"
              />
              <div className="flex justify-between text-[10px] font-mono text-[#0f172a]/40">
                <span>0.0c (Rest)</span>
                <span>0.5c</span>
                <span>0.866c ($\gamma=2$)</span>
                <span>0.999c</span>
              </div>
            </div>

            {/* Slider 2: Proper Time */}
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#0f172a]/80">TRAVELER PROPER TIME ($t_0$)</span>
                <span className="text-[#0284c7] font-bold">{properTimeYears.toFixed(1)} Earth Years</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="50.0"
                step="0.5"
                value={properTimeYears}
                onChange={(e) => setProperTimeYears(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0284c7]"
              />
            </div>

            {/* Computed Lorentz Matrix Cards */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3.5 rounded-xl bg-white/80 border border-[rgba(15,23,42,0.08)]">
                <div className="text-[10px] font-mono text-[#0f172a]/50 uppercase">Lorentz Factor ($\gamma$)</div>
                <div className="font-serif text-2xl text-[#8b0000] mt-1">{gamma.toFixed(3)}</div>
                <div className="text-[10px] text-[#0f172a]/60 mt-0.5">Scale multiplier</div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/80 border border-[rgba(15,23,42,0.08)]">
                <div className="text-[10px] font-mono text-[#0f172a]/50 uppercase">Stationary Earth Time ($t$)</div>
                <div className="font-serif text-2xl text-[#0284c7] mt-1">{observerTimeYears.toFixed(2)} yrs</div>
                <div className="text-[10px] text-[#0f172a]/60 mt-0.5">+{(observerTimeYears - properTimeYears).toFixed(2)} yrs dilation</div>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-amber-50 border border-amber-200/80 text-[11px] text-amber-900 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <strong>Epistemological Constraint:</strong> Massive objects cannot reach $v = c$.
              Time dilation does not allow physical retro-causal travel into the past (Grandfather paradoxes are mathematically forbidden).
            </div>
          </div>
        </div>

        {/* SIMULATOR 2: Black Hole Schwarzschild Radius */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[rgba(15,23,42,0.1)] shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-mono text-[#8b0000] font-semibold uppercase bg-[#8b0000]/10 px-2.5 py-0.5 rounded">
                General Relativity (GR-1916)
              </span>
              <span className="text-xs font-mono text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                Schwarzschild Metric
              </span>
            </div>

            <h3 className="font-serif text-2xl text-[#0f172a] mb-2">Black Hole Event Horizon</h3>
            <p className="text-xs text-[#0f172a]/70 leading-relaxed mb-6 font-sans">
              Calculates the Schwarzschild radius r_s = 2GM/c², where spacetime escape velocity equals
              the speed of light and light cannot escape.
            </p>

            {/* Mass Slider */}
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#0f172a]/80">MASS ($M / M_\odot$)</span>
                <span className="text-[#8b0000] font-bold">{blackHoleMassSolar.toFixed(1)} Solar Masses</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="100.0"
                step="1.0"
                value={blackHoleMassSolar}
                onChange={(e) => setBlackHoleMassSolar(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#8b0000]"
              />
              <div className="flex justify-between text-[10px] font-mono text-[#0f172a]/40">
                <span>1.0 $M_\odot$ (Solar Core)</span>
                <span>10 $M_\odot$ (Stellar BH)</span>
                <span>100 $M_\odot$ (Intermediate)</span>
              </div>
            </div>

            {/* Visual SVG Gravitational Well */}
            <div className="h-44 w-full bg-[#0f172a] rounded-xl relative overflow-hidden flex items-center justify-center mb-6">
              <svg className="w-full h-full">
                {/* Accretion Disk Glow */}
                <ellipse cx="50%" cy="50%" rx="42%" ry="18%" fill="none" stroke="rgba(255, 120, 0, 0.4)" strokeWidth="8" filter="blur(4px)" />
                <ellipse cx="50%" cy="50%" rx="35%" ry="14%" fill="none" stroke="rgba(2, 132, 199, 0.6)" strokeWidth="4" />

                {/* ISCO Radius Ring */}
                <circle cx="50%" cy="50%" r="58" fill="none" stroke="rgba(2, 132, 199, 0.3)" strokeWidth="1" strokeDasharray="4,4" />

                {/* Photon Sphere Ring */}
                <circle cx="50%" cy="50%" r="42" fill="none" stroke="rgba(255, 255, 255, 0.5)" strokeWidth="1.5" />

                {/* Event Horizon (Black Void) */}
                <circle cx="50%" cy="50%" r="28" fill="#000000" stroke="#8b0000" strokeWidth="2" />
              </svg>

              <div className="absolute bottom-2 left-3 text-[10px] font-mono text-white/60">
                INNER HOLE: Event Horizon ($r_s$) · OUTER RING: Photon Sphere ($1.5 r_s$)
              </div>
            </div>

            {/* Calculated Values */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-2.5 rounded-lg bg-white/80 border border-[rgba(15,23,42,0.08)] text-center">
                <div className="text-[9px] font-mono text-[#0f172a]/50">EVENT HORIZON ($r_s$)</div>
                <div className="font-serif text-base text-[#8b0000] font-bold">{rsKm.toFixed(1)} km</div>
              </div>
              <div className="p-2.5 rounded-lg bg-white/80 border border-[rgba(15,23,42,0.08)] text-center">
                <div className="text-[9px] font-mono text-[#0f172a]/50">PHOTON SPHERE</div>
                <div className="font-serif text-base text-[#0284c7] font-bold">{photonSphereKm.toFixed(1)} km</div>
              </div>
              <div className="p-2.5 rounded-lg bg-white/80 border border-[rgba(15,23,42,0.08)] text-center">
                <div className="text-[9px] font-mono text-[#0f172a]/50">STABLE ORBIT (ISCO)</div>
                <div className="font-serif text-base text-[#0f172a] font-bold">{iscoKm.toFixed(1)} km</div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 rounded-lg bg-gray-50 border border-gray-200 text-[11px] text-[#0f172a]/80">
            <strong>Earth Comparison:</strong> If the Earth (M_earth = 5.97 × 10²⁴ kg) were compressed into a black hole, its Schwarzschild radius would be just <strong>8.87 millimeters</strong>.
          </div>
        </div>
      </div>
    </section>
  );
};
