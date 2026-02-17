
import React, { useRef, useState } from 'react';
import { Message, ThoughtProcess } from '../types';
// @ts-ignore
import html2pdf from 'html2pdf.js';

interface ChatMessageProps {
  message: Message;
  onShowThought: (thought: ThoughtProcess) => void;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, onShowThought }) => {
  const isAssistant = message.role === 'assistant';
  const reportRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleExportPdf = () => {
    if (!reportRef.current) return;
    
    setIsExporting(true);
    const element = reportRef.current;
    
    const opt = {
      margin: [15, 15],
      filename: `Reporte_ABC_Smart_${new Date().toISOString().split('T')[0]}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2, 
        useCORS: true,
        letterRendering: true,
        logging: false
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf()
      .set(opt)
      .from(element)
      .save()
      .then(() => {
        setIsExporting(false);
      })
      .catch((err: any) => {
        console.error("Error exporting PDF:", err);
        setIsExporting(false);
      });
  };

  return (
    <div className={`flex ${isAssistant ? 'justify-start' : 'justify-end'} group animate-in fade-in slide-in-from-bottom-4 duration-500`}>
      <div className={`w-full ${isAssistant ? 'max-w-5xl' : 'max-w-2xl'} ${isAssistant ? 'bg-white border border-slate-200 shadow-2xl overflow-hidden' : 'bg-slate-900 text-white font-bold shadow-xl'} rounded-[2.5rem] p-8 md:p-12 transition-all hover:shadow-emerald-500/5 relative`}>
        
        {isAssistant && (
          <div className="flex flex-wrap items-center gap-4 mb-10 border-b border-slate-100 pb-6 no-print">
             <div className="w-3 h-3 bg-emerald-600 rounded-full animate-pulse shadow-[0_0_10px_rgba(5,150,105,0.5)]"></div>
             <div className="flex flex-col">
                <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] font-mono">Reporte Analítico Prospectivo</span>
                <span className="text-[9px] text-emerald-600 font-bold uppercase tracking-widest">Certificado ABC-S.P.</span>
             </div>
             
             <div className="ml-auto flex items-center gap-4">
               {message.thoughtProcess && (
                  <button 
                    onClick={() => onShowThought(message.thoughtProcess!)}
                    className="flex items-center gap-2 text-[10px] text-slate-500 hover:text-emerald-700 uppercase tracking-widest font-black font-mono transition-colors group/btn"
                  >
                    <svg className="w-4 h-4 group-hover/btn:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    Trazabilidad
                  </button>
               )}
               
               <button 
                  onClick={handleExportPdf}
                  disabled={isExporting}
                  className={`flex items-center gap-2 text-[10px] uppercase tracking-widest font-black font-mono transition-all px-3 py-1.5 rounded-lg border ${isExporting ? 'bg-slate-50 text-slate-300 border-slate-100 cursor-wait' : 'bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 shadow-sm'}`}
               >
                 <svg className={`w-4 h-4 ${isExporting ? 'animate-bounce' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                 </svg>
                 {isExporting ? 'Procesando...' : 'Exportar PDF'}
               </button>
             </div>
          </div>
        )}
        
        {/* Contenedor del Reporte (Este es el que se exporta) */}
        <div ref={reportRef} className={`${isAssistant ? 'pdf-content' : ''}`}>
          {isAssistant ? (
            <div 
              className="prose prose-slate prose-lg max-w-none text-slate-800 leading-relaxed 
                         prose-headings:font-black prose-headings:tracking-tighter prose-headings:text-slate-900 
                         prose-h1:text-5xl prose-h2:text-3xl prose-h3:text-xl
                         prose-strong:text-emerald-900 prose-strong:font-black
                         prose-table:rounded-3xl prose-table:overflow-hidden prose-table:shadow-xl prose-table:border prose-table:border-slate-100
                         prose-thead:bg-slate-900 prose-thead:text-white
                         prose-th:p-4 prose-td:p-4 prose-td:border-b prose-td:border-slate-50"
              dangerouslySetInnerHTML={{ __html: message.content }}
            />
          ) : (
            <div className="text-xl md:text-2xl leading-tight whitespace-pre-wrap tracking-tight">
              {message.content}
            </div>
          )}
          
          {isAssistant && (
            <div className="mt-12 pt-8 border-t border-slate-100 flex justify-between items-center opacity-70">
               <div className="flex flex-col">
                 <span className="text-[10px] font-black font-mono text-slate-400 uppercase tracking-widest">ABC Smart Prospectives S.A.</span>
                 <span className="text-[8px] font-mono text-slate-300">Validación de Integridad: {message.id}</span>
               </div>
               <div className="text-right">
                 <span className="text-[9px] font-black text-emerald-700 uppercase">Guatemala, CA</span>
               </div>
            </div>
          )}
        </div>

        {!isAssistant && (
           <div className="mt-12 pt-8 border-t border-white/10 text-white/40 text-[10px] font-black font-mono flex justify-between items-center uppercase tracking-widest">
             <span>CLIENT_PROMPT_NODE</span>
             <span>{new Date(message.timestamp).toLocaleTimeString()}</span>
           </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
