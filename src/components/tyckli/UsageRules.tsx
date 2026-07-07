import React from 'react';
import { SectionWrapper } from './SectionWrapper';
import { CheckCircle2, XCircle } from 'lucide-react';
export function UsageRules() {
  return (
    <SectionWrapper number="08" title="Usos y Aplicaciones">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* DOs */}
        <div className="bg-tyckli-dark/50 rounded-3xl p-8 border border-tyckli-green/20">
          <h4 className="text-tyckli-green font-satoshi font-bold mb-6 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" /> Usos Correctos
          </h4>
          <ul className="space-y-4 text-white/80 font-inter text-sm">
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-tyckli-green mt-1.5 shrink-0" />
              <p>
                Usar el símbolo completo sobre fondos oscuros para el App Icon.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-tyckli-green mt-1.5 shrink-0" />
              <p>
                Favicon: usar versión simplificada, reduciendo el detalle del
                QR.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-tyckli-green mt-1.5 shrink-0" />
              <p>
                Animar el cubo fucsia para indicar interacción o escaneo
                exitoso.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-tyckli-green mt-1.5 shrink-0" />
              <p>
                Mantener el área de protección alrededor del logo (equivalente a
                la medida de la 'x').
              </p>
            </li>
          </ul>
        </div>

        {/* DONTs */}
        <div className="bg-tyckli-dark/50 rounded-3xl p-8 border border-tyckli-red/20">
          <h4 className="text-tyckli-red font-satoshi font-bold mb-6 flex items-center gap-2">
            <XCircle className="w-5 h-5" /> Usos Incorrectos
          </h4>
          <ul className="space-y-4 text-white/80 font-inter text-sm">
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-tyckli-red mt-1.5 shrink-0" />
              <p>NO usar un código QR literal y complejo dentro del símbolo.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-tyckli-red mt-1.5 shrink-0" />
              <p>NO usar iconos genéricos de tickets de cine o teatro.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-tyckli-red mt-1.5 shrink-0" />
              <p>NO cambiar los colores oficiales de la marca.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-tyckli-red mt-1.5 shrink-0" />
              <p>NO deformar, estirar o aplastar el símbolo.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-tyckli-red mt-1.5 shrink-0" />
              <p>
                NO quitar el cubo fucsia, es parte esencial de la identidad.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </SectionWrapper>);

}