import React, { useState, useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import ChatHeader from './components/ChatHeader';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import { sessionAPI, chatAPI } from './services/api';
import socketService from './services/socket';
import { Message } from './types';
import './App.scss';

function App() {
  const [sessionId, setSessionId] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize session and socket connection
  useEffect(() => {
    initializeSession();
    initializeSocket();

    return () => {
      socketService.disconnect();
    };
  }, []);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const initializeSession = async () => {
    try {
      console.log('Initializing session...');
      const response = await sessionAPI.create();
      console.log('Session response:', response);
      
      if (response && response.sessionId) {
        setSessionId(response.sessionId);
        console.log('Session ID set:', response.sessionId);
        
        // Load chat history if any
        try {
          const historyResponse = await chatAPI.getHistory(response.sessionId);
          setMessages(historyResponse.messages || []);
        } catch (historyError) {
          console.warn('Failed to load chat history:', historyError);
          // Continue anyway, just with empty messages
        }
      } else {
        throw new Error('Invalid session response');
      }
    } catch (error) {
      console.error('Failed to initialize session:', error);
      setError('Failed to initialize chat session');
      // Set a fallback session ID to prevent infinite loading
      setSessionId('fallback-' + Date.now());
    }
  };

  const initializeSocket = () => {
    socketService.connect();
    
    // Monitor connection status
    const checkConnection = () => {
      setIsConnected(socketService.isConnected());
    };

    const interval = setInterval(checkConnection, 1000);
    
    return () => clearInterval(interval);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (messageContent: string) => {
    if (!sessionId || isLoading) return;

    setIsLoading(true);
    setError(null);

    // Add user message immediately
    const userMessage: Message = {
      id: uuidv4(),
      role: 'user',
      content: messageContent,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);

    try {
      // Send message to backend
      console.log('Sending message to backend:', messageContent, 'Session ID:', sessionId);
      const response = await chatAPI.sendMessage(sessionId, messageContent);
      console.log('Backend response:', response);
      
      if (response && response.success && response.message) {
        setMessages(prev => [...prev, response.message]);
      } else {
        console.error('Invalid response format:', response);
        throw new Error('Invalid response format from server');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setError('Failed to send message. Please try again.');
      
      // Add error message
      const errorMessage: Message = {
        id: uuidv4(),
        role: 'assistant',
        content: 'Sorry, I encountered an error processing your message. Please try again.',
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = async () => {
    if (!sessionId) return;

    try {
      await sessionAPI.clear(sessionId);
      setMessages([]);
      setError(null);
    } catch (error) {
      console.error('Failed to clear chat:', error);
      setError('Failed to clear chat history');
    }
  };

  const handleNewSession = async () => {
    try {
      const response = await sessionAPI.create();
      setSessionId(response.sessionId);
      setMessages([]);
      setError(null);
      
      // Join new session in socket
      if (socketService.isConnected()) {
        socketService.joinSession(response.sessionId);
      }
    } catch (error) {
      console.error('Failed to create new session:', error);
      setError('Failed to create new session');
    }
  };

  if (!sessionId) {
    return (
      <div className="app-loading">
        <div className="loading-spinner"></div>
        <p>Initializing chat session...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <ChatHeader
        sessionId={sessionId}
        onClearChat={handleClearChat}
        onNewSession={handleNewSession}
        isConnected={isConnected}
        messageCount={messages.length}
      />

      <div className="chat-container">
        <div className="messages-container">
          {messages.length === 0 ? (
            <div className="welcome-message">
              <div className="welcome-content">
                <h2>Welcome to News AI Assistant!</h2>
                <p>
                  I'm powered by advanced RAG technology and can help you with questions about the latest news.
                  Ask me about current events, technology, business, world news, and more!
                </p>
                <div className="example-questions">
                  <h3>Try asking:</h3>
                  <ul>
                    <li>"What are the latest technology news?"</li>
                    <li>"Tell me about recent business developments"</li>
                    <li>"What's happening in world news today?"</li>
                    <li>"Any updates on climate change?"</li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <ChatMessage
                key={message.id}
                message={message}
                isTyping={false}
              />
            ))
          )}
          
          {isLoading && (
            <ChatMessage
              message={{
                id: 'typing',
                role: 'assistant',
                content: '',
                timestamp: new Date().toISOString()
              }}
              isTyping={true}
            />
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {error && (
          <div className="error-banner">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="error-close">×</button>
          </div>
        )}

        <ChatInput
          onSendMessage={handleSendMessage}
          disabled={isLoading}
          placeholder={
            isConnected 
              ? "Ask me about the latest news..." 
              : "Connecting... Please wait"
          }
        />
      </div>
    </div>
  );
}

export default App;
