
import React, { useState, useRef, useEffect } from 'react';
import { GeminiService } from './services/gemini';
import { Message, ThoughtProcess, ToolCall } from './types';
import ChatMessage from './components/ChatMessage';
import ThoughtChain from './components/ThoughtChain';
import ToolConsole from './components/ToolConsole';

const gemini = new GeminiService();

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeThought, setActiveThought] = useState<ThoughtProcess | null>(null);
  const [activeToolCalls, setActiveToolCalls] = useState<ToolCall[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsProcessing(true);
    // Limpiamos los estados de pensamiento anteriores para la nueva consulta
    setActiveThought(null);
    setActiveToolCalls([]);

    const history = messages.map(m => ({ role: m.role, content: m.content }));
    history.push({ role: 'user', content: input });

    const result = await gemini.processAgenticQuery(history, 'prospect_user_alpha');

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: result.response,
      thoughtProcess: result.thoughtProcess,
      toolCalls: result.toolCalls,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, assistantMessage]);
    setActiveThought(result.thoughtProcess);
    setActiveToolCalls(result.toolCalls);
    setIsProcessing(false);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#F1F5F9] text-slate-900">
      {/* Sidebar: ABC Smart Prospectives Deep Intelligence */}
      <aside className="hidden lg:flex flex-col w-[450px] border-r border-slate-200 bg-white p-8 gap-8 overflow-y-auto shadow-2xl z-20">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 bg-emerald-800 rounded-2xl flex items-center justify-center shadow-2xl border-b-4 border-emerald-950">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tighter leading-none">ABC SMART</h1>
            <p className="text-[10px] text-emerald-700 font-mono font-bold tracking-[0.3em] uppercase">DEEP PROSPECTIVES</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-end">
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Capacidad de Razonamiento</p>
            <span className="text-[10px] font-mono font-bold text-emerald-600">32K TOKENS</span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-800 w-full animate-pulse"></div>
          </div>
        </div>

        <section className="flex-1 space-y-10">
          <div>
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
              <span className="flex-1 h-px bg-slate-100"></span>
              Lógica Abductiva
              <span className="flex-1 h-px bg-slate-100"></span>
            </h2>
            <ThoughtChain thought={activeThought} />
          </div>

          <div>
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
              <span className="flex-1 h-px bg-slate-100"></span>
              Inferencia Sistémica
              <span className="flex-1 h-px bg-slate-100"></span>
            </h2>
            <ToolConsole toolCalls={activeToolCalls} />
          </div>
        </section>

        <div className="pt-8 border-t border-slate-100">
          <div className="bg-emerald-950 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
                <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12 7a1 1 0 110-2h5V2a1 1 0 112 0v5a1 1 0 01-1 1h-6zm-3 1a1 1 0 00-1 1V14.586l-2.293-2.293a1 1 0 00-1.414 1.414l4 4a1 1 0 001.414 0l4-4a1 1 0 00-1.414-1.414L10 14.586V9a1 1 0 00-1-1z" clipRule="evenodd"></path></svg>
            </div>
            <div className="relative z-10">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[11px] text-emerald-400 font-black tracking-widest uppercase">Modelo Pro 2.5</span>
                <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></div>
                </div>
              </div>
              <p className="text-xs text-emerald-50/70 font-medium leading-relaxed italic">"Analizando abundancias subyacentes en la infraestructura productiva nacional."</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Analysis Theater */}
      <main className="flex-1 flex flex-col relative bg-slate-50/50">
        <header className="flex items-center justify-between px-10 py-5 border-b border-slate-200 bg-white/90 backdrop-blur-xl sticky top-0 z-10">
          <div className="flex items-center gap-6">
            <div className="px-3 py-1 bg-slate-900 text-white rounded-md text-[10px] font-black font-mono tracking-tighter">
              ENGINE: GEMINI-3-PRO
            </div>
            <div className="h-4 w-px bg-slate-200"></div>
            <span className="text-sm font-black text-slate-800 tracking-tight uppercase">Terminal de Prospección Estratégica</span>
          </div>
          <div className="flex items-center gap-8">
             <div className="text-right">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Certificación Técnica</p>
               <p className="text-xs font-black text-emerald-700">ISO-PROSPECTIVE 2025</p>
             </div>
          </div>
        </header>

        {/* Extended Report View */}
        <div className="flex-1 overflow-y-auto p-4 md:p-16 space-y-12 scroll-smooth">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center max-w-3xl mx-auto text-center space-y-12">
              <div className="relative">
                <div className="absolute -inset-10 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="relative w-32 h-32 bg-white rounded-[2rem] flex items-center justify-center border border-slate-200 shadow-2xl transition-transform hover:rotate-6">
                  <svg className="w-16 h-16 text-emerald-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.75 17L9 21h6l-.75-4M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              
              <div className="space-y-6">
                <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-[0.9]">
                  ANÁLISIS DE<br/>
                  <span className="text-emerald-700">SISTEMAS COMPLEJOS</span>
                </h2>
                <p className="text-slate-500 text-xl font-medium leading-relaxed max-w-2xl mx-auto">
                  Ejecutamos modelos de estadística matemática e investigación científica para detectar oportunidades institucionales en Guatemala.
                </p>
                <div className="flex flex-wrap justify-center gap-4 pt-6">
                  {['Energía Renovable', 'Logística Intermodal', 'Agrotech Export', 'Microfinanzas'].map(tag => (
                    <span key={tag} className="px-5 py-2 bg-white border border-slate-200 rounded-2xl text-[11px] font-black text-slate-700 shadow-xl hover:border-emerald-500 transition-colors cursor-default">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((m) => (
              <ChatMessage key={m.id} message={m} onShowThought={setActiveThought} />
            ))
          )}
          
          {isProcessing && (
            <div className="flex flex-col gap-6 items-center justify-center p-16 bg-white/80 rounded-[3rem] border border-dashed border-emerald-300 shadow-2xl animate-pulse mx-auto max-w-2xl">
               <div className="relative w-20 h-20">
                  <div className="absolute inset-0 border-4 border-emerald-100 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-emerald-600 rounded-full border-t-transparent animate-spin"></div>
               </div>
               <div className="text-center space-y-2">
                 <span className="text-sm font-black text-emerald-900 uppercase tracking-[0.3em]">Procesando Pensamiento Profundo</span>
                 <p className="text-xs text-emerald-700/60 font-mono">Aplicando lógica abductiva a variables macroeconómicas...</p>
               </div>
            </div>
          )}
          <div ref={scrollRef} className="h-10" />
        </div>

        {/* High Performance Input */}
        <div className="p-10 pt-0">
          <div className="max-w-5xl mx-auto relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-emerald-800 via-emerald-500 to-slate-900 rounded-[2.5rem] blur-xl opacity-20 group-focus-within:opacity-40 transition duration-700"></div>
            <div className="relative flex items-end gap-5 bg-white p-5 rounded-[2.5rem] border border-slate-200 focus-within:border-emerald-600 transition-all shadow-[0_35px_60px_-15px_rgba(0,0,0,0.1)]">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                placeholder="Introduzca el sector o desafío estratégico para iniciar el modelaje..."
                rows={1}
                className="flex-1 bg-transparent border-none focus:ring-0 text-slate-800 placeholder-slate-300 p-4 max-h-60 resize-none font-black text-xl leading-tight"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isProcessing}
                className={`p-6 rounded-[1.8rem] transition-all flex items-center justify-center ${
                  input.trim() && !isProcessing 
                    ? 'bg-slate-900 text-white shadow-2xl hover:bg-emerald-800 hover:scale-105 active:scale-95' 
                    : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                }`}
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
            <div className="flex justify-between items-center mt-6 px-6">
               <div className="flex gap-4">
                 <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Excelencia Humana</p>
                 <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Ciencia Rigurosa</p>
               </div>
              <p className="text-[10px] text-emerald-800 font-black uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full">
                ABC Smart Prospectives S.A. © 2025
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
