# RAG Chatbot Frontend 🌐

A modern, responsive React TypeScript frontend for the RAG-powered news chatbot featuring real-time chat capabilities, session management, and intelligent AI responses.

## 🚀 Features

- **Modern Chat Interface**: Clean, intuitive design with message bubbles
- **Real-time Messaging**: Socket.IO integration for live chat updates
- **Session Management**: Automatic session creation and persistence
- **Chat History**: Persistent conversation history per session
- **Source Citations**: Display article sources with relevance scores
- **Responsive Design**: Mobile-first approach optimized for all devices
- **Error Handling**: Comprehensive error states and user feedback
- **Loading States**: Visual feedback during API calls and responses
- **TypeScript**: Full type safety and enhanced developer experience

## 🛠️ Tech Stack

- **Framework**: React v19.1.1 with TypeScript v4.9.5
- **Styling**: SCSS/Sass v1.92.1 for modern UI design
- **HTTP Client**: Axios v1.12.2 for API communication
- **Real-time**: Socket.IO Client v4.8.1 for live chat
- **Build Tool**: Create React App with Webpack
- **State Management**: React Hooks (useState, useEffect, useRef)
- **Testing**: Jest & React Testing Library
- **Code Quality**: ESLint, TypeScript compiler

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- npm or yarn
- Backend API running on port 3001

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd rag-chatbot-frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Setup**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Required Environment Variables**
```env
# API Configuration
REACT_APP_API_URL=http://localhost:3001/api

# Development Settings
GENERATE_SOURCEMAP=false
DISABLE_ESLINT_PLUGIN=true
FAST_REFRESH=true
```

5. **Start Development Server**
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
```

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── ChatHeader.tsx   # Chat header with session info and controls
│   ├── ChatHeader.scss  # Header styling
│   ├── ChatMessage.tsx  # Individual message component
│   ├── ChatMessage.scss # Message styling
│   ├── ChatInput.tsx    # Message input component
│   └── ChatInput.scss   # Input styling
├── services/            # API and external service integrations
│   ├── api.ts          # HTTP API client and endpoints
│   └── socket.ts       # Socket.IO client service
├── types/              # TypeScript type definitions
│   └── index.ts        # Shared interfaces and types
├── App.tsx             # Main application component
├── App.scss            # Global application styles
└── index.tsx           # Application entry point
```

## Component Architecture

### App.tsx
Main application component that manages:
- Session initialization and management
- Message state and chat history
- Socket connection status
- Error handling and loading states

### ChatHeader
Header component featuring:
- Application branding and title
- Session ID display
- Connection status indicator
- Clear chat and new session buttons

### ChatMessage
Message display component with:
- User and assistant message styling
- Source citation display
- Timestamp formatting
- Typing indicator animation

### ChatInput
Input component providing:
- Auto-resizing textarea
- Send button with loading states
- Character count and input hints
- Keyboard shortcuts (Enter to send)

## API Integration

### Session Management
- `POST /api/session/create` - Create new chat session
- `GET /api/session/:id` - Get session information
- `DELETE /api/session/:id/clear` - Clear chat history
- `POST /api/session/:id/extend` - Extend session TTL

### Chat Operations
- `POST /api/chat/message` - Send message and get response
- `GET /api/chat/history/:sessionId` - Retrieve chat history
- `POST /api/chat/stream` - Stream responses (Server-Sent Events)

### Real-time Features
- Socket.IO connection for live updates
- Automatic session joining/leaving
- Connection status monitoring
- Real-time message delivery

## Styling Architecture

### SCSS Structure
- **Component-scoped styles**: Each component has its own SCSS file
- **Global styles**: App.scss contains global styles and variables
- **Responsive design**: Mobile-first approach with breakpoints
- **Dark mode support**: CSS media queries for dark theme

### Design System
- **Colors**: Modern gradient backgrounds and consistent color palette
- **Typography**: System fonts with proper hierarchy
- **Spacing**: Consistent spacing scale using rem units
- **Animations**: Smooth transitions and micro-interactions

## Key Features Implementation

### Session Management
```typescript
// Create new session
const response = await sessionAPI.create();
setSessionId(response.sessionId);

// Clear chat history
await sessionAPI.clear(sessionId);
setMessages([]);
```

### Real-time Messaging
```typescript
// Socket connection
socketService.connect();
socketService.joinSession(sessionId);

// Listen for new messages
socketService.onNewMessage((message) => {
  setMessages(prev => [...prev, message]);
});
```

### Message Handling
```typescript
// Send message with optimistic updates
const userMessage = { /* user message */ };
setMessages(prev => [...prev, userMessage]);

const response = await chatAPI.sendMessage(sessionId, content);
setMessages(prev => [...prev, response.message]);
```

## Responsive Design

### Breakpoints
- **Mobile**: < 480px
- **Tablet**: 481px - 768px
- **Desktop**: > 768px

### Mobile Optimizations
- Collapsible header layout
- Touch-friendly button sizes
- Optimized message bubble sizes
- Simplified navigation

## Performance Optimizations

### React Optimizations
- **useCallback** for event handlers
- **useMemo** for expensive calculations
- **Lazy loading** for components (if needed)
- **Virtual scrolling** for large message lists (future enhancement)

### Network Optimizations
- **Request debouncing** for typing indicators
- **Connection pooling** via Axios
- **Retry logic** for failed requests
- **Caching** for session data

## Development

### Available Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Lint code
npm run lint

# Format code
npm run format
```

### Development Guidelines

1. **Component Structure**: Keep components small and focused
2. **TypeScript**: Use strict typing for all props and state
3. **SCSS**: Follow BEM methodology for class naming
4. **Error Handling**: Always handle loading and error states
5. **Accessibility**: Include ARIA labels and keyboard navigation

## Building for Production

```bash
# Create production build
npm run build

# Serve build locally for testing
npx serve -s build
```

The build folder will contain optimized static files ready for deployment.

## Deployment

### Static Hosting (Recommended)
- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect GitHub repo for automatic deployments
- **AWS S3**: Upload build files to S3 bucket with static hosting
- **GitHub Pages**: Use `gh-pages` package for deployment

### Environment Variables for Production
```env
REACT_APP_API_URL=https://your-backend-domain.com
```

### Build Optimization
- **Code splitting**: Automatic with Create React App
- **Tree shaking**: Removes unused code
- **Minification**: CSS and JS minification
- **Compression**: Gzip compression for assets

## Browser Support

- **Chrome**: Latest 2 versions
- **Firefox**: Latest 2 versions
- **Safari**: Latest 2 versions
- **Edge**: Latest 2 versions
- **Mobile browsers**: iOS Safari, Chrome Mobile

## Troubleshooting

### Common Issues

1. **API Connection Failed**:
   - Check if backend is running on correct port
   - Verify REACT_APP_API_URL in .env file
   - Check CORS configuration in backend

2. **Socket Connection Issues**:
   - Ensure Socket.IO server is running
   - Check network connectivity
   - Verify Socket.IO version compatibility

3. **Build Errors**:
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`
   - Check TypeScript errors: `npm run type-check`
   - Verify all dependencies are compatible

### Debug Mode
Enable debug logging by adding to .env:
```env
REACT_APP_DEBUG=true
```

## Future Enhancements

1. **Advanced Features**:
   - Message search and filtering
   - Export chat history
   - Multiple chat sessions/tabs
   - Voice input/output

2. **Performance**:
   - Virtual scrolling for large chats
   - Message pagination
   - Image/file upload support
   - Offline support with service workers

3. **UI/UX**:
   - Custom themes and personalization
   - Message reactions and interactions
   - Rich text formatting
   - Drag and drop file uploads

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
