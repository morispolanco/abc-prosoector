
import React from 'react';
import { ToolCall } from '../types';

interface ToolConsoleProps {
  toolCalls: ToolCall[];
}

const ToolConsole: React.FC<ToolConsoleProps> = ({ toolCalls }) => {
  if (toolCalls.length === 0) {
    return (
      <div className="text-[10px] text-slate-400 font-mono italic p-4 bg-slate-50 rounded-lg border border-slate-200 border-dashed font-semibold">
        Estado inactivo... Sin llamadas de API.
      </div>
    );
  }

  return (
    <div className="space-y-3 font-mono">
      {toolCalls.map((call, idx) => (
        <div key={idx} className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
          <div className="px-3 py-1.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
            <span className="text-[10px] text-emerald-600 font-bold uppercase">{call.name}</span>
            <span className="text-[9px] text-slate-400 tracking-tighter font-bold">EXEC_OK</span>
          </div>
          <div className="p-3 space-y-2">
            <div>
              <span className="text-[9px] text-slate-400 block uppercase mb-1 font-bold">Argumentos:</span>
              <pre className="text-[11px] text-slate-600 overflow-x-auto bg-slate-50 p-2 rounded border border-slate-100">
                {JSON.stringify(call.args, null, 2)}
              </pre>
            </div>
            {call.result && (
              <div className="pt-2 border-t border-slate-100">
                <span className="text-[9px] text-slate-400 block uppercase mb-1 font-bold">Resultado:</span>
                <pre className="text-[11px] text-emerald-600 overflow-x-auto bg-emerald-50/30 p-2 rounded border border-emerald-100">
                  {JSON.stringify(call.result, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ToolConsole;
