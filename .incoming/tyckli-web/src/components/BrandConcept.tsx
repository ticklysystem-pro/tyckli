import React from 'react';
import { motion } from 'framer-motion';
import {
  LogIn,
  CheckCircle2,
  SlidersHorizontal,
  ArrowRightLeft } from
'lucide-react';
import { SectionWrapper } from './SectionWrapper';
const concepts = [
{
  icon: LogIn,
  title: 'Entrada',
  desc: 'El primer punto de contacto. Rápido, seguro y sin fricción.'
},
{
  icon: CheckCircle2,
  title: 'Validación',
  desc: 'Tecnología QR en tiempo real para garantizar autenticidad.'
},
{
  icon: SlidersHorizontal,
  title: 'Control',
  desc: 'Gestión absoluta de aforos, accesos y permisos.'
},
{
  icon: ArrowRightLeft,
  title: 'Flujo',
  desc: 'Movimiento constante y optimizado de los asistentes.'
}];

export function BrandConcept() {
  return (
    <SectionWrapper number="01" title="Concepto de Marca">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {concepts.map((concept, idx) =>
        <motion.div
          key={idx}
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
            delay: idx * 0.1,
            duration: 0.5
          }}
          className="group bg-tyckli-dark p-8 rounded-2xl border border-white/5 hover:border-tyckli-fucsia/50 transition-colors duration-300">
          
            <div className="w-12 h-12 rounded-xl bg-tyckli-black flex items-center justify-center mb-6 group-hover:shadow-[0_0_15px_rgba(255,45,141,0.3)] transition-shadow duration-300">
              <concept.icon className="w-6 h-6 text-tyckli-fucsia" />
            </div>
            <h3 className="text-xl font-satoshi font-bold text-white mb-3">
              {concept.title}
            </h3>
            <p className="text-white/60 font-inter text-sm leading-relaxed">
              {concept.desc}
            </p>
          </motion.div>
        )}
      </div>

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95
        }}
        whileInView={{
          opacity: 1,
          scale: 1
        }}
        viewport={{
          once: true
        }}
        className="bg-gradient-to-r from-tyckli-dark to-tyckli-black p-10 rounded-2xl border-l-4 border-tyckli-fucsia relative overflow-hidden">
        
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-tyckli-fucsia/10 blur-3xl rounded-full"></div>
        <p className="text-2xl md:text-3xl font-satoshi font-medium text-white leading-tight relative z-10">
          "Todo gira alrededor de:{' '}
          <span className="text-tyckli-fucsia">
            quién entra, a qué entra y cómo monetizo eso
          </span>
          "
        </p>
      </motion.div>
    </SectionWrapper>);

}