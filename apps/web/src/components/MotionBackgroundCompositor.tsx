import React, { useEffect, useRef, useState } from 'react';
import { Eye, Film, Layers, Sparkles, Sliders, VolumeX, Volume2, Play, Pause } from 'lucide-react';

export type BackgroundMode = 'blackhole' | 'neural' | 'cosmos_crystal' | 'consciousness_lab';

interface MotionCompositorProps {
  initialMode?: BackgroundMode;
  showControls?: boolean;
}

export const MotionBackgroundCompositor: React.FC<MotionCompositorProps> = ({
  initialMode = 'cosmos_crystal',
  showControls = true,
}) => {
  const [mode, setMode] = useState<BackgroundMode>(initialMode);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showTensors, setShowTensors] = useState(true);
  const [warpSpeed, setWarpSpeed] = useState(1.0);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [panelOpen, setPanelOpen] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Mouse interaction for 5D Parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 60 FPS Canvas AfterEffects Compositor Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let t = 0;

    // Resize handling with devicePixelRatio for high-DPI crystal clarity
    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle nodes for memory graph
    const nodesCount = 38;
    const nodes = Array.from({ length: nodesCount }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 2.5 + 1.2,
      color: Math.random() > 0.45 ? 'rgba(139, 0, 0, ' : 'rgba(2, 132, 199, ',
      phase: Math.random() * Math.PI * 2,
    }));

    const render = () => {
      t += 0.015 * warpSpeed;
      const width = window.innerWidth;
      const height = window.innerHeight;

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle 4D/5D Spacetime Geodesic Grid (Curvature Tensor Lines)
      if (showTensors) {
        ctx.save();
        ctx.lineWidth = 0.6;
        const gridSteps = 7;
        const centerX = width * (0.5 + (mousePos.x - 0.5) * 0.08);
        const centerY = height * (0.45 + (mousePos.y - 0.5) * 0.08);

        for (let i = 0; i < gridSteps; i++) {
          const radius = (i + 1) * 75 + Math.sin(t + i * 0.6) * 12;
          ctx.beginPath();
          ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
          ctx.strokeStyle = i % 2 === 0 ? 'rgba(139, 0, 0, 0.08)' : 'rgba(2, 132, 199, 0.09)';
          ctx.setLineDash([4, 8]);
          ctx.stroke();
        }

        // Relativistic wave hyperbola lines
        for (let k = -2; k <= 2; k++) {
          ctx.beginPath();
          ctx.setLineDash([]);
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.04)';
          ctx.moveTo(0, centerY + k * 140 + Math.sin(t + k) * 30);
          ctx.bezierCurveTo(
            width * 0.35,
            centerY + k * 80 + Math.cos(t * 1.2) * 40,
            width * 0.65,
            centerY + k * 180 + Math.sin(t * 0.8) * 35,
            width,
            centerY + k * 140 + Math.cos(t + k) * 30
          );
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. Interactive Memory Constellation Particles & Synaptic Lasers
      nodes.forEach((n, idx) => {
        n.x += n.vx * warpSpeed;
        n.y += n.vy * warpSpeed;

        if (n.x < 0) n.x = width;
        if (n.x > width) n.x = 0;
        if (n.y < 0) n.y = height;
        if (n.y > height) n.y = 0;

        // Mouse gravity pull (5D displacement)
        const dx = mousePos.x * width - n.x;
        const dy = mousePos.y * height - n.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 180) {
          n.x += (dx / dist) * 0.5;
          n.y += (dy / dist) * 0.5;
        }

        // Draw particle node
        const pulse = Math.sin(t * 2 + n.phase) * 0.35 + 0.65;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * (1 + pulse * 0.3), 0, Math.PI * 2);
        ctx.fillStyle = `${n.color}${0.55 * pulse})`;
        ctx.shadowColor = n.color === 'rgba(139, 0, 0, ' ? '#8b0000' : '#0284c7';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Draw connections
        for (let j = idx + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dist2 = Math.hypot(n.x - n2.x, n.y - n2.y);
          if (dist2 < 110) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(15, 23, 42, ${0.12 * (1 - dist2 / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }
      });

      // Technical readout text and HUD reticle removed as requested for a clean editorial background

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [showTensors, warpSpeed, mousePos]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#fbfbf9]">
      {/* Layer A: Base Video / Cinematic Texture Backdrop */}
      <div className="absolute inset-0 transition-opacity duration-1000">
        {mode === 'blackhole' && (
          <video
            ref={videoRef}
            src="/assets/spacetime_blackhole_loop.webm"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-25 mix-blend-multiply filter contrast-125 saturate-120"
          />
        )}

        {mode === 'neural' && (
          <video
            ref={videoRef}
            src="/assets/neural_network_loop.webm"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-30 mix-blend-multiply filter contrast-110"
          />
        )}

        {mode === 'cosmos_crystal' && (
          <div
            className="w-full h-full bg-cover bg-center opacity-35 mix-blend-multiply scale-105 transition-transform duration-1000 ease-out animate-float"
            style={{
              backgroundImage: `url('/assets/memora_spacetime_cosmos.jpg')`,
              transform: `translate3d(${(mousePos.x - 0.5) * -18}px, ${(mousePos.y - 0.5) * -18}px, 0)`,
            }}
          />
        )}

        {mode === 'consciousness_lab' && (
          <div
            className="w-full h-full bg-cover bg-center opacity-30 mix-blend-multiply scale-105 transition-transform duration-1000 ease-out"
            style={{
              backgroundImage: `url('/assets/memora_neural_vault.jpg')`,
              transform: `translate3d(${(mousePos.x - 0.5) * -14}px, ${(mousePos.y - 0.5) * -14}px, 0)`,
            }}
          />
        )}
      </div>

      {/* Layer B: Astropic Warm Radial Diffusion Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#fbfbf9]/70 via-[#fbfbf9]/40 to-[#fbfbf9]/90 radial-editorial-diffusion backdrop-blur-[2px]" />

      {/* Layer C: Interactive 60 FPS WebGL / 2D Canvas Compositor */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Layer D: Floating Interactive 4D/5D Controls (Bottom Left) */}
      {showControls && (
        <div className="pointer-events-auto fixed bottom-5 left-5 z-40">
          <div className="relative">
            {!panelOpen ? (
              <button
                onClick={() => setPanelOpen(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-full glass-panel text-xs text-[#0f172a] hover:text-[#8b0000] transition-colors border border-[rgba(15,23,42,0.1)] shadow-sm group"
                title="Open 4D/5D Motion Controls"
              >
                <Sliders className="w-3.5 h-3.5 text-[#8b0000] group-hover:rotate-45 transition-transform" />
                <span className="font-mono uppercase tracking-wider text-[11px]">4D/5D Compositor Suite</span>
              </button>
            ) : (
              <div className="glass-panel p-4 rounded-xl border border-[rgba(15,23,42,0.12)] shadow-xl w-72 space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-200">
                <div className="flex items-center justify-between border-b border-[rgba(15,23,42,0.08)] pb-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0f172a]">
                    <Sparkles className="w-3.5 h-3.5 text-[#8b0000]" />
                    <span>4D/5D Motion Compositor</span>
                  </div>
                  <button
                    onClick={() => setPanelOpen(false)}
                    className="text-xs text-[#0f172a]/60 hover:text-[#0f172a] p-1"
                  >
                    ✕
                  </button>
                </div>

                {/* Background Source Selector */}
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-[#0f172a]/60 uppercase tracking-wider">
                    Backdrop Engine
                  </label>
                  <div className="grid grid-cols-2 gap-1.5 text-xs">
                    <button
                      onClick={() => setMode('cosmos_crystal')}
                      className={`px-2 py-1.5 rounded text-left truncate transition-colors text-[11px] ${
                        mode === 'cosmos_crystal'
                          ? 'bg-[#8b0000] text-white font-medium'
                          : 'bg-[#fbfbf9] hover:bg-black/5 text-[#0f172a]'
                      }`}
                    >
                      Crystal Vault 8K
                    </button>
                    <button
                      onClick={() => setMode('blackhole')}
                      className={`px-2 py-1.5 rounded text-left truncate transition-colors text-[11px] ${
                        mode === 'blackhole'
                          ? 'bg-[#8b0000] text-white font-medium'
                          : 'bg-[#fbfbf9] hover:bg-black/5 text-[#0f172a]'
                      }`}
                    >
                      NASA Spacetime
                    </button>
                    <button
                      onClick={() => setMode('neural')}
                      className={`px-2 py-1.5 rounded text-left truncate transition-colors text-[11px] ${
                        mode === 'neural'
                          ? 'bg-[#8b0000] text-white font-medium'
                          : 'bg-[#fbfbf9] hover:bg-black/5 text-[#0f172a]'
                      }`}
                    >
                      Hopfield Neural
                    </button>
                    <button
                      onClick={() => setMode('consciousness_lab')}
                      className={`px-2 py-1.5 rounded text-left truncate transition-colors text-[11px] ${
                        mode === 'consciousness_lab'
                          ? 'bg-[#8b0000] text-white font-medium'
                          : 'bg-[#fbfbf9] hover:bg-black/5 text-[#0f172a]'
                      }`}
                    >
                      Consciousness Lab
                    </button>
                  </div>
                </div>

                {/* Layer Toggles */}
                <div className="flex items-center justify-between text-xs pt-2 border-t border-[rgba(15,23,42,0.06)]">
                  <span className="text-[11px] text-[#0f172a]/80">4D Spacetime Tensors</span>
                  <button
                    onClick={() => setShowTensors(!showTensors)}
                    className={`w-8 h-4 rounded-full transition-colors relative ${
                      showTensors ? 'bg-[#8b0000]' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform ${
                        showTensors ? 'translate-x-4' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* Motion Speed Slider */}
                <div className="space-y-1 pt-1 border-t border-[rgba(15,23,42,0.06)]">
                  <div className="flex justify-between text-[10px] font-mono text-[#0f172a]/70">
                    <span>WARP VELOCITY</span>
                    <span>{warpSpeed.toFixed(1)}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="2.5"
                    step="0.1"
                    value={warpSpeed}
                    onChange={(e) => setWarpSpeed(parseFloat(e.target.value))}
                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#8b0000]"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
