
import React from 'react';
import { ThoughtProcess } from '../types';

interface ThoughtChainProps {
  thought: ThoughtProcess | null;
}

const ThoughtChain: React.FC<ThoughtChainProps> = ({ thought }) => {
  if (!thought) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center text-slate-300">
        <svg className="w-10 h-10 mb-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 7v10c0 1.1.9 2 2 2h12a2 2 0 002-2V7M4 7c0-1.1.9-2 2-2h12a2 2 0 012 2M4 7h16m-9 4h2m-2 4h2" />
        </svg>
        <p className="text-[10px] font-mono italic font-bold uppercase tracking-wider">A la espera de sectorización...</p>
      </div>
    );
  }

  const agents = [
    { id: 'PROFILER', icon: '📊', text: thought.profiler, color: 'text-indigo-600', label: 'Datos y Fricciones' },
    { id: 'ARCHITECT', icon: '📐', text: thought.architect, color: 'text-emerald-700', label: 'Estratega Prospectivo' },
    { id: 'DEAL MAKER', icon: '⚙️', text: thought.dealMaker, color: 'text-slate-800', label: 'Ingeniería de Sistemas' }
  ];

  return (
    <div className="space-y-6 relative">
      <div className="absolute left-[13px] top-4 bottom-4 w-px bg-slate-100"></div>
      
      {agents.map((agent) => (
        <div key={agent.id} className="relative pl-8 group">
          <div className="absolute left-0 top-1 w-7 h-7 bg-white border-2 border-slate-100 rounded-xl flex items-center justify-center text-sm z-10 shadow-sm group-hover:border-emerald-500 transition-all group-hover:shadow-md">
            {agent.icon}
          </div>
          <div className="flex flex-col">
            <span className={`text-[10px] font-black uppercase tracking-[0.15em] mb-1.5 ${agent.color}`}>
              {agent.label}
            </span>
            <div className="text-[11px] leading-relaxed text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-200 group-hover:bg-white transition-colors font-medium">
              {agent.text}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ThoughtChain;
