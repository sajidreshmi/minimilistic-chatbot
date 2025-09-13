'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MessageBubble } from './MessageBubble';
import { ChatInput } from './ChatInput';
import { Header } from './Header';
import { Message } from '@/types';

interface ChatInterfaceProps {
  messages: Message[];
  onSendMessage: (message: string) => void;
  isLoading?: boolean;
}

export function ChatInterface({ messages, onSendMessage, isLoading = false }: ChatInterfaceProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-cyber-light-100 via-cyber-light-50 to-cyber-light-100 dark:from-cyber-dark-900 dark:via-cyber-dark-800 dark:to-cyber-dark-900">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-neon-cyan-400/10 rounded-full blur-xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute top-40 right-20 w-24 h-24 bg-neon-purple-400/10 rounded-full blur-xl"
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 5,
          }}
        />
        <motion.div
          className="absolute bottom-40 left-1/3 w-20 h-20 bg-neon-green-400/10 rounded-full blur-xl"
          animate={{
            x: [0, 60, 0],
            y: [0, -40, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 10,
          }}
        />
      </div>

      {/* Header */}
      <Header />

      {/* Chat Messages */}
      <main className="flex-1 overflow-hidden flex flex-col">
        <div
          ref={messagesContainerRef}
          className="flex-1 overflow-y-auto px-6 py-6"
          style={{ scrollbarWidth: 'thin' }}
        >
          <div className="max-w-4xl mx-auto">
            {messages.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6"
              >
                <motion.div
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-neon-cyan-400/20 to-neon-purple-400/20 flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <motion.div
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-neon-cyan-500 to-neon-purple-500 flex items-center justify-center"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <motion.span
                      className="text-2xl"
                      animate={{ rotate: -360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    >
                      🤖
                    </motion.span>
                  </motion.div>
                </motion.div>
                
                <div className="space-y-3">
                  <motion.h2
                    className="text-2xl font-bold bg-gradient-to-r from-neon-cyan-400 to-neon-purple-400 bg-clip-text text-transparent"
                    animate={{ opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    Welcome to Cyber Chat
                  </motion.h2>
                  <motion.p
                    className="text-cyber-light-400 max-w-md mx-auto leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    Your futuristic AI companion is ready to assist you. 
                    Start a conversation by typing a message below.
                  </motion.p>
                </div>

                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-md mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  {[
                    "👋 Say hello",
                    "❓ Ask me anything",
                    "💡 Get creative ideas",
                    "🚀 Explore possibilities"
                  ].map((suggestion, index) => (
                    <motion.button
                      key={suggestion}
                      onClick={() => onSendMessage(suggestion.split(' ').slice(1).join(' '))}
                      className="p-3 text-sm text-left glass-effect neon-border hover:bg-neon-cyan-400/10 transition-all duration-300 rounded-xl"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                    >
                      {suggestion}
                    </motion.button>
                  ))}
                </motion.div>
              </motion.div>
            ) : (
              <div className="space-y-1">
                {messages.map((message, index) => (
                  <MessageBubble
                    key={message.id}
                    message={message}
                    index={index}
                  />
                ))}
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-3 mb-6"
                  >
                    <div className="w-8 h-8 rounded-full bg-neon-purple-500/20 border border-neon-purple-400/30 flex items-center justify-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-4 h-4 border-2 border-neon-purple-400 border-t-transparent rounded-full"
                      />
                    </div>
                    <div className="message-bubble bot-message">
                      <div className="flex items-center space-x-2">
                        <motion.div
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <span className="text-sm text-cyber-light-300">Thinking...</span>
                        </motion.div>
                        <div className="flex space-x-1">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              className="w-1 h-1 bg-neon-purple-400 rounded-full"
                              animate={{ scale: [1, 1.5, 1] }}
                              transition={{
                                duration: 0.8,
                                repeat: Infinity,
                                delay: i * 0.2,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </div>

        {/* Chat Input */}
        <ChatInput onSendMessage={onSendMessage} isLoading={isLoading} />
      </main>
    </div>
  );
}