import { ChatInterface } from '@/components/ChatInterface';
import { useChat } from '@/hooks/useChat';

export default function Home() {
  const { currentSession, sendMessage, isLoading } = useChat();

  return (
    <ChatInterface
      messages={currentSession?.messages || []}
      onSendMessage={sendMessage}
      isLoading={isLoading}
    />
  );
}