import React from 'react';
import { SectionWrapper } from './SectionWrapper';
export function TypographySection() {
  return (
    <SectionWrapper number="05" title="Tipografía">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Primary Font */}
        <div className="lg:col-span-7 space-y-8">
          <div className="bg-tyckli-dark rounded-3xl p-8 border border-white/5">
            <div className="flex items-end gap-6 mb-8 border-b border-white/10 pb-8">
              <span className="text-8xl font-satoshi font-bold text-white leading-none">
                Aa
              </span>
              <div>
                <h3 className="text-3xl font-satoshi font-bold text-white">
                  Satoshi
                </h3>
                <p className="text-white/60 font-inter text-sm">
                  Familia tipográfica principal. Moderna, tecnológica y legible.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-3 items-center gap-4 border-b border-white/5 pb-4">
                <span className="text-white/40 font-inter text-xs uppercase">
                  Heading 1
                </span>
                <span className="text-white font-satoshi font-bold text-[32px] leading-[120%] col-span-2">
                  Satoshi Bold 32px
                </span>
              </div>
              <div className="grid grid-cols-3 items-center gap-4 border-b border-white/5 pb-4">
                <span className="text-white/40 font-inter text-xs uppercase">
                  Heading 2
                </span>
                <span className="text-white font-satoshi font-bold text-[24px] leading-[120%] col-span-2">
                  Satoshi Bold 24px
                </span>
              </div>
              <div className="grid grid-cols-3 items-center gap-4 border-b border-white/5 pb-4">
                <span className="text-white/40 font-inter text-xs uppercase">
                  Heading 3
                </span>
                <span className="text-white font-satoshi font-medium text-[20px] leading-[120%] col-span-2">
                  Satoshi Medium 20px
                </span>
              </div>
              <div className="grid grid-cols-3 items-center gap-4 border-b border-white/5 pb-4">
                <span className="text-white/40 font-inter text-xs uppercase">
                  Body Large
                </span>
                <span className="text-white font-satoshi font-normal text-[16px] leading-[150%] col-span-2">
                  Satoshi Regular 16px
                </span>
              </div>
              <div className="grid grid-cols-3 items-center gap-4 border-b border-white/5 pb-4">
                <span className="text-white/40 font-inter text-xs uppercase">
                  Body Medium
                </span>
                <span className="text-white font-satoshi font-normal text-[14px] leading-[150%] col-span-2">
                  Satoshi Regular 14px
                </span>
              </div>
              <div className="grid grid-cols-3 items-center gap-4">
                <span className="text-white/40 font-inter text-xs uppercase">
                  Caption
                </span>
                <span className="text-white font-satoshi font-normal text-[12px] leading-[150%] col-span-2">
                  Satoshi Regular 12px
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Font & Rules */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-tyckli-dark rounded-3xl p-8 border border-white/5">
            <div className="flex items-end gap-4 mb-6">
              <span className="text-5xl font-inter font-medium text-white leading-none">
                Aa
              </span>
              <div>
                <h3 className="text-xl font-inter font-medium text-white">
                  Inter
                </h3>
                <p className="text-white/60 font-inter text-xs">
                  Tipografía secundaria (Sistema)
                </p>
              </div>
            </div>
            <div className="font-inter text-white/40 text-sm break-all leading-relaxed tracking-widest">
              A B C D E F G H I J K L M N O P Q R S T U V W X Y Z<br />
              <br />
              a b c d e f g h i j k l m n o p q r s t u v w x y z<br />
              <br />
              0 1 2 3 4 5 6 7 8 9<br />
              <br />! @ # $ % ^ & * ( ) _ + - = &lt; &gt; ?
            </div>
          </div>

          <div className="bg-tyckli-fucsia/5 border border-tyckli-fucsia/20 rounded-2xl p-6">
            <h4 className="text-tyckli-fucsia font-satoshi font-bold mb-2">
              Regla de Oro
            </h4>
            <p className="text-white/80 font-inter text-sm">
              <span className="text-tyckli-red font-bold">NO</span> usar fuentes
              genéricas tipo Arial. Siempre mantener un look tech, limpio y
              ligeramente geométrico.
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>);

}