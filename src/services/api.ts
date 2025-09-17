import axios from 'axios';
import { ChatResponse, SessionResponse, HistoryResponse, Message } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';
console.log('API_BASE_URL:', API_BASE_URL);

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const sessionAPI = {
  create: async (): Promise<SessionResponse> => {
    const response = await api.post('/session/create');
    return response.data;
  },

  get: async (sessionId: string): Promise<SessionResponse> => {
    const response = await api.get(`/session/${sessionId}`);
    return response.data;
  },

  clear: async (sessionId: string): Promise<{ success: boolean; message: string }> => {
    const response = await api.delete(`/session/${sessionId}/clear`);
    return response.data;
  },

  extend: async (sessionId: string): Promise<{ success: boolean; session: any }> => {
    const response = await api.post(`/session/${sessionId}/extend`);
    return response.data;
  },
};

export const chatAPI = {
  sendMessage: async (sessionId: string, message: string): Promise<ChatResponse> => {
    const response = await api.post('/chat/message', {
      sessionId,
      message,
    });
    return response.data;
  },

  getHistory: async (sessionId: string): Promise<HistoryResponse> => {
    const response = await api.get(`/chat/history/${sessionId}`);
    return response.data;
  },

  streamMessage: (sessionId: string, message: string): EventSource => {
    const url = `${API_BASE_URL}/chat/stream`;
    const eventSource = new EventSource(url);
    
    // Send the message via POST (EventSource doesn't support POST directly)
    fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ sessionId, message }),
    }).catch(error => {
      console.error('Error sending stream message:', error);
    });

    return eventSource;
  },
};

export const healthAPI = {
  check: async (): Promise<{ status: string; services: any }> => {
    const response = await api.get('/health');
    return response.data;
  },
};

export default api;
