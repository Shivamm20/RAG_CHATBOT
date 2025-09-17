import React from 'react';
import './ChatHeader.scss';

interface ChatHeaderProps {
  sessionId: string;
  onClearChat: () => void;
  onNewSession: () => void;
  isConnected: boolean;
  messageCount?: number;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({
  sessionId,
  onClearChat,
  onNewSession,
  isConnected,
  messageCount = 0
}) => {
  const formatSessionId = (id: string) => {
    return id.substring(0, 8) + '...';
  };

  return (
    <div className="chat-header">
      <div className="header-left">
        <div className="app-title">
          <h1>News AI Assistant</h1>
          <div className="app-subtitle">
            Powered by RAG & Gemini AI
          </div>
        </div>
      </div>

      <div className="header-center">
        <div className="session-info">
          <div className="session-id">
            Session: {formatSessionId(sessionId)}
          </div>
          <div className="connection-status">
            <div className={`status-indicator ${isConnected ? 'connected' : 'disconnected'}`}>
              <span className="status-dot"></span>
              {isConnected ? 'Connected' : 'Disconnected'}
            </div>
          </div>
          {messageCount > 0 && (
            <div className="message-count">
              {messageCount} messages
            </div>
          )}
        </div>
      </div>

      <div className="header-right">
        <div className="header-actions">
          <button
            onClick={onClearChat}
            className="action-button clear-button"
            title="Clear chat history"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 6H5H21"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Clear
          </button>

          <button
            onClick={onNewSession}
            className="action-button new-session-button"
            title="Start new session"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 5V19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5 12H19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            New Chat
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;
