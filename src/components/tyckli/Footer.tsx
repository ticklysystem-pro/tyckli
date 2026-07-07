import React from 'react';
import { motion } from 'framer-motion';
import { QRGrid } from './QRGrid';
export function Footer() {
  return (
    <footer className="relative w-full py-24 border-t border-white/10 overflow-hidden bg-tyckli-black flex flex-col items-center justify-center mt-24">
      <QRGrid density={50} fucsiaChance={0.1} className="opacity-20" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.img
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          src="/Tyckli_logo_White-Photoroom.png"
          alt="Tyckli Logo"
          className="w-32 mb-8 opacity-50 hover:opacity-100 transition-opacity duration-500" />
        

        <p className="text-tyckli-fucsia font-inter tracking-[0.3em] text-xs font-medium mb-4">
          ACCESS · CONTROL · EXPERIENCE
        </p>

        <p className="text-white/40 font-inter text-xs">
          Tyckli © {new Date().getFullYear()}. Brand Manual.
        </p>
      </div>
    </footer>);

}