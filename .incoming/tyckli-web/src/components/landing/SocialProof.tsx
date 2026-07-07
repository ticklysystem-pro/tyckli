import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Quote } from 'lucide-react';
// Animated Counter Hook
const useCounter = (end: number, duration: number = 2) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-50px'
  });
  useEffect(() => {
    if (isInView) {
      let startTimestamp: number;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min(
          (timestamp - startTimestamp) / (duration * 1000),
          1
        );
        // easeOutQuart
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeProgress * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, end, duration]);
  return {
    count,
    ref
  };
};
const Metric = ({ value, label, prefix = '', suffix = '' }: any) => {
  const { count, ref } = useCounter(value);
  return (
    <motion.div
      ref={ref}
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
      className="text-center relative">
      
      <div className="text-5xl md:text-6xl font-mono font-bold text-white mb-3 tracking-tighter drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
        {prefix}
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="text-platform-violet font-inter text-sm uppercase tracking-widest font-bold">
        {label}
      </div>
    </motion.div>);

};
const testimonials = [
{
  initials: 'CM',
  name: 'Carlos Mendoza',
  role: 'Organizador de congresos, México',
  quote:
  'Antes usábamos tres herramientas diferentes. Con Tyckli lo hacemos todo desde un lugar. Cero filas, cero errores.'
},
{
  initials: 'AV',
  name: 'Andrea Villalba',
  role: 'Productora de experiencias, Colombia',
  quote:
  'El upsell en tiempo real cambió todo. Nuestro staff genera ingresos adicionales en cada entrada.'
},
{
  initials: 'RS',
  name: 'Roberto Sánchez',
  role: 'Director de eventos corporativos, España',
  quote:
  'El white label nos permitió presentar una experiencia completamente nuestra.'
}];

export function SocialProof() {
  return (
    <section className="py-32 bg-platform-bg relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-platform-violet/5 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Animated Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-32">
          <Metric value={1200} prefix="+" label="Eventos creados" />
          <Metric value={85000} prefix="+" label="Tickets vendidos" />
          <Metric value={12000} prefix="+" label="Upgrades procesados" />
          <Metric value={800} suffix="ms" label="Tiempo de validación" />
        </div>

        {/* Glassmorphism Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) =>
          <motion.div
            key={idx}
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
              delay: idx * 0.2,
              type: 'spring',
              stiffness: 100
            }}
            className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-8 flex flex-col justify-between relative group hover:bg-white/[0.05] transition-colors duration-500">
            
              <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5 group-hover:text-platform-violet/20 transition-colors duration-500" />

              <p className="text-white/90 font-inter text-lg leading-relaxed mb-10 relative z-10">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-4 relative z-10">
                <div className="relative">
                  <div
                  className="absolute -inset-1 bg-platform-gradient rounded-full blur opacity-50 group-hover:opacity-100 transition-opacity duration-500 animate-spin"
                  style={{
                    animationDuration: '4s'
                  }}>
                </div>
                  <div className="relative w-12 h-12 rounded-full bg-platform-card border border-white/20 flex items-center justify-center text-white font-satoshi font-bold">
                    {testimonial.initials}
                  </div>
                </div>
                <div>
                  <div className="text-white font-satoshi font-bold">
                    {testimonial.name}
                  </div>
                  <div className="text-platform-text-secondary font-inter text-xs uppercase tracking-wider mt-1">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}