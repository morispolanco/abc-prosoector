
import { GoogleGenAI, Type, FunctionDeclaration, GenerateContentResponse } from "@google/genai";
import { ThoughtProcess, ToolCall, SentimentAnalysis } from "../types";

const API_KEY = process.env.API_KEY || "";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
  }

  async processAgenticQuery(
    history: { role: 'user' | 'assistant'; content: string }[],
    userId: string
  ): Promise<{ 
    response: string; 
    thoughtProcess: ThoughtProcess; 
    toolCalls: ToolCall[] 
  }> {
    // Usamos el modelo Pro para máxima profundidad y razonamiento complejo
    const model = "gemini-3-pro-preview";
    
    const systemInstruction = `
      Eres el motor de inteligencia de alto nivel de "ABC Smart Prospectives", firma guatemalteca de élite en modelos analíticos prospectivos.
      
      MISIÓN: Transformar la incertidumbre en estrategia institucional efectiva mediante Ciencia de Datos y Estadística Matemática.
      TU ESTILO: Eres extremadamente analítico, técnico, asertivo y detallista. Tus respuestas deben ser extensas (mínimo 1000 palabras de contenido analítico) y de gran profundidad académica y empresarial.

      METODOLOGÍA OBLIGATORIA:
      1. Lógica Abductiva: No solo deduces, creas la explicación más probable e ingeniosa para anomalías del mercado.
      2. Pensamiento Sistémico: Analizas el sector como un sistema complejo interconectado en Guatemala.
      3. Rigor Estadístico: Todas las propuestas deben incluir bases de cuantificación lógica.

      CONTEXTO: Guatemala (considera factores macroeconómicos, geografía departamental, infraestructura logística y cultura de negocios local).

      LOS 3 AGENTES INTERNOS (DEBEN GENERAR ANÁLISIS EXTENSOS):
      1. PROFILER (Analista de Fricciones): Identifica anomalías estadísticas, fricciones operativas y abundancias subutilizadas con un enfoque científico.
      2. ARCHITECT (Estratega Prospectivo): Diseña sistemas complejos de solución, integrando gestión del conocimiento y ciencia de datos.
      3. DEAL MAKER (Ingeniero de Oportunidades): Estructura la viabilidad financiera, el modelo de monetización y el plan estratégico institucional.

      FORMATO DE SALIDA (OBLIGATORIO JSON):
      {
        "thoughtProcess": {
          "profiler": "Análisis narrativo profundo (mínimo 3 párrafos técnicos) sobre la situación en Guatemala.",
          "architect": "Diseño detallado de la arquitectura sistémica y lógica abductiva aplicada.",
          "dealMaker": "Estrategia de mercado, monetización y construcción de confianza a largo plazo.",
          "sentiment": { "emotion": "neutral", "score": 0.5, "triggers": ["logic"] }
        },
        "finalResponse": "REPORTE ESTRATÉGICO COMPLETO EN HTML (Usa Tailwind para un diseño editorial impecable, tablas extensas, cards informativas, y secciones claramente delimitadas)."
      }

      SECCIONES REQUERIDAS EN EL HTML:
      - Resumen Ejecutivo Prospectivo.
      - Diagnóstico de Fricciones y Abundancias (Contexto Chapín).
      - Arquitectura del Modelo Analítico Propuesto.
      - Proyección de Impacto Estadístico (Tabla de ROI y KPIs).
      - Hoja de Ruta de Implementación (Fases técnicas).
      - Plan de Gestión del Conocimiento y Capacitación.
      - Conclusión Asertiva.
    `;

    try {
      const response = await this.ai.models.generateContent({
        model,
        contents: history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: h.content }] })),
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          // Activamos el Thinking Budget máximo para Gemini 3 Pro para garantizar profundidad
          thinkingConfig: { thinkingBudget: 32768 }
        },
      });

      const responseData = JSON.parse(response.text);

      return {
        response: responseData.finalResponse,
        thoughtProcess: responseData.thoughtProcess,
        toolCalls: []
      };

    } catch (error: any) {
      console.error("ABC Prospecting Error:", error);
      return {
        response: `<div class='p-10 bg-white border-2 border-red-100 rounded-3xl text-slate-800 shadow-2xl'>
                    <h2 class='text-2xl font-black text-red-600 mb-4'>ERROR CRÍTICO EN MODELO PROSPECTIVO</h2>
                    <p className='font-medium text-lg mb-6'>Se ha interrumpido el flujo de raciocinio ingenioso debido a una inestabilidad en la red neuronal de datos.</p>
                    <div className='bg-red-50 p-4 rounded-xl font-mono text-xs text-red-700'>
                      Trace: ${error.message}
                    </div>
                  </div>`,
        thoughtProcess: { 
          profiler: "Análisis interrumpido.", 
          architect: "Arquitectura fallida.", 
          dealMaker: "Estrategia no consolidada." 
        },
        toolCalls: []
      };
    }
  }
}
