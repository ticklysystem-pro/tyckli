import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { Unlink, Clock, Lock, DollarSign } from 'lucide-react';
const problems = [
{
  icon: Unlink,
  title: 'Herramientas desconectadas',
  desc: 'Ticketing aquí, accesos allá, staff en otra app.'
},
{
  icon: Clock,
  title: 'Validación lenta',
  desc: 'Filas interminables por procesos manuales.'
},
{
  icon: Lock,
  title: 'Sin control de accesos',
  desc: 'No sabes quién entró ni a qué zona.'
},
{
  icon: DollarSign,
  title: 'Cero monetización en sitio',
  desc: 'Cada entrada sin acceso es una venta perdida.'
}];

const containerVariants = {
  hidden: {
    opacity: 0
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.95
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 100
    }
  }
};
export function ProblemSection() {
  return (
    <section className="py-32 bg-platform-card border-y border-white/5 relative overflow-hidden">
      {/* Subtle noise texture */}
      <div className="absolute inset-0 bg-noise z-0"></div>

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-platform-error/5 blur-[120px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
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
            className="text-4xl md:text-5xl font-satoshi font-bold text-white mb-6">
            
            La industria de eventos está fragmentada.
          </motion.h2>
          <motion.p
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
              delay: 0.1
            }}
            className="text-lg text-platform-text-secondary font-inter max-w-2xl mx-auto">
            
            La mayoría de organizadores usan entre 3 y 5 herramientas diferentes
            para operar un solo evento.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
            margin: '-100px'
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
          
          {/* Animated connecting lines (desktop only) */}
          <svg
            className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-0"
            style={{
              strokeDasharray: '4 4'
            }}>
            
            <motion.path
              d="M 250 100 L 750 100 M 250 300 L 750 300 M 500 100 L 500 300"
              stroke="rgba(255,59,92,0.2)"
              strokeWidth="2"
              fill="none"
              initial={{
                pathLength: 0
              }}
              whileInView={{
                pathLength: 1
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 1.5,
                ease: 'easeInOut'
              }} />
            
          </svg>

          {problems.map((problem, idx) =>
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{
              y: -5,
              scale: 1.02
            }}
            className="bg-platform-bg/80 backdrop-blur-md border border-white/5 rounded-card p-8 flex flex-col items-start group transition-all duration-300 hover:border-platform-error/30 hover:shadow-[0_10px_40px_rgba(255,59,92,0.1)] relative z-10">
            
              <div className="absolute inset-0 bg-gradient-to-br from-platform-error/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-card"></div>

              <div className="w-14 h-14 rounded-xl bg-platform-error/10 border border-platform-error/20 flex items-center justify-center mb-6 relative overflow-hidden group-hover:bg-platform-error/20 transition-colors">
                <motion.div
                className="absolute inset-0 bg-platform-error/20"
                initial={{
                  scale: 0
                }}
                whileHover={{
                  scale: 2
                }}
                transition={{
                  duration: 0.5
                }} />
              
                <problem.icon className="w-7 h-7 text-platform-error relative z-10 group-hover:animate-[pulse-glow_1s_ease-in-out_infinite]" />
              </div>

              <h3 className="text-xl font-satoshi font-bold text-white mb-3 relative z-10">
                {problem.title}
              </h3>
              <p className="text-platform-text-secondary font-inter relative z-10">
                {problem.desc}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>);

}