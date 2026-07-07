import React, { useEffect, useMemo, useState, memo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  CalendarPlus,
  Search,
  DollarSign,
  Zap,
  Smartphone,
  User,
  ChevronDown } from
'lucide-react';
const SYMBOL_URL = "/Simbolo_de_marca_TYCKLi_icono_.png";

const LOGO_URL = "/Tyckli_logo_White-Photoroom.png";

const nodes = [
{
  icon: CalendarPlus,
  label: 'Crear mi Evento',
  desc: 'Organiza y publica',
  href: '#',
  angle: -90
},
{
  icon: Search,
  label: 'Explorar Eventos',
  desc: 'Descubre y compra',
  href: '#',
  angle: -30
},
{
  icon: DollarSign,
  label: 'Ver Precios',
  desc: 'Planes y tarifas',
  href: '#pricing',
  angle: 30
},
{
  icon: Zap,
  label: 'Cómo Funciona',
  desc: 'Conoce la plataforma',
  href: '#funcionalidades',
  angle: 90
},
{
  icon: Smartphone,
  label: 'Acceso Staff',
  desc: 'App para tu equipo',
  href: '#',
  angle: 150
},
{
  icon: User,
  label: 'Mi Portal',
  desc: 'Dashboard y gestión',
  href: '#',
  angle: 210
}];

// Starfield Background
const Starfield = memo(() => {
  const stars = useMemo(
    () =>
    Array.from({
      length: 80
    }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
      isFucsia: Math.random() > 0.88
    })),
    []
  );
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((star) =>
      <div
        key={star.id}
        className={`absolute rounded-full ${star.isFucsia ? 'bg-platform-violet shadow-[0_0_8px_rgba(255,45,141,0.9)]' : 'bg-white/60'}`}
        style={{
          left: `${star.x}%`,
          top: `${star.y}%`,
          width: `${star.size}px`,
          height: `${star.size}px`,
          animation: `grid-pulse ${star.duration}s ease-in-out ${star.delay}s infinite`
        }} />

      )}
    </div>);

});
export function LandingHero() {
  const [introPhase, setIntroPhase] = useState<
    'logo-enter' | 'logo-shrink' | 'content-reveal' | 'complete'>(
    'logo-enter');
  const { scrollY } = useScroll();
  const titleY = useTransform(scrollY, [0, 800], [0, -40]);
  const satelliteY = useTransform(scrollY, [0, 800], [0, 30]);
  const satelliteScale = useTransform(scrollY, [0, 800], [1, 0.95]);
  const titleOpacity = useTransform(scrollY, [0, 600], [1, 0.3]);
  const orbitRadius = 200;
  useEffect(() => {
    const timer1 = setTimeout(() => setIntroPhase('logo-shrink'), 1500);
    const timer2 = setTimeout(() => setIntroPhase('content-reveal'), 2500);
    const timer3 = setTimeout(() => setIntroPhase('complete'), 3500);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);
  const isIntroActive = introPhase !== 'complete';
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-platform-bg">
      <Starfield />

      {/* Deep Space Nebula Glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-platform-violet/8 blur-[150px] rounded-full pointer-events-none animate-float"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-platform-violet-soft/5 blur-[120px] rounded-full pointer-events-none animate-float-delayed"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-platform-violet/5 blur-[200px] rounded-full pointer-events-none"></div>

      {/* === CINEMATIC INTRO LOGO === */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 flex flex-col items-center"
        initial={{
          opacity: 0,
          scale: 0.8
        }}
        animate={{
          opacity:
          introPhase === 'logo-enter' ?
          1 :
          introPhase === 'logo-shrink' ?
          1 :
          0,
          scale:
          introPhase === 'logo-enter' ?
          1 :
          introPhase === 'logo-shrink' ?
          0.6 :
          0.6,
          y:
          introPhase === 'logo-enter' ?
          0 :
          introPhase === 'logo-shrink' ?
          -280 :
          -280
        }}
        transition={{
          opacity: {
            duration: introPhase === 'logo-enter' ? 0.8 : 0.6
          },
          scale: {
            duration: 0.8,
            ease: [0.34, 1.56, 0.64, 1]
          },
          y: {
            duration: 0.8,
            ease: [0.34, 1.56, 0.64, 1]
          }
        }}>
        
        {/* Pulsing Fucsia Glow */}
        <motion.div
          className="absolute w-[400px] h-[400px] bg-platform-violet/30 blur-[100px] rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }} />
        
        <img
          src={LOGO_URL}
          alt="Tyckli"
          className="w-[200px] h-auto object-contain relative z-10 drop-shadow-[0_0_60px_rgba(255,45,141,0.6)]" />
        
      </motion.div>

      {/* === DESKTOP === */}
      <div className="hidden md:flex flex-col items-center justify-center relative z-10 w-full">
        {/* LOGO AT TOP (after intro) */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity:
            introPhase === 'content-reveal' || introPhase === 'complete' ?
            1 :
            0,
            y:
            introPhase === 'content-reveal' || introPhase === 'complete' ?
            0 :
            20
          }}
          transition={{
            duration: 0.6,
            delay: 0.2
          }}
          className="mb-6">
          
          <img
            src={LOGO_URL}
            alt="Tyckli"
            className="w-[120px] h-auto object-contain drop-shadow-[0_0_30px_rgba(255,45,141,0.4)]" />
          
        </motion.div>

        {/* BIG TITLE */}
        <motion.div
          style={{
            y: titleY,
            opacity: titleOpacity
          }}
          initial={{
            opacity: 0
          }}
          animate={{
            opacity:
            introPhase === 'content-reveal' || introPhase === 'complete' ?
            1 :
            0
          }}
          className="text-center mb-6 relative z-20">
          
          <motion.h1
            initial={{
              opacity: 0,
              y: 30,
              filter: 'blur(10px)'
            }}
            animate={{
              opacity:
              introPhase === 'content-reveal' || introPhase === 'complete' ?
              1 :
              0,
              y:
              introPhase === 'content-reveal' || introPhase === 'complete' ?
              0 :
              30,
              filter:
              introPhase === 'content-reveal' || introPhase === 'complete' ?
              'blur(0px)' :
              'blur(10px)'
            }}
            transition={{
              duration: 0.8,
              delay: 0.3
            }}
            className="text-4xl lg:text-5xl font-satoshi font-bold text-white tracking-tight leading-[1.05] mb-3">
            
            Tu evento. Tu control.
            <br />
            <span className="text-transparent bg-clip-text bg-platform-gradient drop-shadow-[0_0_40px_rgba(255,45,141,0.4)]">
              Tu marca.
            </span>
          </motion.h1>
          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity:
              introPhase === 'content-reveal' || introPhase === 'complete' ?
              1 :
              0,
              y:
              introPhase === 'content-reveal' || introPhase === 'complete' ?
              0 :
              20
            }}
            transition={{
              delay: 0.6,
              duration: 0.6
            }}
            className="text-platform-text-secondary font-inter text-lg max-w-xl mx-auto">
            
            La plataforma inteligente para crear, vender, validar y monetizar
            eventos.
          </motion.p>
        </motion.div>

        {/* SATELLITE ORBITAL SYSTEM */}
        <motion.div
          style={{
            y: satelliteY,
            scale: satelliteScale
          }}
          className="relative"
          initial={{
            opacity: 0,
            scale: 0.5
          }}
          animate={{
            opacity:
            introPhase === 'content-reveal' || introPhase === 'complete' ?
            1 :
            0,
            scale:
            introPhase === 'content-reveal' || introPhase === 'complete' ?
            1 :
            0.5
          }}
          transition={{
            type: 'spring',
            stiffness: 60,
            damping: 15,
            delay: 0.8
          }}>
          
          <div
            style={{
              width: `${orbitRadius * 2 + 220}px`,
              height: `${orbitRadius * 2 + 220}px`
            }}
            className="relative">
            
            {/* Orbital Rings with 3D perspective */}
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              style={{
                perspective: '800px'
              }}>
              
              <motion.div
                animate={{
                  rotateZ: 360
                }}
                transition={{
                  duration: 80,
                  repeat: Infinity,
                  ease: 'linear'
                }}
                className="absolute border border-platform-violet/10 rounded-full shadow-[0_0_20px_rgba(255,45,141,0.05)]"
                style={{
                  width: orbitRadius * 2,
                  height: orbitRadius * 2,
                  rotateX: '60deg'
                }} />
              
              <motion.div
                animate={{
                  rotateZ: -360
                }}
                transition={{
                  duration: 120,
                  repeat: Infinity,
                  ease: 'linear'
                }}
                className="absolute border border-white/5 rounded-full"
                style={{
                  width: orbitRadius * 2.5,
                  height: orbitRadius * 2.5,
                  rotateX: '60deg'
                }} />
              
              <motion.div
                animate={{
                  rotateZ: 360
                }}
                transition={{
                  duration: 100,
                  repeat: Infinity,
                  ease: 'linear'
                }}
                className="absolute border border-platform-violet/5 rounded-full"
                style={{
                  width: orbitRadius * 1.4,
                  height: orbitRadius * 1.4,
                  rotateX: '75deg',
                  rotateY: '20deg'
                }} />
              
            </div>

            {/* SVG Connector Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(255,45,141,0.4)" />
                  <stop offset="100%" stopColor="rgba(255,45,141,0.05)" />
                </linearGradient>
              </defs>
              {nodes.map((node, i) => {
                const cx = orbitRadius + 110;
                const cy = orbitRadius + 110;
                const rad = node.angle * Math.PI / 180;
                const ex = cx + Math.cos(rad) * orbitRadius;
                const ey = cy + Math.sin(rad) * orbitRadius;
                return (
                  <motion.line
                    key={i}
                    x1={cx}
                    y1={cy}
                    x2={ex}
                    y2={ey}
                    stroke="url(#lineGrad)"
                    strokeWidth="1.5"
                    initial={{
                      pathLength: 0,
                      opacity: 0
                    }}
                    animate={{
                      pathLength:
                      introPhase === 'content-reveal' ||
                      introPhase === 'complete' ?
                      1 :
                      0,
                      opacity:
                      introPhase === 'content-reveal' ||
                      introPhase === 'complete' ?
                      1 :
                      0
                    }}
                    transition={{
                      duration: 0.8,
                      delay: 1.0 + i * 0.12
                    }} />);


              })}
              {/* Pulsing dots on lines */}
              {nodes.map((node, i) => {
                const cx = orbitRadius + 110;
                const cy = orbitRadius + 110;
                const rad = node.angle * Math.PI / 180;
                const mx = cx + Math.cos(rad) * (orbitRadius * 0.5);
                const my = cy + Math.sin(rad) * (orbitRadius * 0.5);
                return (
                  <circle
                    key={`dot-${i}`}
                    cx={mx}
                    cy={my}
                    r="2"
                    fill="#FF2D8D"
                    opacity="0.6"
                    style={{
                      animation: `grid-pulse 2s ease-in-out ${i * 0.3}s infinite`
                    }} />);


              })}
            </svg>

            {/* CENTRAL NUCLEUS */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
              {/* Multi-layer Glow */}
              <div className="absolute w-48 h-48 bg-platform-violet/40 blur-[80px] rounded-full animate-pulse-glow"></div>
              <div className="absolute w-32 h-32 bg-white/10 blur-[40px] rounded-full"></div>

              <motion.div
                animate={{
                  y: [0, -8, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                className="relative">
                
                {/* Bright ring behind icon */}
                <div className="absolute -inset-4 rounded-full border-2 border-platform-violet/30 shadow-[0_0_30px_rgba(255,45,141,0.4),inset_0_0_30px_rgba(255,45,141,0.1)]"></div>

                {/* Light backdrop to make dark icon visible */}
                <div className="absolute -inset-2 bg-gradient-to-br from-white/20 via-white/10 to-transparent rounded-full blur-sm"></div>

                <img
                  src={SYMBOL_URL}
                  alt="Tyckli"
                  className="w-32 h-32 object-contain relative z-10 drop-shadow-[0_0_40px_rgba(255,45,141,0.6)]"
                  style={{
                    filter: 'brightness(1.4) contrast(1.1)'
                  }} />
                
              </motion.div>
            </div>

            {/* ORBITAL NODES */}
            {nodes.map((node, i) => {
              const rad = node.angle * Math.PI / 180;
              const x = Math.cos(rad) * orbitRadius;
              const y = Math.sin(rad) * orbitRadius;
              return (
                <motion.a
                  key={i}
                  href={node.href}
                  initial={{
                    scale: 0,
                    opacity: 0
                  }}
                  animate={{
                    scale:
                    introPhase === 'content-reveal' ||
                    introPhase === 'complete' ?
                    1 :
                    0,
                    opacity:
                    introPhase === 'content-reveal' ||
                    introPhase === 'complete' ?
                    1 :
                    0
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 120,
                    damping: 12,
                    delay: 1.2 + i * 0.12
                  }}
                  whileHover={{
                    scale: 1.15,
                    y: -4
                  }}
                  whileTap={{
                    scale: 0.95
                  }}
                  className="absolute z-10 flex flex-col items-center gap-3 group cursor-pointer"
                  style={{
                    left: `calc(50% + ${x}px - 60px)`,
                    top: `calc(50% + ${y}px - 44px)`,
                    width: '120px'
                  }}>
                  
                  {/* Node Container with 3D depth */}
                  <div className="relative">
                    {/* Hover glow */}
                    <div className="absolute -inset-3 bg-platform-violet/0 group-hover:bg-platform-violet/20 blur-xl rounded-full transition-all duration-500"></div>

                    <div
                      className="w-16 h-16 rounded-2xl bg-platform-card/80 backdrop-blur-2xl border border-white/10 flex items-center justify-center relative overflow-hidden group-hover:border-platform-violet/60 group-hover:shadow-[0_0_30px_rgba(255,45,141,0.3),0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-300"
                      style={{
                        transform: 'perspective(500px) rotateX(5deg)'
                      }}>
                      
                      {/* Inner shine */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-50"></div>
                      <node.icon
                        className="w-7 h-7 text-platform-text-secondary group-hover:text-platform-violet transition-colors duration-300 relative z-10"
                        strokeWidth={1.5} />
                      
                    </div>
                  </div>

                  <div className="text-center">
                    <span className="text-white text-xs font-inter font-bold block leading-tight group-hover:text-platform-violet transition-colors drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                      {node.label}
                    </span>
                    <span className="text-platform-text-secondary/50 text-[10px] font-inter block mt-0.5">
                      {node.desc}
                    </span>
                  </div>
                </motion.a>);

            })}
          </div>
        </motion.div>
      </div>

      {/* === MOBILE === */}
      <div className="flex md:hidden flex-col items-center px-6 relative z-10 w-full pt-20">
        {/* Simple logo fade-in for mobile */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            duration: 0.8
          }}
          className="mb-8">
          
          <img
            src={LOGO_URL}
            alt="Tyckli"
            className="w-[100px] h-auto object-contain drop-shadow-[0_0_30px_rgba(255,45,141,0.5)]" />
          
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.4
          }}
          className="text-center mb-10">
          
          <h1 className="text-4xl font-satoshi font-bold text-white tracking-tight leading-[1] mb-4">
            Tu evento. Tu control.
            <br />
            <span className="text-transparent bg-clip-text bg-platform-gradient">
              Tu marca.
            </span>
          </h1>
          <p className="text-platform-text-secondary font-inter text-sm">
            La plataforma inteligente para crear, vender, validar y monetizar
            eventos.
          </p>
        </motion.div>

        {/* Central Icon */}
        <motion.div
          initial={{
            scale: 0
          }}
          animate={{
            scale: 1
          }}
          transition={{
            type: 'spring',
            stiffness: 100,
            delay: 0.6
          }}
          className="relative mb-10">
          
          <div className="absolute -inset-10 bg-platform-violet/25 blur-[50px] rounded-full animate-pulse-glow"></div>
          <div className="absolute -inset-3 bg-white/10 blur-md rounded-full"></div>
          <img
            src={SYMBOL_URL}
            alt="Tyckli"
            className="w-24 h-24 object-contain relative z-10 drop-shadow-[0_0_30px_rgba(255,45,141,0.5)]"
            style={{
              filter: 'brightness(1.4) contrast(1.1)'
            }} />
          
        </motion.div>

        {/* Grid of Nodes */}
        <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
          {nodes.map((node, i) =>
          <motion.a
            key={i}
            href={node.href}
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.8 + i * 0.1,
              type: 'spring'
            }}
            whileTap={{
              scale: 0.95
            }}
            className="flex flex-col items-center gap-3 p-5 bg-platform-card/60 backdrop-blur-xl border border-white/10 rounded-2xl active:border-platform-violet/50 transition-all relative overflow-hidden">
            
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent"></div>
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center relative z-10">
                <node.icon
                className="w-5 h-5 text-platform-text-secondary"
                strokeWidth={1.5} />
              
              </div>
              <div className="text-center relative z-10">
                <span className="text-white text-xs font-inter font-bold block">
                  {node.label}
                </span>
                <span className="text-platform-text-secondary/50 text-[10px] font-inter">
                  {node.desc}
                </span>
              </div>
            </motion.a>
          )}
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: introPhase === 'complete' ? 1 : 0
        }}
        transition={{
          delay: 0.5
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        
        <span className="text-platform-text-secondary/40 text-xs font-inter uppercase tracking-widest">
          Descubre más
        </span>
        <motion.div
          animate={{
            y: [0, 8, 0]
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: 'easeInOut'
          }}>
          
          <ChevronDown className="w-5 h-5 text-platform-violet" />
        </motion.div>
      </motion.div>
    </section>);

}