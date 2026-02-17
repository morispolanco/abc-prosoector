
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  thoughtProcess?: ThoughtProcess;
  toolCalls?: ToolCall[];
  sentiment?: SentimentAnalysis;
  timestamp: number;
}

export interface SentimentAnalysis {
  emotion: 'urgency' | 'frustration' | 'excitement' | 'neutral' | 'skepticism';
  score: number; // 0 to 1
  triggers: ('price_sensitivity' | 'fomo' | 'solution_need' | 'authority' | 'logic')[];
}

export interface ThoughtProcess {
  profiler: string;
  architect: string;
  dealMaker: string;
  sentiment?: SentimentAnalysis;
}

export interface ToolCall {
  name: string;
  args: any;
  result?: any;
}
