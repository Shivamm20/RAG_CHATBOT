import React from 'react';
import { Message } from '../types';
import './ChatMessage.scss';

interface ChatMessageProps {
  message: Message;
  isTyping?: boolean;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isTyping = false }) => {
  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const renderSources = () => {
    if (!message.sources || message.sources.length === 0) return null;

    return (
      <div className="message-sources">
        <div className="sources-header">Sources:</div>
        <div className="sources-list">
          {message.sources.map((source, index) => (
            <div key={index} className="source-item">
              <a 
                href={source.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="source-link"
              >
                <div className="source-title">{source.title}</div>
                <div className="source-meta">
                  {source.source} • Relevance: {(source.relevanceScore * 100).toFixed(1)}%
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className={`chat-message ${message.role}`}>
      <div className="message-content">
        <div className="message-bubble">
          <div className="message-text">
            {isTyping ? (
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            ) : (
              message.content
            )}
          </div>
          {!isTyping && renderSources()}
        </div>
        <div className="message-meta">
          <span className="message-time">{formatTime(message.timestamp)}</span>
          {message.role === 'assistant' && (
            <span className="message-role">AI Assistant</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
