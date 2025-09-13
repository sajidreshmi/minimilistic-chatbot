'use client';

import React from 'react';
import { Bot, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 glass-effect border-b border-neon-cyan-400/20 px-6 py-4"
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

        {/* Theme Toggle */}
        <ThemeToggle />
      </div>
    </motion.header>
  );
}