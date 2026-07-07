import React from 'react';
import { SectionWrapper } from './SectionWrapper';
export function LogoIdentity() {
  return (
    <SectionWrapper number="02" title="Logo Principal">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Dark Background Logo */}
        <div className="flex flex-col gap-4">
          <div className="bg-tyckli-black border border-white/10 rounded-2xl p-12 flex items-center justify-center min-h-[300px] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <img
              src="/Tyckli_logo_White-Photoroom.png"
              alt="Tyckli Logo on Dark"
              className="w-full max-w-[280px] relative z-10" />
            
          </div>
          <div className="bg-tyckli-dark p-6 rounded-xl border border-white/5">
            <h4 className="text-white font-satoshi font-bold mb-2">
              Uso Principal (Fondo Oscuro)
            </h4>
            <ul className="text-white/60 font-inter text-sm space-y-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-tyckli-fucsia"></span>{' '}
                Letra clara sobre fondo oscuro
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-tyckli-fucsia"></span>{' '}
                Acento fucsia activo
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-tyckli-fucsia"></span>{' '}
                Ideal para Landing, Presentaciones, Dashboard
              </li>
            </ul>
          </div>
        </div>

        {/* Light Background Logo */}
        <div className="flex flex-col gap-4">
          <div className="bg-white rounded-2xl p-12 flex items-center justify-center min-h-[300px] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <img
              src="/Tyckli_logo_black-Photoroom.png"
              alt="Tyckli Logo on Light"
              className="w-full max-w-[280px] relative z-10" />
            
          </div>
          <div className="bg-tyckli-dark p-6 rounded-xl border border-white/5">
            <h4 className="text-white font-satoshi font-bold mb-2">
              Uso Secundario (Fondo Claro)
            </h4>
            <ul className="text-white/60 font-inter text-sm space-y-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-tyckli-fucsia"></span>{' '}
                Letra oscura sobre fondo claro
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-tyckli-fucsia"></span>{' '}
                Mantiene el acento fucsia
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-tyckli-fucsia"></span>{' '}
                Para documentos impresos o integraciones claras
              </li>
            </ul>
          </div>
        </div>
      </div>
    </SectionWrapper>);

}