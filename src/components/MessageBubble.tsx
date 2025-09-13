'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Bot, User, Clock } from 'lucide-react';
import { Message } from '@/types';

interface MessageBubbleProps {
  message: Message;
  index: number;
}

export function MessageBubble({ message, index }: MessageBubbleProps) {
  const isUser = message.sender === 'user';
  
  const formatTime = (timestamp: Date) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className={`flex items-end space-x-3 mb-6 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
    >
      {/* Avatar */}
      <motion.div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser 
            ? 'bg-blue-500 dark:bg-neon-cyan-500/20 border-0 dark:border dark:border-neon-cyan-400/30' 
            : 'bg-gray-200 dark:bg-neon-purple-500/20 border-0 dark:border dark:border-neon-purple-400/30'
        }`}
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.2 }}
      >
        {isUser ? (
          <User className="w-4 h-4 text-white dark:text-neon-cyan-400" />
        ) : (
          <Bot className="w-4 h-4 text-gray-600 dark:text-neon-purple-400" />
        )}
      </motion.div>

      {/* Message Content */}
      <div className={`flex flex-col ${isUser ? 'max-w-[90%]' : 'max-w-[80%]'}`}>
        <motion.div
          className={`message-bubble ${isUser ? 'user-message' : 'bot-message'}`}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.content}
          </p>
        </motion.div>
        
        {/* Timestamp */}
        <div className={`flex items-center space-x-1 mt-1 text-xs text-gray-500 dark:text-cyber-light-400 ${isUser ? 'justify-end' : ''}`}>
          <Clock className="w-3 h-3" />
          <span>{formatTime(message.timestamp)}</span>
        </div>
      </div>
    </motion.div>
  );
}