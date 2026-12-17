import React, { useEffect, useRef, useState } from 'react';
import { Layers, RotateCcw, Box, Compass, Sparkles, Sliders } from 'lucide-react';

export const Studio4DSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [angleXW, setAngleXW] = useState(0.8);
  const [angleYW, setAngleYW] = useState(0.5);
  const [angleZW, setAngleZW] = useState(0.3);
  const [isRotating, setIsRotating] = useState(true);

  // 16 Vertices of a 4D Hypercube (Tesseract)
  const vertices4D = [
    [-1, -1, -1, -1], [1, -1, -1, -1], [1, 1, -1, -1], [-1, 1, -1, -1],
    [-1, -1, 1, -1], [1, -1, 1, -1], [1, 1, 1, -1], [-1, 1, 1, -1],
    [-1, -1, -1, 1], [1, -1, -1, 1], [1, 1, -1, 1], [-1, 1, -1, 1],
    [-1, -1, 1, 1], [1, -1, 1, 1], [1, 1, 1, 1], [-1, 1, 1, 1],
  ];

  // 32 Edges connecting vertices with Hamming distance of 1
  const edges: [number, number][] = [];
  for (let i = 0; i < 16; i++) {
    for (let j = i + 1; j < 16; j++) {
      let diff = 0;
      for (let k = 0; k < 4; k++) {
        if (vertices4D[i][k] !== vertices4D[j][k]) diff++;
      }
      if (diff === 1) {
        edges.push([i, j]);
      }
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let localXW = angleXW;
    let localYW = angleYW;
    let localZW = angleZW;

    const render = () => {
      if (isRotating) {
        localXW += 0.008;
        localYW += 0.006;
        localZW += 0.004;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Rotate and Project 4D to 3D to 2D
      const projected2D = vertices4D.map(([x, y, z, w]) => {
        // Rotation in XW plane
        const cosXW = Math.cos(localXW);
        const sinXW = Math.sin(localXW);
        const x1 = x * cosXW - w * sinXW;
        const w1 = x * sinXW + w * cosXW;

        // Rotation in YW plane
        const cosYW = Math.cos(localYW);
        const sinYW = Math.sin(localYW);
        const y2 = y * cosYW - w1 * sinYW;
        const w2 = y * sinYW + w1 * cosYW;

        // 4D to 3D Perspective Projection
        // Distance d4
        const d4 = 2.5;
        const scale4 = 1 / (d4 - w2);
        const x3 = x1 * scale4;
        const y3 = y2 * scale4;
        const z3 = z * scale4;

        // 3D to 2D Perspective Projection
        const d3 = 3.0;
        const scale3 = 1 / (d3 - z3);
        const x2D = cx + x3 * scale3 * 420;
        const y2D = cy + y3 * scale3 * 420;

        return { x: x2D, y: y2D, w: w2 };
      });

      // Draw Edges with Depth Color Coding
      edges.forEach(([i, j]) => {
        const p1 = projected2D[i];
        const p2 = projected2D[j];

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);

        // Color gradient based on 4D W-coordinate
        const avgW = (p1.w + p2.w) / 2;
        if (avgW > 0) {
          ctx.strokeStyle = `rgba(139, 0, 0, ${0.35 + avgW * 0.4})`;
          ctx.lineWidth = 1.8;
        } else {
          ctx.strokeStyle = `rgba(2, 132, 199, ${0.35 - avgW * 0.4})`;
          ctx.lineWidth = 1.2;
        }
        ctx.stroke();
      });

      // Draw 16 Vertices
      projected2D.forEach((p, idx) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.w > 0 ? 4.5 : 3.0, 0, Math.PI * 2);
        ctx.fillStyle = p.w > 0 ? '#8b0000' : '#0284c7';
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [isRotating, angleXW, angleYW, angleZW]);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 text-xs font-mono text-[#8b0000] font-semibold tracking-wider uppercase mb-1">
          <Layers className="w-3.5 h-3.5" />
          <span>Phase 19 · 3D, 4D & 5D Simulation Studio</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#0f172a]">
          Higher-Dimensional Geometry: 4D Tesseract
        </h2>
        <p className="text-sm text-[#0f172a]/70 font-sans mt-1">
          Perspective projection of a four-dimensional hypercube rotating through the XW, YW, and ZW planes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Canvas Projection (2 cols) */}
        <div className="lg:col-span-2 glass-panel p-6 sm:p-8 rounded-2xl border border-[rgba(15,23,42,0.1)] shadow-md flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] font-mono text-[#0284c7] font-semibold uppercase bg-[#0284c7]/10 px-2.5 py-0.5 rounded">
              Stereographic 4D Projection (16 Vertices · 32 Edges)
            </span>
            <button
              onClick={() => setIsRotating(!isRotating)}
              className="text-xs font-mono px-3 py-1 rounded-md border border-gray-300 hover:bg-gray-100 transition-colors"
            >
              {isRotating ? 'Pause Rotation' : 'Resume Rotation'}
            </button>
          </div>

          <div className="w-full h-80 bg-white/70 rounded-xl relative flex items-center justify-center border border-[rgba(15,23,42,0.06)] overflow-hidden">
            <canvas ref={canvasRef} width={640} height={320} className="w-full h-full" />
            <div className="absolute bottom-2 left-3 text-[10px] font-mono text-[#0f172a]/50">
              Crimson: +W coordinate (Near 4D) · Azure: -W coordinate (Far 4D)
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-4 text-center text-xs font-mono">
            <div className="p-2.5 rounded-lg bg-white/80 border border-gray-200">
              <span className="text-[10px] text-[#0f172a]/50">DIMENSIONALITY</span>
              <div className="font-serif text-base text-[#0f172a] font-bold">4 Spatial Coordinates</div>
            </div>
            <div className="p-2.5 rounded-lg bg-white/80 border border-gray-200">
              <span className="text-[10px] text-[#0f172a]/50">HYPER-VOLUME</span>
              <div className="font-serif text-base text-[#8b0000] font-bold">$V_4 = s^4 = 16$</div>
            </div>
            <div className="p-2.5 rounded-lg bg-white/80 border border-gray-200">
              <span className="text-[10px] text-[#0f172a]/50">EULER-POINCARÉ</span>
              <div className="font-serif text-base text-[#0284c7] font-bold">$\chi = V - E + F - C = 0$</div>
            </div>
          </div>
        </div>

        {/* Theoretical Notes & Plane Controls */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[rgba(15,23,42,0.1)] shadow-md flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-mono text-[#8b0000] font-semibold uppercase bg-[#8b0000]/10 px-2.5 py-0.5 rounded">
              Mathematical Demarcation
            </span>
            <h3 className="font-serif text-2xl text-[#0f172a] mt-2 mb-3">
              Understanding Higher Dimensions
            </h3>
            <p className="text-xs text-[#0f172a]/75 leading-relaxed font-sans mb-4">
              Just as a 3D cube casts a 2D shadow that changes as it rotates, a 4D hypercube casts a 3D shadow into our space. The inner cube passing through the outer cube is not a physical collision, but a perspective foreshortening along the 4th spatial axis ($w$).
            </p>

            <div className="space-y-4 pt-2 border-t border-gray-200/60">
              <div>
                <div className="flex justify-between text-xs font-mono text-[#0f172a]/70 mb-1">
                  <span>XW ROTATION PLANE</span>
                  <span>{angleXW.toFixed(2)} rad</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="6.28"
                  step="0.05"
                  value={angleXW}
                  onChange={(e) => setAngleXW(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#8b0000]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-[#0f172a]/70 mb-1">
                  <span>YW ROTATION PLANE</span>
                  <span>{angleYW.toFixed(2)} rad</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="6.28"
                  step="0.05"
                  value={angleYW}
                  onChange={(e) => setAngleYW(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0284c7]"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 p-3 rounded-lg bg-gray-50 border border-gray-200 text-[11px] text-[#0f172a]/70">
            <strong>Scientific Note:</strong> 4D and 5D visualizations in this studio are mathematical geometric projections. They do not claim that humans can physically enter higher dimensions.
          </div>
        </div>
      </div>
    </section>
  );
};
