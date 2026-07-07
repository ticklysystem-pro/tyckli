import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';
interface SectionWrapperProps {
  number: string;
  title: string;
  children: ReactNode;
  id?: string;
}
export function SectionWrapper({
  number,
  title,
  children,
  id
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className="w-full min-h-screen py-24 relative flex flex-col justify-center border-t border-white/5">
      
      <div className="max-w-6xl mx-auto w-full px-6 md:px-12 relative z-10">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true,
            margin: '-100px'
          }}
          transition={{
            duration: 0.6,
            ease: 'easeOut'
          }}
          className="mb-16">
          
          <div className="flex items-center gap-4 mb-4">
            <span className="text-tyckli-fucsia font-satoshi font-bold text-xl tracking-wider">
              {number}
            </span>
            <div className="h-px bg-white/10 flex-grow max-w-[100px]"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-satoshi font-bold text-white tracking-tight">
            {title}
          </h2>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 30
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true,
            margin: '-100px'
          }}
          transition={{
            duration: 0.8,
            delay: 0.2,
            ease: 'easeOut'
          }}>
          
          {children}
        </motion.div>
      </div>
    </section>);

}