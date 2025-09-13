# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Core Development
- `npm run dev` - Start development server (Next.js on port 3000)
- `npm run build` - Build production bundle
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

### Testing and Quality
The project uses TypeScript strict mode and ESLint for code quality. Always run `npm run type-check` before committing changes.

## Architecture Overview

### Tech Stack
- **Frontend**: Next.js 14 (Pages Router) with TypeScript
- **Styling**: Tailwind CSS with custom cyberpunk theme
- **State Management**: React Context API (useChat, useTheme)
- **Animations**: Framer Motion
- **Backend Integration**: Ready for Python backend via REST API

### Core Architectural Patterns

#### Context-Based State Management
The application uses React Context for global state:
- **ChatProvider** (`src/hooks/useChat.tsx`): Manages chat sessions, messages, and localStorage persistence
- **ThemeProvider** (`src/hooks/useTheme.tsx`): Handles dark/light mode theming

#### Component Structure
```
src/
├── components/          # UI Components
│   ├── ChatInterface.tsx    # Main chat container with animated backgrounds
│   ├── ChatInput.tsx        # Message input with send functionality  
│   ├── Header.tsx           # App header with theme toggle
│   ├── MessageBubble.tsx    # Individual message display
│   └── ThemeToggle.tsx      # Dark/light mode switcher
├── hooks/              # React Context Providers
│   ├── useChat.tsx          # Chat state management + localStorage
│   └── useTheme.tsx         # Theme state management
├── types/              # TypeScript definitions
│   └── index.ts            # Message, ChatSession, Theme types
└── utils/              # Business logic utilities
    ├── api.ts              # Backend API integration with fallback
    └── chatUtils.ts        # Chat helpers + simulation logic
```

### Key Design Patterns

#### Backend Integration with Graceful Degradation
The app is architected to work with or without a Python backend:
- **Primary**: REST API calls to Python backend (`/api/chat`, `/api/health`)
- **Fallback**: Local simulation mode when backend unavailable
- **Auto-detection**: `testBackendConnection()` automatically determines availability

#### Message Flow Architecture
1. User input → `ChatInput` component
2. `useChat.sendMessage()` → Updates local state immediately
3. API call (with fallback) → `sendMessageWithFallback()` in `api.ts`
4. Bot response → Updates chat session in context
5. Auto-persistence → localStorage via useEffect hooks

#### Session-Based Chat Management  
- Each conversation is a `ChatSession` with unique ID
- Messages persist in localStorage with timestamp/sender metadata
- Sessions auto-restore on page reload via `currentSessionId` storage

### Custom Theme System

#### Tailwind Configuration
Custom color scheme defined in `tailwind.config.js`:
- **cyber-dark/light**: Primary UI colors for dark/light modes
- **neon-cyan/purple/green**: Accent colors for futuristic styling
- **Custom animations**: `glow`, `float`, `pulse-slow` for cyberpunk effects

#### Theme Implementation
- CSS classes toggle based on `dark` className on root element
- System preference detection with manual override capability
- Smooth transitions between modes using Tailwind utilities

## Backend Integration

### Environment Setup
Create `.env.local` with:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

### Expected Backend Endpoints
- **POST /api/chat**: Main chat endpoint accepting `{message, sessionId?, context?}`
- **GET /api/health**: Health check returning `{status, timestamp}`

### API Request/Response Format
Refer to `src/utils/api.ts` for complete TypeScript interfaces. The backend should handle:
- Message history context in requests
- Session ID management
- Error responses with appropriate HTTP status codes

## Development Guidelines

### TypeScript Usage
- Strict mode enabled - all files must be properly typed
- Path aliases configured: `@/*` → `src/*`, `@/components/*` → `src/components/*`
- Custom types defined in `src/types/index.ts`

### State Management Patterns
- Use React Context for global state (theme, chat sessions)
- Local component state for UI-specific data (loading, form inputs)
- localStorage for persistence - wrapped in try/catch for SSR compatibility

### Animation Guidelines
- Framer Motion for component animations and transitions
- Custom Tailwind animations for background effects and loading states
- Use `initial`, `animate`, `exit` props for consistent motion design

### Error Handling
- API calls wrapped in try/catch with fallback to simulation mode
- Loading states managed in chat context
- Graceful degradation when localStorage unavailable

## File Organization

### Component Patterns
- Each component in separate file with single default export
- Props interfaces defined inline or in types folder
- Hooks and context providers in dedicated `hooks/` directory

### Styling Approach
- Tailwind utility classes with custom theme extensions
- Responsive design using Tailwind breakpoint prefixes
- Dark mode using `dark:` prefix variants
- Glass morphism effects via custom CSS classes in `globals.css`

### Development Notes
- Pages Router structure (not App Router) - main page in `pages/index.tsx`
- Custom `_app.tsx` wraps entire app with providers
- Static assets in `public/` directory
- Next.js configuration disables experimental App Directory