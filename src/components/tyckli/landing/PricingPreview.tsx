import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
export function PricingPreview() {
  const [isAnnual, setIsAnnual] = useState(true);
  return (
    <section
      id="pricing"
      className="py-32 bg-platform-bg relative overflow-hidden">
      
      {/* Particle background for Pro card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-platform-violet/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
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
              once: true
            }}
            className="text-4xl md:text-6xl font-satoshi font-bold text-white mb-8 tracking-tight">
            
            Planes simples, sin sorpresas.
          </motion.h2>

          {/* Spring Toggle */}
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
            className="flex items-center justify-center gap-6">
            
            <span
              className={`font-inter text-sm font-medium transition-colors ${!isAnnual ? 'text-white' : 'text-platform-text-secondary'}`}>
              
              Mensual
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="w-16 h-8 rounded-full bg-white/10 border border-white/20 p-1 relative flex items-center cursor-pointer">
              
              <motion.div
                layout
                transition={{
                  type: 'spring',
                  stiffness: 500,
                  damping: 30
                }}
                className="w-6 h-6 rounded-full bg-platform-violet shadow-[0_0_10px_rgba(255,45,141,0.8)]"
                style={{
                  marginLeft: isAnnual ? '32px' : '0px'
                }} />
              
            </button>
            <div className="flex items-center gap-3">
              <span
                className={`font-inter text-sm font-medium transition-colors ${isAnnual ? 'text-white' : 'text-platform-text-secondary'}`}>
                
                Anual
              </span>
              <motion.span
                initial={{
                  scale: 0.9
                }}
                animate={{
                  scale: [0.9, 1.1, 1]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  repeatDelay: 3
                }}
                className="bg-platform-violet/20 border border-platform-violet/30 text-platform-violet text-xs font-bold px-3 py-1 rounded-full">
                
                -20%
              </motion.span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {/* Starter */}
          <motion.div
            initial={{
              opacity: 0,
              x: -30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            className="bg-white/[0.02] backdrop-blur-md border border-white/10 rounded-3xl p-8 flex flex-col h-[500px]">
            
            <h3 className="text-2xl font-satoshi font-bold text-white mb-2">
              Starter
            </h3>
            <div className="mb-6 h-16 flex items-end gap-1">
              <span className="text-5xl font-satoshi font-bold text-white">
                ${isAnnual ? '29' : '39'}
              </span>
              <span className="text-platform-text-secondary font-inter mb-1">
                /mes
              </span>
            </div>
            <p className="text-platform-text-secondary font-inter text-sm mb-8 pb-8 border-b border-white/10">
              + $0.30 por ticket vendido
            </p>
            <ul className="space-y-5 mb-8 flex-1">
              <li className="text-white/80 font-inter text-sm flex items-center gap-3">
                <span className="text-platform-violet">✓</span> 3 eventos
                activos
              </li>
              <li className="text-white/80 font-inter text-sm flex items-center gap-3">
                <span className="text-platform-violet">✓</span> 500 tickets por
                evento
              </li>
              <li className="text-white/80 font-inter text-sm flex items-center gap-3">
                <span className="text-platform-violet">✓</span> Validación QR
              </li>
              <li className="text-white/80 font-inter text-sm flex items-center gap-3">
                <span className="text-platform-violet">✓</span> Staff App básica
              </li>
            </ul>
            <button className="w-full py-4 rounded-btn border border-white/20 text-white font-inter font-medium hover:bg-white/5 transition-colors">
              Empieza gratis
            </button>
          </motion.div>

          {/* Pro (Highlighted with Animated Gradient Border) */}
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
              once: true
            }}
            className="gradient-border-animated rounded-3xl p-1 shadow-[0_0_50px_rgba(255,45,141,0.2)] md:-translate-y-4 z-10">
            
            <div className="bg-platform-card rounded-[23px] p-8 flex flex-col h-[540px] relative overflow-hidden">
              {/* Inner glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-platform-violet/20 blur-[50px] pointer-events-none"></div>

              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-platform-violet text-white text-xs font-bold px-4 py-1.5 rounded-b-lg uppercase tracking-wider shadow-[0_0_15px_rgba(255,45,141,0.5)]">
                Más popular
              </div>

              <h3 className="text-2xl font-satoshi font-bold text-white mb-2 mt-4">
                Pro
              </h3>
              <div className="mb-6 h-16 flex items-end gap-1">
                <span className="text-6xl font-satoshi font-bold text-transparent bg-clip-text bg-platform-gradient drop-shadow-[0_0_10px_rgba(255,45,141,0.5)]">
                  ${isAnnual ? '99' : '129'}
                </span>
                <span className="text-platform-text-secondary font-inter mb-2">
                  /mes
                </span>
              </div>
              <p className="text-white/90 font-inter text-sm mb-8 pb-8 border-b border-white/10">
                + $0.20 por ticket vendido
              </p>
              <ul className="space-y-5 mb-8 flex-1">
                <li className="text-white font-inter text-sm flex items-center gap-3">
                  <span className="text-platform-success font-bold">✓</span>{' '}
                  Eventos ilimitados
                </li>
                <li className="text-white font-inter text-sm flex items-center gap-3">
                  <span className="text-platform-success font-bold">✓</span>{' '}
                  Upsell en tiempo real
                </li>
                <li className="text-white font-inter text-sm flex items-center gap-3">
                  <span className="text-platform-success font-bold">✓</span>{' '}
                  White label completo
                </li>
                <li className="text-white font-inter text-sm flex items-center gap-3">
                  <span className="text-platform-success font-bold">✓</span>{' '}
                  Modo offline
                </li>
              </ul>
              <button className="w-full py-4 rounded-btn bg-platform-violet text-white font-inter font-bold hover:bg-platform-violet-soft transition-colors shadow-[0_0_20px_rgba(255,45,141,0.4)]">
                Empieza gratis
              </button>
            </div>
          </motion.div>

          {/* Enterprise */}
          <motion.div
            initial={{
              opacity: 0,
              x: 30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            className="bg-white/[0.02] backdrop-blur-md border border-white/10 rounded-3xl p-8 flex flex-col h-[500px]">
            
            <h3 className="text-2xl font-satoshi font-bold text-white mb-2">
              Enterprise
            </h3>
            <div className="mb-6 h-16 flex items-end">
              <span className="text-4xl font-satoshi font-bold text-white">
                A medida
              </span>
            </div>
            <p className="text-platform-text-secondary font-inter text-sm mb-8 pb-8 border-b border-white/10">
              Volumen personalizado
            </p>
            <ul className="space-y-5 mb-8 flex-1">
              <li className="text-white/80 font-inter text-sm flex items-center gap-3">
                <span className="text-platform-violet">✓</span> Todo en Pro
              </li>
              <li className="text-white/80 font-inter text-sm flex items-center gap-3">
                <span className="text-platform-violet">✓</span> Integración CRM
              </li>
              <li className="text-white/80 font-inter text-sm flex items-center gap-3">
                <span className="text-platform-violet">✓</span> Automatizaciones
              </li>
              <li className="text-white/80 font-inter text-sm flex items-center gap-3">
                <span className="text-platform-violet">✓</span> SLA garantizado
              </li>
            </ul>
            <button className="w-full py-4 rounded-btn border border-white/20 text-white font-inter font-medium hover:bg-white/5 transition-colors">
              Hablar con ventas
            </button>
          </motion.div>
        </div>
      </div>
    </section>);

}