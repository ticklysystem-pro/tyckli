import React from 'react';
import { motion } from 'framer-motion';
const steps = [
{
  number: '01',
  title: 'Crea tu evento y configura zonas',
  desc: 'Define aforos, tipos de entrada y precios en minutos.'
},
{
  number: '02',
  title: 'Publica y vende entradas',
  desc: 'Comparte tu link white-label y recibe pagos directamente.'
},
{
  number: '03',
  title: 'Escanea QR y controla accesos',
  desc: 'Tu staff usa la PWA para validar entradas al instante.'
},
{
  number: '04',
  title: 'Monetiza con upsells en tiempo real',
  desc: 'Vende upgrades VIP o consumos en la misma puerta.'
}];

export function HowItWorks() {
  return (
    <section className="py-24 bg-platform-card/30 border-y border-platform-border relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/3 h-full bg-platform-violet/5 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/3">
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
              className="text-3xl md:text-4xl font-satoshi font-bold text-platform-text mb-6">
              
              Flujo perfecto, de principio a fin.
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
              className="text-platform-text-secondary font-inter text-lg mb-8">
              
              Tyckli conecta cada etapa de tu evento en un solo ecosistema
              sincronizado en tiempo real.
            </motion.p>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {steps.map((step, idx) =>
            <motion.div
              key={idx}
              initial={{
                opacity: 0,
                x: 20
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: idx * 0.1
              }}
              className="bg-platform-bg border border-platform-border rounded-card p-8 relative">
              
                <div className="text-4xl font-satoshi font-bold text-platform-border mb-4">
                  {step.number}
                </div>
                <h3 className="text-lg font-satoshi font-bold text-platform-text mb-2">
                  {step.title}
                </h3>
                <p className="text-platform-text-secondary font-inter text-sm">
                  {step.desc}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}