'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { ChatSession, Message, ChatContextType } from '@/types';
import { generateId, simulateBotResponse } from '@/utils/chatUtils';

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Load sessions from localStorage on mount
  useEffect(() => {
    setMounted(true);
    const savedSessions = localStorage.getItem('chatSessions');
    const savedCurrentSessionId = localStorage.getItem('currentSessionId');
    
    if (savedSessions) {
      try {
        const parsedSessions = JSON.parse(savedSessions).map((session: any) => ({
          ...session,
          createdAt: new Date(session.createdAt),
          updatedAt: new Date(session.updatedAt),
          messages: session.messages.map((message: any) => ({
            ...message,
            timestamp: new Date(message.timestamp),
          })),
        }));
        
        setSessions(parsedSessions);
        
        // Load the current session if it exists
        if (savedCurrentSessionId) {
          const currentSession = parsedSessions.find((s: ChatSession) => s.id === savedCurrentSessionId);
          if (currentSession) {
            setCurrentSession(currentSession);
          }
        }
      } catch (error) {
        console.error('Error loading sessions from localStorage:', error);
      }
    }
  }, []);

  // Save sessions to localStorage whenever sessions change
  useEffect(() => {
    if (mounted && sessions.length > 0) {
      localStorage.setItem('chatSessions', JSON.stringify(sessions));
    }
  }, [sessions, mounted]);

  // Save current session ID to localStorage
  useEffect(() => {
    if (mounted) {
      if (currentSession) {
        localStorage.setItem('currentSessionId', currentSession.id);
      } else {
        localStorage.removeItem('currentSessionId');
      }
    }
  }, [currentSession, mounted]);

  const createNewSession = useCallback(() => {
    const newSession: ChatSession = {
      id: generateId(),
      name: `Chat ${sessions.length + 1}`,
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setSessions(prev => [newSession, ...prev]);
    setCurrentSession(newSession);
  }, [sessions.length]);

  const loadSession = useCallback((sessionId: string) => {
    const session = sessions.find(s => s.id === sessionId);
    if (session) {
      setCurrentSession(session);
    }
  }, [sessions]);

  const updateCurrentSession = useCallback((updatedSession: ChatSession) => {
    setCurrentSession(updatedSession);
    setSessions(prev => 
      prev.map(session => 
        session.id === updatedSession.id ? updatedSession : session
      )
    );
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    if (!currentSession) {
      createNewSession();
      return;
    }

    const userMessage: Message = {
      id: generateId(),
      content,
      sender: 'user',
      timestamp: new Date(),
    };

    // Add user message immediately
    const sessionWithUserMessage = {
      ...currentSession,
      messages: [...currentSession.messages, userMessage],
      updatedAt: new Date(),
    };

    updateCurrentSession(sessionWithUserMessage);
    setIsLoading(true);

    try {
      // Simulate bot response (replace with actual API call to your Python backend)
      const botResponse = await simulateBotResponse(content);
      
      const botMessage: Message = {
        id: generateId(),
        content: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };

      const sessionWithBotMessage = {
        ...sessionWithUserMessage,
        messages: [...sessionWithUserMessage.messages, botMessage],
        updatedAt: new Date(),
      };

      updateCurrentSession(sessionWithBotMessage);
    } catch (error) {
      console.error('Error getting bot response:', error);
      
      const errorMessage: Message = {
        id: generateId(),
        content: 'Sorry, I encountered an error while processing your message. Please try again.',
        sender: 'bot',
        timestamp: new Date(),
      };

      const sessionWithErrorMessage = {
        ...sessionWithUserMessage,
        messages: [...sessionWithUserMessage.messages, errorMessage],
        updatedAt: new Date(),
      };

      updateCurrentSession(sessionWithErrorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [currentSession, createNewSession, updateCurrentSession]);

  // Create initial session if none exists
  useEffect(() => {
    if (mounted && sessions.length === 0 && !currentSession) {
      createNewSession();
    }
  }, [mounted, sessions.length, currentSession, createNewSession]);

  const value: ChatContextType = {
    currentSession,
    sessions,
    createNewSession,
    loadSession,
    sendMessage,
    isLoading,
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat(): ChatContextType {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}