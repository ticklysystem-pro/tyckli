import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
interface QRGridProps {
  className?: string;
  density?: number;
  fucsiaChance?: number;
}
export function QRGrid({
  className = '',
  density = 50,
  fucsiaChance = 0.05
}: QRGridProps) {
  const blocks = useMemo(() => {
    return Array.from({
      length: density
    }).map((_, i) => {
      const isFucsia = Math.random() < fucsiaChance;
      const opacity = Math.random() * 0.5 + 0.1;
      const size = Math.random() > 0.8 ? 'w-4 h-4' : 'w-2 h-2';
      return {
        id: i,
        isFucsia,
        opacity,
        size
      };
    });
  }, [density, fucsiaChance]);
  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none flex flex-wrap gap-2 opacity-20 ${className}`}>
      
      {blocks.map((block) =>
      <motion.div
        key={block.id}
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: block.opacity
        }}
        transition={{
          duration: Math.random() * 2 + 1,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut'
        }}
        className={`${block.size} ${block.isFucsia ? 'bg-tyckli-fucsia shadow-[0_0_8px_rgba(255,45,141,0.8)]' : 'bg-white/30'} rounded-sm`} />

      )}
    </div>);

}