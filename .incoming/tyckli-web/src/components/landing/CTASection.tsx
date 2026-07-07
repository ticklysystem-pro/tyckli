import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
export function CTASection() {
  return (
    <section className="relative py-40 overflow-hidden">
      {/* Animated Aurora Background */}
      <div className="absolute inset-0 bg-platform-bg z-0"></div>
      <div
        className="absolute inset-0 z-0 opacity-40 animate-aurora"
        style={{
          backgroundImage:
          'radial-gradient(circle at 50% 50%, rgba(255, 45, 141, 0.4) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 77, 166, 0.3) 0%, transparent 40%), radial-gradient(circle at 20% 80%, rgba(91, 46, 255, 0.2) 0%, transparent 50%)',
          filter: 'blur(60px)'
        }}>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.h2
          initial={{
            opacity: 0,
            y: 30
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            type: 'spring',
            stiffness: 100
          }}
          className="text-5xl md:text-7xl font-satoshi font-bold text-white mb-8 tracking-tight drop-shadow-[0_0_30px_rgba(255,45,141,0.3)]">
          
          Tu próximo evento merece mejor tecnología.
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
            once: true
          }}
          transition={{
            delay: 0.1
          }}
          className="text-xl text-white/80 font-inter mb-12 max-w-2xl mx-auto font-medium">
          
          Únete a los organizadores que ya operan con el sistema más completo
          del mercado.
        </motion.p>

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
            once: true
          }}
          transition={{
            delay: 0.2
          }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
          
          <motion.button
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}
            className="w-full sm:w-auto bg-white text-platform-bg font-inter font-bold px-10 py-5 rounded-btn transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.5)]">
            
            Empieza gratis hoy
          </motion.button>
          <motion.button
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md border border-white/30 text-white font-inter font-medium px-10 py-5 rounded-btn transition-all duration-300 hover:bg-white/20">
            
            Ver demo en vivo <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true
          }}
          variants={{
            hidden: {
              opacity: 0
            },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.4
              }
            }
          }}
          className="flex flex-wrap justify-center gap-8 md:gap-12">
          
          {[
          'Sin tarjeta de crédito',
          'Setup en 30 minutos',
          'Soporte en español',
          'Cancela cuando quieras'].
          map((text, i) =>
          <motion.span
            key={i}
            variants={{
              hidden: {
                opacity: 0,
                y: 10
              },
              show: {
                opacity: 1,
                y: 0
              }
            }}
            className="text-white/90 font-inter text-sm font-medium flex items-center gap-2">
            
              <div className="w-4 h-4 rounded-full bg-platform-success/20 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-platform-success shadow-[0_0_5px_#00E57A]"></div>
              </div>
              {text}
            </motion.span>
          )}
        </motion.div>
      </div>
    </section>);

}