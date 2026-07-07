import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [
  {
    name: 'Producto',
    href: '#producto'
  },
  {
    name: 'Funcionalidades',
    href: '#funcionalidades'
  },
  {
    name: 'Pricing',
    href: '#pricing'
  },
  {
    name: 'Blog',
    href: '#blog'
  }];

  return (
    <motion.header
      initial={{
        y: -100
      }}
      animate={{
        y: isScrolled ? 0 : -100
      }}
      transition={{
        type: 'spring',
        stiffness: 200,
        damping: 25
      }}
      className="fixed top-0 left-0 right-0 z-50 bg-platform-bg/60 backdrop-blur-2xl border-b border-white/10 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
      
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 z-50 group">
          <motion.img
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}
            src="/Tyckli_logo_White-Photoroom.png"
            alt="Tyckli"
            className="h-8 w-auto drop-shadow-[0_0_15px_rgba(255,45,141,0.3)] group-hover:drop-shadow-[0_0_25px_rgba(255,45,141,0.6)] transition-all duration-300" />
          
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
          <a
            key={link.name}
            href={link.href}
            className="relative text-platform-text-secondary hover:text-white text-sm font-inter transition-colors group">
            
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-platform-violet transition-all duration-300 group-hover:w-full rounded-full"></span>
            </a>
          )}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <motion.button
            whileHover={{
              scale: 1.02
            }}
            whileTap={{
              scale: 0.98
            }}
            className="text-platform-text hover:text-platform-violet text-sm font-inter font-medium px-5 py-2.5 border border-platform-border rounded-btn transition-colors hover:border-platform-violet/50 bg-white/5 backdrop-blur-sm">
            
            Iniciar sesión
          </motion.button>
          <motion.button
            whileHover={{
              scale: 1.02
            }}
            whileTap={{
              scale: 0.98
            }}
            className="relative overflow-hidden bg-platform-violet text-white text-sm font-inter font-medium px-5 py-2.5 rounded-btn transition-all shadow-[0_0_20px_rgba(255,45,141,0.4)] hover:shadow-[0_0_30px_rgba(255,45,141,0.6)]">
            
            <span className="relative z-10">Empieza gratis</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:animate-[shimmer_1.5s_infinite] z-0"></div>
          </motion.button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-platform-text z-50 relative w-10 h-10 flex items-center justify-center bg-white/5 rounded-full backdrop-blur-md border border-white/10"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={isMobileMenuOpen ? 'close' : 'menu'}
              initial={{
                opacity: 0,
                rotate: -90
              }}
              animate={{
                opacity: 1,
                rotate: 0
              }}
              exit={{
                opacity: 0,
                rotate: 90
              }}
              transition={{
                duration: 0.2
              }}>
              
              {isMobileMenuOpen ?
              <X className="w-5 h-5" /> :

              <Menu className="w-5 h-5" />
              }
            </motion.div>
          </AnimatePresence>
        </button>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen &&
          <motion.div
            initial={{
              opacity: 0,
              height: 0
            }}
            animate={{
              opacity: 1,
              height: 'auto'
            }}
            exit={{
              opacity: 0,
              height: 0
            }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 30
            }}
            className="absolute top-full left-0 right-0 bg-platform-bg/95 backdrop-blur-2xl border-b border-white/10 overflow-hidden md:hidden shadow-2xl">
            
              <div className="p-6 flex flex-col gap-6">
                {navLinks.map((link, i) =>
              <motion.a
                key={link.name}
                initial={{
                  opacity: 0,
                  x: -20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                transition={{
                  delay: i * 0.1
                }}
                href={link.href}
                className="text-platform-text text-lg font-inter"
                onClick={() => setIsMobileMenuOpen(false)}>
                
                    {link.name}
                  </motion.a>
              )}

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
                className="flex flex-col gap-4 pt-4 border-t border-white/10">
                
                  <button className="text-platform-text text-center font-inter font-medium py-3 border border-white/20 rounded-btn bg-white/5">
                    Iniciar sesión
                  </button>
                  <button className="bg-platform-violet text-white text-center font-inter font-medium py-3 rounded-btn shadow-[0_0_20px_rgba(255,45,141,0.4)]">
                    Empieza gratis
                  </button>
                </motion.div>
              </div>
            </motion.div>
          }
        </AnimatePresence>
      </div>
    </motion.header>);

}