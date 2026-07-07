import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { QRGrid } from './QRGrid';
export function HeroSection() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-tyckli-black">
      <QRGrid density={150} fucsiaChance={0.08} className="opacity-30" />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="mb-8">
          
          <img
            src="/Tyckli_logo_White-Photoroom.png"
            alt="Tyckli Logo"
            className="w-64 md:w-96 h-auto drop-shadow-2xl" />
          
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.8,
            delay: 0.4,
            ease: 'easeOut'
          }}
          className="space-y-4">
          
          <p className="text-tyckli-fucsia font-inter tracking-[0.3em] text-sm md:text-base font-medium">
            ACCESS · CONTROL · EXPERIENCE
          </p>
          <h1 className="text-white/60 font-satoshi text-lg md:text-xl font-medium">
            Brand Manual — Versión Base
          </h1>
        </motion.div>
      </div>

      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 1.2,
          duration: 1
        }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        
        <span className="text-white/40 text-xs font-inter uppercase tracking-widest">
          Scroll
        </span>
        <motion.div
          animate={{
            y: [0, 8, 0]
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: 'easeInOut'
          }}>
          
          <ChevronDown className="w-5 h-5 text-tyckli-fucsia" />
        </motion.div>
      </motion.div>
    </section>);

}