'use client';

import React from 'react';
import { Bot, Zap, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle';
import { useChat } from '@/hooks/useChat';

export function Header() {
  const { createNewSession, currentSession } = useChat();

  const handleNewChat = () => {
    createNewSession();
  };

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-white/80 dark:bg-white/5 backdrop-blur-md border-b border-gray-200 dark:border-neon-cyan-400/20 px-6 py-4"
    >
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        {/* Logo and Title */}
        <div className="flex items-center space-x-3">
          <motion.div
            className="relative p-2 rounded-xl bg-gradient-to-br from-neon-purple-500 to-neon-cyan-500"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <Bot className="w-6 h-6 text-white" />
            <motion.div
              className="absolute inset-0 rounded-xl bg-neon-cyan-400/30"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
          
          <div>
            <motion.h1
              className="text-xl font-bold bg-gradient-to-r from-neon-cyan-400 to-neon-purple-400 bg-clip-text text-transparent"
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Cyber Chat
            </motion.h1>
            <div className="flex items-center space-x-1 text-xs text-cyber-light-400">
              <Zap className="w-3 h-3" />
              <span>AI-Powered Assistant</span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-3">
          {/* New Chat Button */}
          <motion.button
            onClick={handleNewChat}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 dark:bg-gradient-to-br dark:from-neon-cyan-500 dark:to-neon-purple-500 dark:hover:from-neon-cyan-400 dark:hover:to-neon-purple-400 text-white text-sm font-medium transition-all duration-300 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Start a new chat"
          >
            <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
            <span className="hidden sm:inline">New Chat</span>
          </motion.button>
          
          {/* Theme Toggle */}
          <ThemeToggle />
        </div>
      </div>
    </motion.header>
  );
}