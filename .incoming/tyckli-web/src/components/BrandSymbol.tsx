import React from 'react';
import { SectionWrapper } from './SectionWrapper';
import { motion } from 'framer-motion';
const SYMBOL_URL = "/Simbolo_de_marca_TYCKLI.png";

export function BrandSymbol() {
  return (
    <SectionWrapper number="03" title="Símbolo de Marca">
      {/* Main Symbol Display */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-12">
        {/* Hero Symbol — Version Principal */}
        <div className="lg:col-span-3 bg-tyckli-dark rounded-3xl p-10 border border-white/5 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,45,141,0.06)_0%,transparent_70%)]"></div>
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="mb-8 relative z-10">
            
            <img
              src={SYMBOL_URL}
              alt="Tyckli Brand Symbol — TC Monogram"
              className="w-full max-w-[420px] h-auto drop-shadow-2xl" />
            
          </motion.div>
          <div className="relative z-10">
            <h3 className="text-2xl font-satoshi font-bold text-white mb-2">
              Ícono de Marca
            </h3>
            <p className="text-white/50 font-inter text-sm max-w-md">
              Monograma T + C con QR holográfico interno y cubo fucsia. Diseñado
              para ser reconocible, funcional y escalable en cualquier formato.
            </p>
          </div>
        </div>

        {/* Variant descriptions */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-tyckli-dark rounded-2xl p-6 border border-white/5 flex-1">
            <div className="w-10 h-10 rounded-lg bg-tyckli-black border border-white/10 flex items-center justify-center mb-4">
              <span className="text-tyckli-fucsia font-satoshi font-bold text-sm">
                3D
              </span>
            </div>
            <h4 className="text-white font-satoshi font-bold mb-1">
              Versión Principal
            </h4>
            <p className="text-white/50 text-xs font-inter leading-relaxed">
              Símbolo 3D completo con QR holográfico y cubo fucsia. Para uso en
              hero sections, presentaciones y materiales de alto impacto.
            </p>
          </div>

          <div className="bg-tyckli-dark rounded-2xl p-6 border border-white/5 flex-1">
            <div className="w-10 h-10 rounded-lg bg-tyckli-black border border-white/10 flex items-center justify-center mb-4">
              <span className="text-white/60 font-satoshi font-bold text-sm">
                App
              </span>
            </div>
            <h4 className="text-white font-satoshi font-bold mb-1">
              Versión App
            </h4>
            <p className="text-white/50 text-xs font-inter leading-relaxed">
              Fondo oscuro redondeado con símbolo completo. Borde inferior
              fucsia como acento. Para App Store e íconos de dispositivo.
            </p>
          </div>

          <div className="bg-tyckli-dark rounded-2xl p-6 border border-white/5 flex-1">
            <div className="w-10 h-10 rounded-lg bg-tyckli-black border border-white/10 flex items-center justify-center mb-4">
              <span className="text-white/40 font-satoshi font-bold text-sm">
                Fav
              </span>
            </div>
            <h4 className="text-white font-satoshi font-bold mb-1">Favicon</h4>
            <p className="text-white/50 text-xs font-inter leading-relaxed">
              Versión circular simplificada. QR reducido para legibilidad en
              tamaños pequeños (32px).
            </p>
          </div>

          <div className="bg-tyckli-dark rounded-2xl p-6 border border-white/5 flex-1">
            <div className="flex gap-4">
              <div className="flex-1">
                <h4 className="text-white font-satoshi font-bold mb-1 text-sm">
                  Versión Simple
                </h4>
                <p className="text-white/50 text-xs font-inter">
                  Monocromática, sin QR. Para fondos claros.
                </p>
              </div>
              <div className="flex-1">
                <h4 className="text-white font-satoshi font-bold mb-1 text-sm">
                  Holograma QR
                </h4>
                <p className="text-white/50 text-xs font-inter">
                  QR fucsia brillante sobre fondo oscuro circular.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Usage Options */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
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
            delay: 0
          }}
          className="bg-tyckli-dark rounded-2xl p-6 border border-white/5">
          
          <div className="flex items-center justify-center h-28 mb-4 bg-tyckli-black rounded-xl">
            <div className="flex items-center gap-3">
              <img
                src={SYMBOL_URL}
                alt="Symbol"
                className="w-10 h-10 object-contain" />
              
              <span className="text-white font-satoshi font-bold text-2xl tracking-tight">
                Tyckli
              </span>
            </div>
          </div>
          <h4 className="text-white font-satoshi font-bold mb-1">
            Opción 1 — Principal
          </h4>
          <p className="text-white/50 text-xs font-inter">
            Símbolo + Wordmark alineados horizontalmente.
          </p>
        </motion.div>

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
            delay: 0.1
          }}
          className="bg-tyckli-dark rounded-2xl p-6 border border-white/5">
          
          <div className="flex items-center justify-center h-28 mb-4 bg-tyckli-black rounded-xl">
            <div className="flex flex-col items-center">
              <span className="text-white font-satoshi font-bold text-2xl tracking-tight leading-none">
                Tyckli
              </span>
              <img
                src={SYMBOL_URL}
                alt="Symbol"
                className="w-6 h-6 object-contain mt-2" />
              
            </div>
          </div>
          <h4 className="text-white font-satoshi font-bold mb-1">
            Opción 2 — Compacto
          </h4>
          <p className="text-white/50 text-xs font-inter">
            Wordmark con símbolo pequeño debajo.
          </p>
        </motion.div>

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
          className="bg-tyckli-dark rounded-2xl p-6 border border-white/5">
          
          <div className="flex items-center justify-center h-28 mb-4 bg-tyckli-black rounded-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,45,141,0.08)_0%,transparent_70%)]"></div>
            <img
              src={SYMBOL_URL}
              alt="Symbol"
              className="w-14 h-14 object-contain relative z-10" />
            
          </div>
          <h4 className="text-white font-satoshi font-bold mb-1">
            Opción 3 — Producto / UI
          </h4>
          <p className="text-white/50 text-xs font-inter">
            Solo símbolo. El cubo fucsia = interacción.
          </p>
        </motion.div>
      </div>

      {/* Rules */}
      <div className="bg-tyckli-fucsia/10 border border-tyckli-fucsia/20 rounded-xl p-6">
        <h4 className="text-tyckli-fucsia font-satoshi font-bold mb-4 flex items-center gap-2">
          <span className="w-2 h-2 bg-tyckli-fucsia rounded-full"></span> Reglas
          Clave
        </h4>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm font-inter text-white/80">
          <li className="bg-tyckli-black/50 p-3 rounded-lg">
            El símbolo SIEMPRE debe respetar proporción.
          </li>
          <li className="bg-tyckli-black/50 p-3 rounded-lg">
            No agrandar el QR interno demasiado.
          </li>
          <li className="bg-tyckli-black/50 p-3 rounded-lg border-l-2 border-tyckli-fucsia">
            El cubo fucsia siempre visible.
          </li>
        </ul>
      </div>
    </SectionWrapper>);

}