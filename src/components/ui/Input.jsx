import React from 'react';
import { motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';

const Input = ({ label, error, className, ...props }) => {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label className="text-sm font-medium text-white/70 ml-1">
          {label}
        </label>
      )}
      <motion.div
        whileFocus={{ boxShadow: '0 0 0 2px rgba(139, 92, 246, 0.3)' }}
        className="relative group"
      >
        <input
          className={twMerge(
            'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30',
            'focus:outline-none focus:border-accent-purple/50 transition-all duration-300',
            'backdrop-blur-xl',
            error && 'border-red-500/50 focus:border-red-500',
            className
          )}
          {...props}
        />
      </motion.div>
      {error && (
        <p className="text-xs text-red-500 ml-1 mt-1">{error}</p>
      )}
    </div>
  );
};

export default Input;
