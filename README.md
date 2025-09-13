# Futuristic Chatbot 🤖

A modern, futuristic AI chatbot interface built with Next.js, TypeScript, and Tailwind CSS. Features conversation history, dark mode toggle, and a stunning cyber-punk inspired design.

## Features ✨

- 🎨 **Futuristic UI Design** - Cyberpunk-inspired interface with neon colors and glass morphism effects
- 🌙 **Dark Mode Toggle** - Seamless theme switching with system preference detection
- 💾 **Conversation History** - Persistent chat sessions stored in localStorage
- 🚀 **Smooth Animations** - Powered by Framer Motion for delightful user interactions
- 📱 **Responsive Design** - Works perfectly on desktop and mobile devices
- 🔌 **Backend Ready** - Built-in API integration ready for your Python backend
- ⚡ **TypeScript** - Fully typed for better development experience
- 🎯 **Accessibility** - ARIA labels and keyboard navigation support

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
│   ├── ChatInterface.tsx    # Main chat interface
│   ├── ChatInput.tsx        # Message input component
│   ├── Header.tsx           # App header with branding
│   ├── MessageBubble.tsx    # Individual message component
│   └── ThemeToggle.tsx      # Dark/light mode toggle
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

### Theme System
- Automatic system preference detection
- Persistent theme selection
- Smooth transitions between light/dark modes
- Custom color scheme with neon accents

### Chat System
- Real-time message exchange
- Session-based conversation history
- Message timestamps and avatars
- Loading states and error handling
- Auto-scroll to latest messages

### Animations
- Entrance animations for messages
- Hover effects on interactive elements
- Loading spinners and pulse effects
- Smooth page transitions

## Customization 🎨

### Colors
Edit the color scheme in `tailwind.config.js`:
```javascript
colors: {
  'cyber-dark': { /* dark theme colors */ },
  'neon-cyan': { /* accent colors */ },
  // Add your custom colors
}
```

### Animations
Modify animations in the Tailwind config or component files using Framer Motion.

## Development Commands 💻

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks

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

## Acknowledgments 🙏

- Design inspired by cyberpunk and futuristic aesthetics
- Built with modern React patterns and best practices
- Optimized for performance and accessibility

---

**Ready to chat with the future?** 🚀 Start the development server and explore the interface!