import React from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Ticket, ScanLine, DollarSign } from 'lucide-react';
const steps = [
{
  icon: CalendarPlus,
  title: 'Crea',
  desc: 'Diseña tu evento en minutos.',
  color: 'text-platform-violet',
  bg: 'bg-platform-violet/10',
  border: 'border-platform-violet/30',
  glow: 'shadow-[0_0_20px_rgba(255,45,141,0.3)]'
},
{
  icon: Ticket,
  title: 'Vende',
  desc: 'Comparte tu link o embebe el widget.',
  color: 'text-platform-violet',
  bg: 'bg-platform-violet/10',
  border: 'border-platform-violet/30',
  glow: 'shadow-[0_0_20px_rgba(255,45,141,0.3)]'
},
{
  icon: ScanLine,
  title: 'Valida',
  desc: 'Respuesta en menos de 800ms.',
  color: 'text-platform-violet',
  bg: 'bg-platform-violet/10',
  border: 'border-platform-violet/30',
  glow: 'shadow-[0_0_20px_rgba(255,45,141,0.3)]'
},
{
  icon: DollarSign,
  title: 'Monetiza',
  desc: 'Cobra upgrades en tiempo real.',
  color: 'text-platform-success',
  bg: 'bg-platform-success/10',
  border: 'border-platform-success/50',
  glow: 'shadow-[0_0_30px_rgba(0,229,122,0.4)]'
}];

export function SolutionSection() {
  return (
    <section className="py-32 bg-platform-bg overflow-hidden relative">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E1E2E_1px,transparent_1px),linear-gradient(to_bottom,#1E1E2E_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>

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
            className="text-4xl md:text-5xl font-satoshi font-bold text-white mb-6">
            
            Un solo sistema. Control total.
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
            className="text-lg text-platform-text-secondary font-inter max-w-2xl mx-auto">
            
            Tyckli conecta todo el flujo de tu evento en una sola plataforma
            inteligente.
          </motion.p>
        </div>

        {/* Animated Steps Flow */}
        <div className="relative mb-32">
          {/* Animated Progress Line Background */}
          <div className="hidden md:block absolute top-12 left-24 right-24 h-0.5 bg-white/5 -z-10"></div>

          {/* Animated Progress Line Fill */}
          <motion.div
            initial={{
              width: 0
            }}
            whileInView={{
              width: 'calc(100% - 12rem)'
            }}
            viewport={{
              once: true,
              margin: '-100px'
            }}
            transition={{
              duration: 1.5,
              ease: 'easeInOut'
            }}
            className="hidden md:block absolute top-12 left-24 h-0.5 bg-gradient-to-r from-platform-violet via-platform-violet to-platform-success -z-10 shadow-[0_0_10px_rgba(255,45,141,0.5)]">
          </motion.div>

          <div className="flex flex-col md:flex-row items-start justify-between gap-8 md:gap-4">
            {steps.map((step, idx) =>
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
                delay: idx * 0.3,
                type: 'spring',
                stiffness: 100
              }}
              className="flex flex-col items-center text-center w-full md:w-64 group">
              
                <div className="relative mb-6">
                  {/* Orbital Ring */}
                  <div className="absolute -inset-4 border border-white/10 rounded-full animate-orbit opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div
                    className={`absolute top-0 left-1/2 w-2 h-2 -ml-1 -mt-1 rounded-full ${idx === 3 ? 'bg-platform-success shadow-[0_0_8px_#00E57A]' : 'bg-platform-violet shadow-[0_0_8px_#FF2D8D]'}`}>
                  </div>
                  </div>

                  {/* Icon Container */}
                  <motion.div
                  whileHover={{
                    scale: 1.1
                  }}
                  className={`w-24 h-24 rounded-2xl ${step.bg} border ${step.border} ${step.glow} flex items-center justify-center relative z-10 backdrop-blur-md transition-all duration-300`}>
                  
                    <step.icon
                    className={`w-10 h-10 ${step.color}`}
                    strokeWidth={1.5} />
                  
                  </motion.div>
                </div>

                <h3 className="text-2xl font-satoshi font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-platform-text-secondary font-inter text-base">
                  {step.desc}
                </p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Dynamic Dashboard Mockup */}
        <motion.div
          initial={{
            opacity: 0,
            y: 60,
            scale: 0.95
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.8,
            type: 'spring'
          }}
          className="relative max-w-5xl mx-auto">
          
          <div className="absolute -inset-10 bg-platform-violet/20 blur-[120px] rounded-full opacity-50 animate-pulse-glow"></div>

          <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col h-[500px]">
            {/* Topbar */}
            <div className="h-14 border-b border-white/10 flex items-center justify-between px-6 bg-white/5">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg bg-platform-violet/20 border border-platform-violet/30 flex items-center justify-center">
                  <CalendarPlus className="w-4 h-4 text-platform-violet" />
                </div>
                <span className="font-satoshi font-bold text-white tracking-wide">
                  Neon Nights Festival
                </span>
              </div>
              <div className="flex items-center gap-3 bg-platform-success/10 px-3 py-1.5 rounded-full border border-platform-success/20">
                <div className="w-2 h-2 rounded-full bg-platform-success animate-pulse shadow-[0_0_8px_#00E57A]"></div>
                <span className="text-platform-success text-xs font-inter font-bold uppercase tracking-wider">
                  En vivo
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-8 grid grid-cols-4 gap-6">
              {/* Stats Row */}
              <div className="col-span-4 grid grid-cols-4 gap-4">
                {[
                {
                  color: 'bg-platform-violet',
                  w: 'w-32'
                },
                {
                  color: 'bg-platform-success',
                  w: 'w-24'
                },
                {
                  color: 'bg-white',
                  w: 'w-28'
                },
                {
                  color: 'bg-platform-warning',
                  w: 'w-32'
                }].
                map((stat, i) =>
                <motion.div
                  key={i}
                  initial={{
                    opacity: 0,
                    y: 20
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0
                  }}
                  transition={{
                    delay: 0.5 + i * 0.1
                  }}
                  className="bg-white/5 border border-white/5 rounded-xl p-5 relative overflow-hidden group">
                  
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="h-3 w-20 bg-white/20 rounded mb-4"></div>
                    <div
                    className={`h-8 ${stat.w} ${stat.color} rounded shadow-[0_0_15px_currentColor] opacity-80`}>
                  </div>
                  </motion.div>
                )}
              </div>

              {/* Main Chart */}
              <div className="col-span-3 bg-white/5 border border-white/5 rounded-xl p-6 flex flex-col relative overflow-hidden">
                <div className="h-4 w-48 bg-white/20 rounded mb-8"></div>
                <div className="flex-1 flex items-end gap-3">
                  {[
                  40, 65, 45, 80, 100, 85, 60, 40, 30, 50, 70, 90, 100, 80].
                  map((h, i) =>
                  <motion.div
                    key={i}
                    initial={{
                      height: 0
                    }}
                    whileInView={{
                      height: `${h}%`
                    }}
                    transition={{
                      duration: 1,
                      delay: 0.8 + i * 0.05,
                      type: 'spring'
                    }}
                    className="flex-1 bg-gradient-to-t from-platform-violet/10 to-platform-violet/50 rounded-t-sm relative border-t border-platform-violet shadow-[0_-5px_15px_rgba(255,45,141,0.3)]">
                  </motion.div>
                  )}
                </div>
              </div>

              {/* Activity Feed */}
              <div className="col-span-1 bg-white/5 border border-white/5 rounded-xl p-6 flex flex-col gap-5">
                <div className="h-4 w-32 bg-white/20 rounded mb-2"></div>
                {[1, 2, 3, 4].map((i) =>
                <motion.div
                  key={i}
                  initial={{
                    opacity: 0,
                    x: 20
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0
                  }}
                  transition={{
                    delay: 1 + i * 0.1
                  }}
                  className="flex items-center gap-4">
                  
                    <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex-shrink-0"></div>
                    <div className="flex-1">
                      <div className="h-3 w-full bg-white/30 rounded mb-2"></div>
                      <div className="h-2 w-1/2 bg-platform-success/60 rounded shadow-[0_0_8px_#00E57A]"></div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

}