import React from 'react';
import { SectionWrapper } from './SectionWrapper';
import { motion } from 'framer-motion';
import { Toaster, toast } from 'sonner';
import { Copy } from 'lucide-react';
const colors = {
  base: [
  {
    name: 'Negro Profundo',
    hex: '#0D0D0D',
    text: 'white'
  },
  {
    name: 'Gris Oscuro',
    hex: '#1A1A1A',
    text: 'white'
  },
  {
    name: 'Blanco',
    hex: '#FFFFFF',
    text: 'black',
    border: true
  }],

  accent: [
  {
    name: 'Fucsia Base',
    hex: '#FF2D8D',
    text: 'white',
    glow: true
  },
  {
    name: 'Glow',
    hex: '#FF4DA6',
    text: 'white'
  },
  {
    name: 'Light',
    hex: '#FF7ABF',
    text: 'black'
  }],

  secondary: [
  {
    name: 'Azul Eléctrico',
    hex: '#3B82F6',
    text: 'white'
  },
  {
    name: 'Violeta',
    hex: '#7C3AED',
    text: 'white'
  },
  {
    name: 'Success',
    hex: '#22C55E',
    text: 'white'
  },
  {
    name: 'Error',
    hex: '#EF4444',
    text: 'white'
  }]

};
export function ColorPalette() {
  const copyToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    toast.success(`Copiado: ${hex}`, {
      style: {
        background: '#1A1A1A',
        color: '#fff',
        border: '1px solid #333'
      }
    });
  };
  const ColorBlock = ({ color, idx }: {color: any;idx: number;}) =>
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
      delay: idx * 0.05
    }}
    onClick={() => copyToClipboard(color.hex)}
    className="group cursor-pointer flex flex-col gap-3">
    
      <div
      className={`h-32 rounded-2xl w-full relative overflow-hidden transition-transform duration-300 group-hover:scale-[1.02] ${color.border ? 'border border-white/10' : ''}`}
      style={{
        backgroundColor: color.hex,
        boxShadow: color.glow ? `0 0 20px ${color.hex}40` : 'none'
      }}>
      
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
          <Copy
          className={`w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity ${color.text === 'white' ? 'text-white' : 'text-black'}`} />
        
        </div>
      </div>
      <div>
        <h5 className="font-satoshi font-bold text-white text-sm">
          {color.name}
        </h5>
        <p className="font-inter text-white/50 text-xs uppercase tracking-wider">
          {color.hex}
        </p>
      </div>
    </motion.div>;

  return (
    <SectionWrapper number="04" title="Colores Oficiales">
      <Toaster position="bottom-right" />

      <div className="space-y-12">
        <div>
          <h4 className="text-white/60 font-inter text-sm uppercase tracking-widest mb-6">
            Base
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {colors.base.map((color, idx) =>
            <ColorBlock key={color.hex} color={color} idx={idx} />
            )}
          </div>
        </div>

        <div>
          <h4 className="text-tyckli-fucsia font-inter text-sm uppercase tracking-widest mb-6 flex items-center gap-2">
            Acento (Marca){' '}
            <span className="text-white/40 text-xs normal-case tracking-normal">
              - Tecnológico (CLAVE)
            </span>
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {colors.accent.map((color, idx) =>
            <ColorBlock key={color.hex} color={color} idx={idx} />
            )}
          </div>
        </div>

        <div>
          <h4 className="text-white/60 font-inter text-sm uppercase tracking-widest mb-6">
            Secundario (Opcional)
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {colors.secondary.map((color, idx) =>
            <ColorBlock key={color.hex} color={color} idx={idx} />
            )}
          </div>
        </div>

        <motion.div
          initial={{
            opacity: 0,
            scaleX: 0.9
          }}
          whileInView={{
            opacity: 1,
            scaleX: 1
          }}
          viewport={{
            once: true
          }}
          className="pt-8">
          
          <h4 className="text-white/60 font-inter text-sm uppercase tracking-widest mb-4">
            Degradado de Marca
          </h4>
          <div className="h-16 w-full rounded-2xl bg-brand-gradient"></div>
        </motion.div>
      </div>
    </SectionWrapper>);

}