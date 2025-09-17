export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  sources?: Source[];
}

export interface Source {
  title: string;
  url: string;
  source: string;
  relevanceScore: number;
}

export interface Session {
  id: string;
  createdAt: string;
  lastActivity: string;
  messageCount: number;
}

export interface ChatResponse {
  success: boolean;
  message: Message;
}

export interface SessionResponse {
  success: boolean;
  sessionId: string;
  session: Session;
}

export interface HistoryResponse {
  success: boolean;
  sessionId: string;
  messages: Message[];
}

export interface StreamEvent {
  type: 'user_message' | 'bot_message' | 'complete' | 'error';
  data?: Message;
  error?: string;
}
