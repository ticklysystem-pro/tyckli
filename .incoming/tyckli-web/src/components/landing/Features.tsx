import React, { useRef, Component } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { CalendarPlus, Ticket, ScanLine, TrendingUp, Users } from 'lucide-react';
// 3D Tilt Card Component
const TiltCard = ({ children, className, delay = 0 }: any) => {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 20;
    const y = (e.clientY - top - height / 2) / 20;
    mouseX.set(x);
    mouseY.set(y);
  };
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };
  const transform = useMotionTemplate`perspective(1000px) rotateX(${-mouseY.get()}deg) rotateY(${mouseX.get()}deg)`;
  return (
    <motion.div
      ref={ref}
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
        margin: '-50px'
      }}
      transition={{
        delay,
        type: 'spring',
        stiffness: 100
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transformStyle: 'preserve-3d'
      }}
      className={`relative group ${className}`}>
      
      {/* Animated Gradient Border on Hover */}
      <div className="absolute -inset-[1px] rounded-card bg-gradient-to-r from-platform-violet via-platform-violet-soft to-platform-violet opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500"></div>

      <div className="absolute inset-0 bg-platform-card rounded-card border border-white/10 group-hover:border-transparent transition-colors duration-500 z-10"></div>

      <div className="relative z-20 h-full p-8 flex flex-col bg-white/[0.02] rounded-card backdrop-blur-sm">
        {children}
      </div>
    </motion.div>);

};
export function Features() {
  return (
    <section id="funcionalidades" className="py-32 bg-platform-bg relative">
      {/* Abstract Background */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-platform-violet/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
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
            className="text-4xl md:text-6xl font-satoshi font-bold text-white mb-6 tracking-tight">
            
            Todo lo que necesitas para <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-platform-gradient">
              operar tu evento.
            </span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[320px]">
          {/* Card 1 Large */}
          <TiltCard delay={0} className="md:col-span-2">
            <div className="flex justify-between items-start mb-8">
              <div className="w-14 h-14 rounded-full bg-platform-violet/10 border border-platform-violet/20 flex items-center justify-center shadow-[0_0_15px_rgba(255,45,141,0.2)]">
                <CalendarPlus className="w-7 h-7 text-platform-violet" />
              </div>
              {/* Mini Illustration */}
              <div className="hidden sm:flex gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                <div className="w-16 h-12 rounded bg-white/5 border border-white/10"></div>
                <div className="w-12 h-12 rounded bg-platform-violet/20 border border-platform-violet/30"></div>
                <div className="w-8 h-12 rounded bg-white/5 border border-white/10"></div>
              </div>
            </div>
            <div className="mt-auto">
              <h3 className="text-3xl font-satoshi font-bold text-white mb-3">
                Creación de eventos
              </h3>
              <p className="text-platform-text-secondary font-inter text-lg max-w-md">
                Crea eventos simples o complejos con subeventos y zonas de
                acceso. Todo visual y sin código.
              </p>
            </div>
          </TiltCard>

          {/* Card 2 */}
          <TiltCard delay={0.1}>
            <div className="w-12 h-12 rounded-full bg-platform-violet/10 border border-platform-violet/20 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(255,45,141,0.2)]">
              <Ticket className="w-6 h-6 text-platform-violet" />
            </div>
            <div className="mt-auto">
              <h3 className="text-xl font-satoshi font-bold text-white mb-3">
                Venta de tickets
              </h3>
              <p className="text-platform-text-secondary font-inter">
                Checkout flexible con página dedicada, link directo o widget
                embebido.
              </p>
            </div>
          </TiltCard>

          {/* Card 3 */}
          <TiltCard delay={0.2}>
            <div className="w-12 h-12 rounded-full bg-platform-violet/10 border border-platform-violet/20 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(255,45,141,0.2)]">
              <ScanLine className="w-6 h-6 text-platform-violet" />
            </div>
            <div className="mt-auto">
              <h3 className="text-xl font-satoshi font-bold text-white mb-3">
                Validación QR
              </h3>
              <p className="text-platform-text-secondary font-inter">
                Respuesta visual y sonora en menos de 800ms. Funciona offline.
              </p>
            </div>
          </TiltCard>

          {/* Card 4 */}
          <TiltCard delay={0.3}>
            <div className="w-12 h-12 rounded-full bg-platform-violet/10 border border-platform-violet/20 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(255,45,141,0.2)]">
              <TrendingUp className="w-6 h-6 text-platform-violet" />
            </div>
            <div className="mt-auto">
              <h3 className="text-xl font-satoshi font-bold text-white mb-3">
                Upsell en tiempo real
              </h3>
              <p className="text-platform-text-secondary font-inter">
                Ofrece upgrades en la entrada y cobra en segundos con un toque.
              </p>
            </div>
          </TiltCard>

          {/* Card 5 Large */}
          <TiltCard delay={0.4} className="md:col-span-2">
            <div className="flex justify-between items-start mb-8">
              <div className="w-14 h-14 rounded-full bg-platform-violet/10 border border-platform-violet/20 flex items-center justify-center shadow-[0_0_15px_rgba(255,45,141,0.2)]">
                <Users className="w-7 h-7 text-platform-violet" />
              </div>
              {/* Mini Illustration */}
              <div className="hidden sm:flex items-center gap-[-10px] opacity-50 group-hover:opacity-100 transition-opacity">
                <div className="w-10 h-10 rounded-full bg-white/10 border-2 border-platform-card z-30"></div>
                <div className="w-10 h-10 rounded-full bg-platform-violet/40 border-2 border-platform-card z-20 -ml-4"></div>
                <div className="w-10 h-10 rounded-full bg-white/10 border-2 border-platform-card z-10 -ml-4"></div>
              </div>
            </div>
            <div className="mt-auto">
              <h3 className="text-3xl font-satoshi font-bold text-white mb-3">
                Staff App
              </h3>
              <p className="text-platform-text-secondary font-inter text-lg max-w-md">
                PWA nativa para tu equipo. Sin descargas de tiendas. Control de
                accesos y ventas desde cualquier dispositivo móvil.
              </p>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>);

}