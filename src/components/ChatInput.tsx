'use client';

import React, { useState, KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2 } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading?: boolean;
  disabled?: boolean;
}

export function ChatInput({ onSendMessage, isLoading = false, disabled = false }: ChatInputProps) {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim() && !isLoading && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="sticky bottom-0 p-6 glass-effect border-t border-neon-cyan-400/20"
    >
      <div className="max-w-4xl mx-auto">
        <div className="relative flex items-end space-x-3">
          {/* Message Input */}
          <div className="flex-1 relative">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message... (Enter to send, Shift+Enter for new line)"
              disabled={disabled || isLoading}
              className="w-full min-h-[52px] max-h-32 px-4 py-3 pr-12 text-sm bg-cyber-dark-700/30 dark:bg-cyber-dark-800/50 border border-neon-cyan-400/30 rounded-2xl focus:border-neon-cyan-400 focus:ring-2 focus:ring-neon-cyan-400/20 focus:outline-none transition-all duration-300 resize-none placeholder-cyber-light-400 disabled:opacity-50 disabled:cursor-not-allowed"
              rows={1}
              style={{
                height: 'auto',
                minHeight: '52px',
                scrollbarWidth: 'thin',
              }}
            />
            
            {/* Character count indicator */}
            {message.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute bottom-2 right-14 text-xs text-cyber-light-400"
              >
                {message.length}
              </motion.div>
            )}
          </div>

          {/* Send Button */}
          <motion.button
            onClick={handleSend}
            disabled={!message.trim() || isLoading || disabled}
            className="flex-shrink-0 p-3 rounded-full bg-gradient-to-br from-neon-cyan-500 to-neon-purple-500 hover:from-neon-cyan-400 hover:to-neon-purple-400 disabled:from-gray-400 disabled:to-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Send message"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 text-white animate-spin" />
            ) : (
              <Send className="w-5 h-5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            )}
          </motion.button>
        </div>
        
        {/* Tips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-3 text-xs text-cyber-light-400 text-center"
        >
          <span className="inline-flex items-center space-x-2">
            <span>💡 Tip: Use</span>
            <kbd className="px-2 py-1 bg-cyber-dark-700/50 rounded border border-cyber-dark-600/50 text-xs">Shift + Enter</kbd>
            <span>for line breaks</span>
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}