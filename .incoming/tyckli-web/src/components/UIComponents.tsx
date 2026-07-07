import React, { useState, Component } from 'react';
import { SectionWrapper } from './SectionWrapper';
import { Star, Shield, Car } from 'lucide-react';
export function UIComponents() {
  const [isToggled, setIsToggled] = useState(true);
  return (
    <SectionWrapper number="07" title="Componentes UI">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Buttons */}
        <div className="bg-tyckli-dark p-8 rounded-3xl border border-white/5 space-y-8">
          <div>
            <h4 className="text-white/40 font-inter text-xs uppercase tracking-widest mb-6">
              Botones
            </h4>
            <div className="flex flex-wrap gap-4">
              <button className="bg-tyckli-fucsia hover:bg-tyckli-fucsia-glow text-white font-satoshi font-medium px-6 py-2.5 rounded-lg transition-colors shadow-[0_0_15px_rgba(255,45,141,0.3)]">
                Primario
              </button>
              <button className="bg-tyckli-black border border-white/20 hover:border-white/40 text-white font-satoshi font-medium px-6 py-2.5 rounded-lg transition-colors">
                Secundario
              </button>
              <button className="text-white/60 hover:text-white font-satoshi font-medium px-6 py-2.5 rounded-lg transition-colors">
                Fantasma
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-white/40 font-inter text-xs uppercase tracking-widest mb-6">
              Estados (Primario)
            </h4>
            <div className="flex flex-wrap gap-4">
              <button className="bg-tyckli-fucsia text-white font-satoshi text-sm px-4 py-2 rounded-lg">
                Default
              </button>
              <button className="bg-tyckli-fucsia-glow text-white font-satoshi text-sm px-4 py-2 rounded-lg shadow-[0_0_20px_rgba(255,77,166,0.5)]">
                Hover
              </button>
              <button className="bg-[#D91A70] text-white/90 font-satoshi text-sm px-4 py-2 rounded-lg scale-95">
                Active
              </button>
              <button className="bg-white/5 text-white/30 font-satoshi text-sm px-4 py-2 rounded-lg cursor-not-allowed border border-white/5">
                Disabled
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Inputs & Toggles */}
          <div className="bg-tyckli-dark p-8 rounded-3xl border border-white/5 space-y-8">
            <div>
              <h4 className="text-white/40 font-inter text-xs uppercase tracking-widest mb-6">
                Inputs
              </h4>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Placeholder"
                  className="w-full bg-tyckli-black border border-white/10 rounded-lg px-4 py-3 text-white font-inter text-sm focus:outline-none focus:border-tyckli-fucsia transition-colors" />
                
                <input
                  type="text"
                  defaultValue="Escribiendo..."
                  className="w-full bg-tyckli-black border border-tyckli-fucsia rounded-lg px-4 py-3 text-white font-inter text-sm focus:outline-none shadow-[0_0_0_2px_rgba(255,45,141,0.2)]" />
                
              </div>
            </div>

            <div>
              <h4 className="text-white/40 font-inter text-xs uppercase tracking-widest mb-6">
                Switch / Toggle
              </h4>
              <div className="flex gap-4">
                <button
                  onClick={() => setIsToggled(!isToggled)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out ${isToggled ? 'bg-tyckli-fucsia' : 'bg-white/20'}`}>
                  
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform duration-300 ease-in-out ${isToggled ? 'translate-x-6' : 'translate-x-0'}`} />
                  
                </button>
                <button className="w-12 h-6 rounded-full p-1 bg-white/5 border border-white/10 cursor-not-allowed">
                  <div className="w-4 h-4 rounded-full bg-white/30" />
                </button>
              </div>
            </div>
          </div>

          {/* Chips */}
          <div className="bg-tyckli-dark p-8 rounded-3xl border border-white/5">
            <h4 className="text-white/40 font-inter text-xs uppercase tracking-widest mb-6">
              Chips / Tags
            </h4>
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-tyckli-fucsia/10 text-tyckli-fucsia border border-tyckli-fucsia/20 text-xs font-satoshi font-medium">
                <Star className="w-3.5 h-3.5" /> VIP
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 text-white border border-white/10 text-xs font-satoshi font-medium">
                <Shield className="w-3.5 h-3.5" /> General
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-tyckli-blue/10 text-tyckli-blue border border-tyckli-blue/20 text-xs font-satoshi font-medium">
                <Shield className="w-3.5 h-3.5" /> Staff
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-tyckli-purple/10 text-tyckli-purple border border-tyckli-purple/20 text-xs font-satoshi font-medium">
                <Car className="w-3.5 h-3.5" /> Parking
              </span>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>);

}