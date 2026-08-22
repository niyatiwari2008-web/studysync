import React from 'react';
import { motion } from 'framer-motion';
import { useStudySync } from '../../context/StudySyncContext';

export const BackgroundMesh: React.FC = () => {
  const { musicMood } = useStudySync();

  const getMoodGradients = () => {
    switch (musicMood) {
      case 'energize':
        return {
          orb1: 'from-amber-600/20 via-orange-600/15 to-transparent',
          orb2: 'from-rose-600/20 via-purple-600/10 to-transparent',
          orb3: 'from-yellow-500/15 via-red-500/10 to-transparent',
        };
      case 'light_background':
        return {
          orb1: 'from-emerald-600/20 via-teal-600/15 to-transparent',
          orb2: 'from-teal-600/15 via-cyan-600/10 to-transparent',
          orb3: 'from-green-500/15 via-emerald-500/10 to-transparent',
        };
      case 'deep_focus':
      default:
        return {
          orb1: 'from-cyan-600/15 via-indigo-600/10 to-transparent',
          orb2: 'from-purple-600/15 via-rose-600/10 to-transparent',
          orb3: 'from-teal-500/10 via-emerald-500/10 to-transparent',
        };
    }
  };

  const gradients = getMoodGradients();

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-surface-950 transition-colors duration-1000">
      {/* Subtle animated gradient orbs */}
      <motion.div
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -50, 30, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className={`absolute -top-[15%] -left-[10%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-tr ${gradients.orb1} blur-[120px] transition-all duration-1000`}
      />

      <motion.div
        animate={{
          x: [0, -40, 30, 0],
          y: [0, 40, -30, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        className={`absolute top-[35%] -right-[15%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-bl ${gradients.orb2} blur-[130px] transition-all duration-1000`}
      />

      <motion.div
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -30, 40, 0],
          scale: [1, 1.2, 0.95, 1],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 4,
        }}
        className={`absolute -bottom-[10%] left-[25%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-t ${gradients.orb3} blur-[110px] transition-all duration-1000`}
      />

      {/* Grid overlay for texture */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 mix-blend-overlay" />
    </div>
  );
};
