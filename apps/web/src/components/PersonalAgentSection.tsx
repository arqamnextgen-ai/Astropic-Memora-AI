import React, { useState } from 'react';
import { Cpu, Play, CheckCircle2, AlertTriangle, Terminal, ArrowRight, ShieldAlert } from 'lucide-react';

interface AgentTask {
  id: string;
  name: string;
  tools: string[];
  status: 'Completed' | 'Pending Confirmation' | 'Executing';
  requiresConfirmation: boolean;
  result: string;
}

const initialTasks: AgentTask[] = [
  {
    id: 'task-101',
    name: 'Synthesize Weekly Memory Digest & Spacetime Invariant Report',
    tools: ['vault.search', 'physics.lorentz_calc', 'document.summarize'],
    status: 'Completed',
    requiresConfirmation: false,
    result: 'Digest generated: 4 memories indexed, time-dilation invariant verified at v=0.866c.',
  },
  {
    id: 'task-102',
    name: 'Export Encrypted Legacy Vault to Cold Archive (Offline USB Token)',
    tools: ['vault.export_full', 'crypto.kyber_sign', 'filesystem.write'],
    status: 'Pending Confirmation',
    requiresConfirmation: true,
    result: 'Awaiting human authorization gate before exporting unencrypted keys.',
  },
];

export const PersonalAgentSection: React.FC = () => {
  const [tasks, setTasks] = useState<AgentTask[]>(initialTasks);
  const [selectedTask, setSelectedTask] = useState<AgentTask>(initialTasks[1]);

  const handleAuthorize = (id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: 'Completed', result: 'Action authorized by user. Export finalized.' } : t
      )
    );
    if (selectedTask.id === id) {
      setSelectedTask((prev) => ({ ...prev, status: 'Completed', result: 'Action authorized by user. Export finalized.' }));
    }
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 text-xs font-mono text-[#4338ca] font-semibold tracking-wider uppercase mb-1">
          <Cpu className="w-3.5 h-3.5" />
          <span>Phase 7 · Personal AI Agent & Tool Orchestration</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#0f172a]">
          Autonomous Agentic Workflow Engine
        </h2>
        <p className="text-sm text-[#0f172a]/70 font-sans mt-1">
          Bounded agent execution with deterministic tool calling and mandatory human-in-the-loop authorization gates.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Task List (1 col) */}
        <div className="glass-panel p-6 rounded-2xl border border-[rgba(15,23,42,0.1)] shadow-md space-y-3">
          <span className="text-[10px] font-mono text-[#0f172a]/60 uppercase tracking-wider block mb-2">
            Configured Agent Workflows
          </span>

          {tasks.map((task) => (
            <div
              key={task.id}
              onClick={() => setSelectedTask(task)}
              className={`p-4 rounded-xl cursor-pointer border transition-all ${
                selectedTask.id === task.id
                  ? 'bg-white border-[#4338ca] shadow-sm'
                  : 'bg-white/60 hover:bg-white border-gray-200'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                <span className="text-[#0f172a]/60">{task.id}</span>
                <span
                  className={`px-2 py-0.5 rounded font-medium ${
                    task.status === 'Completed'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border border-amber-200'
                  }`}
                >
                  {task.status}
                </span>
              </div>
              <h4 className="font-serif text-sm text-[#0f172a] leading-snug">{task.name}</h4>
            </div>
          ))}
        </div>

        {/* Selected Task Details & Authorization Gate (2 cols) */}
        <div className="lg:col-span-2 glass-panel p-6 sm:p-8 rounded-2xl border border-[rgba(15,23,42,0.1)] shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
              <div>
                <span className="text-[10px] font-mono text-[#4338ca] font-semibold uppercase">
                  EXECUTION DISCIPLINE
                </span>
                <h3 className="font-serif text-2xl text-[#0f172a] mt-0.5">{selectedTask.name}</h3>
              </div>
              <span className="text-xs font-mono text-[#0f172a]/50">{selectedTask.id}</span>
            </div>

            {/* Tools Permitted */}
            <div className="mb-6">
              <span className="text-[10px] font-mono text-[#0f172a]/60 uppercase block mb-2">
                Tools Bound to this Orchestration:
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedTask.tools.map((tool, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-gray-100 text-[#0f172a] border border-gray-200 flex items-center gap-1.5"
                  >
                    <Terminal className="w-3 h-3 text-[#0284c7]" />
                    <span>{tool}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Execution Result Log */}
            <div className="p-4 rounded-xl bg-[#0f172a] text-white font-mono text-xs space-y-2 mb-6">
              <div className="text-[10px] text-gray-400">TELEMETRY AUDIT LOG [WORM-LEDGER]:</div>
              <div className="text-emerald-400">&gt; Verification of tool permissions: GRANTED</div>
              <div className="text-gray-300">&gt; Status: {selectedTask.status}</div>
              <div className="text-sky-300">&gt; Result payload: {selectedTask.result}</div>
            </div>

            {/* Human in the loop confirmation gate */}
            {selectedTask.status === 'Pending Confirmation' && (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start justify-between gap-4">
                <div className="flex items-start gap-2.5">
                  <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-semibold block mb-0.5">Human Authorization Required:</strong>
                    This task touches permanent export permissions. Confirming will execute the cold archive cryptographic packaging.
                  </div>
                </div>
                <button
                  onClick={() => handleAuthorize(selectedTask.id)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-white bg-amber-700 hover:bg-amber-800 transition-colors shrink-0 shadow-xs"
                >
                  Confirm & Authorize
                </button>
              </div>
            )}
          </div>

          <div className="mt-6 pt-3 border-t border-[rgba(15,23,42,0.06)] text-[11px] text-[#0f172a]/60">
            <strong>Security Rule:</strong> Autonomous loops without bounds are prohibited. The backend independently validates every tool argument before invocation.
          </div>
        </div>
      </div>
    </section>
  );
};
