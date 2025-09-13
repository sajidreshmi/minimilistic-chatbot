import type { AppProps } from 'next/app';
import { ThemeProvider } from '@/hooks/useTheme';
import { ChatProvider } from '@/hooks/useChat';
import '@/styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider>
      <ChatProvider>
        <Component {...pageProps} />
      </ChatProvider>
    </ThemeProvider>
  );
}