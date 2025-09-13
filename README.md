# Futuristic Chatbot 🤖

A modern, dual-themed AI chatbot interface built with Next.js, TypeScript, and Tailwind CSS. Features both Facebook-like clean styling in light mode and cyberpunk aesthetics in dark mode, with conversation history and seamless theme switching.

## Features ✨

- 🎨 **Dual Theme Design** - Facebook-like clean interface in light mode, cyberpunk aesthetics in dark mode
- 🌙 **Smart Theme Toggle** - Automatic system preference detection with manual override
- 💬 **Enhanced Chat Experience** - Larger user message bubbles and optimized readability
- ➕ **New Chat Functionality** - Easy-to-access "New Chat" button in the header
- 💾 **Persistent Sessions** - Chat history stored in localStorage with session management
- 🚀 **Smooth Animations** - Powered by Framer Motion for delightful interactions
- 📱 **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- 🔌 **Backend Ready** - Built-in Python backend integration with graceful fallback
- ⚡ **TypeScript Strict** - Fully typed for enhanced development experience
- 🎯 **Accessibility First** - ARIA labels, keyboard navigation, and screen reader support

## Tech Stack 🛠️

- **Frontend Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React Context API
- **Storage**: localStorage for persistence

## Getting Started 🚀

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure 📁

```
src/
├── components/          # React components
│   ├── ChatInterface.tsx    # Main chat interface with animated backgrounds
│   ├── ChatInput.tsx        # Enhanced message input with Facebook-like styling
│   ├── Header.tsx           # App header with New Chat button and theme toggle
│   ├── MessageBubble.tsx    # Dual-themed message bubbles with larger user messages
│   └── ThemeToggle.tsx      # Smart dark/light mode switcher
├── hooks/              # Custom React hooks
│   ├── useChat.tsx          # Chat state management
│   └── useTheme.tsx         # Theme management
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions
│   ├── api.ts              # Backend API utilities
│   └── chatUtils.ts        # Chat helper functions
└── styles/             # Global styles
    └── globals.css
```

## Connecting Your Python Backend 🔗

The chatbot is ready to connect to your Python backend. Here's how:

1. **Create a `.env.local` file** in the project root:
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
   ```

2. **Your backend should implement these endpoints**:

   ### POST /api/chat
   Request:
   ```json
   {
     "message": "User's message",
     "sessionId": "optional-session-id",
     "context": {
       "previousMessages": [
         {
           "role": "user|assistant",
           "content": "message content",
           "timestamp": "2024-01-01T00:00:00Z"
         }
       ]
     }
   }
   ```

   Response:
   ```json
   {
     "response": "AI response",
     "sessionId": "session-id",
     "timestamp": "2024-01-01T00:00:00Z"
   }
   ```

   ### GET /api/health
   Response:
   ```json
   {
     "status": "healthy",
     "timestamp": "2024-01-01T00:00:00Z"
   }
   ```

3. **The app will automatically**:
   - Detect if your backend is available
   - Fallback to simulation mode if backend is offline
   - Handle errors gracefully

## Features Deep Dive 🔍

### Dual Theme System
**Light Mode (Facebook-like):**
- Clean white backgrounds with subtle gray borders
- Blue user message bubbles with white text
- Light gray bot message bubbles with dark text
- Minimal, modern input styling
- Facebook-blue accent colors and buttons

**Dark Mode (Cyberpunk):**
- Futuristic neon color schemes
- Glass morphism effects and transparency
- Animated background elements
- Gradient buttons and neon borders
- Cyberpunk-inspired animations

### Enhanced Chat System
- **Larger User Messages** - 90% width for better visibility (vs 80% for bot messages)
- **Session Management** - Create new chats with dedicated button in header
- **Auto-persistence** - All conversations saved to localStorage
- **Message History** - Timestamps and sender avatars for each message
- **Smart Fallback** - Works with or without backend connection
- **Loading States** - Elegant typing indicators and animations
- **Auto-scroll** - Smooth scrolling to latest messages

### Advanced Animations
- **Message Entrance** - Staggered animations for new messages
- **Interactive Elements** - Scale and rotation effects on hover
- **Background Motion** - Floating geometric shapes (dark mode)
- **Smooth Transitions** - Theme switching and state changes
- **Loading Indicators** - Rotating spinners and pulse effects

## Usage 🛠️

### Creating New Chats
- Click the "New Chat" button in the header to start fresh conversations
- Previous chats are automatically saved and can be accessed later
- Each session maintains its own message history

### Theme Switching
- Use the theme toggle in the header to switch between light and dark modes
- Light mode: Clean, Facebook-like interface
- Dark mode: Futuristic cyberpunk aesthetics
- System preference is automatically detected on first visit

### Message Features
- **User messages**: Larger bubbles (90% width) with blue background in light mode
- **Bot messages**: Standard width (80%) with gray background in light mode
- **Timestamps**: Displayed below each message with clock icon
- **Auto-scroll**: Automatically scrolls to newest messages

## Customization 🎨

### Theme Colors
Edit the color scheme in `tailwind.config.js`:
```javascript
colors: {
  'cyber-dark': { /* Dark theme colors */ },
  'cyber-light': { /* Light theme colors */ },
  'neon-cyan': { /* Cyberpunk accent colors */ },
  'neon-purple': { /* Secondary accent colors */ },
  // Add your custom colors
}
```

### Message Styling
Customize message bubbles in `src/styles/globals.css`:
```css
.user-message {
  /* Light mode: Facebook blue, Dark mode: Neon cyan */
}

.bot-message {
  /* Light mode: Light gray, Dark mode: Dark with neon border */
}
```

### Animations
Modify animations using Framer Motion in component files or Tailwind config for CSS animations.

## Development Commands 💻

- `npm run dev` - Start development server (Next.js on port 3000)
- `npm run build` - Build production bundle
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking (strict mode)

## Screenshots 📸

### Light Mode (Facebook-like)
- Clean, minimalist interface with blue user messages
- Light gray bot messages for optimal readability
- Modern input field with subtle borders
- Familiar Facebook Messenger styling

### Dark Mode (Cyberpunk)
- Futuristic neon color schemes
- Animated background elements
- Glass morphism effects
- Cyberpunk-inspired gradients and glows

### Key Features
- **New Chat Button** - Easily accessible in the header
- **Dual Theme Support** - Seamless switching between themes
- **Enhanced Message Bubbles** - Larger user messages, optimized bot messages
- **Responsive Design** - Works on all screen sizes

## Browser Support 🌐

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing 🤝

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License 📄

This project is licensed under the MIT License - see the LICENSE file for details.

## Recent Updates ✨

- **v2.0** - Added dual theme support with Facebook-like light mode
- **Enhanced UX** - Larger user message bubbles and improved readability
- **New Chat Feature** - Easy session management with header button
- **Better Styling** - Clean input fields and modern button designs
- **Improved Architecture** - Better TypeScript types and error handling

## Acknowledgments 🙏

- **Design Inspiration**: Facebook Messenger (light mode) + Cyberpunk aesthetics (dark mode)
- **Built with Modern Stack**: Next.js 14, TypeScript, Tailwind CSS, Framer Motion
- **Optimized for**: Performance, accessibility, and user experience
- **AI Integration Ready**: Seamless Python backend connection with fallback

---

**Experience the best of both worlds!** 🚀

🌅 **Light Mode**: Clean, familiar Facebook-like interface  
🌃 **Dark Mode**: Futuristic cyberpunk experience

Start the development server and explore both themes!
