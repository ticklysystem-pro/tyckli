import React from 'react';
import { SectionWrapper } from './SectionWrapper';
import {
  CalendarDays,
  Ticket,
  ScanLine,
  Users,
  FileText,
  Settings,
  Lock,
  CheckCircle,
  Clock,
  Star,
  Car,
  Coffee,
  Filter,
  Calendar,
  Bell,
  User,
  MapPin,
  MoreHorizontal } from
'lucide-react';
const iconsList = [
{
  icon: CalendarDays,
  label: 'Eventos'
},
{
  icon: Ticket,
  label: 'Entradas'
},
{
  icon: ScanLine,
  label: 'Scanner'
},
{
  icon: Users,
  label: 'Asistentes'
},
{
  icon: FileText,
  label: 'Reportes'
},
{
  icon: Settings,
  label: 'Ajustes'
},
{
  icon: Lock,
  label: 'Acceso'
},
{
  icon: CheckCircle,
  label: 'Validado',
  color: 'text-tyckli-green'
},
{
  icon: Clock,
  label: 'Pendiente'
},
{
  icon: Star,
  label: 'VIP',
  color: 'text-tyckli-fucsia'
},
{
  icon: Car,
  label: 'Parking'
},
{
  icon: Coffee,
  label: 'Comida'
},
{
  icon: Filter,
  label: 'Filtros'
},
{
  icon: Calendar,
  label: 'Calendario'
},
{
  icon: Bell,
  label: 'Notificaciones'
},
{
  icon: User,
  label: 'Usuarios'
},
{
  icon: MapPin,
  label: 'Ubicación'
},
{
  icon: MoreHorizontal,
  label: 'Más'
}];

export function IconographySection() {
  return (
    <SectionWrapper number="06" title="Iconografía">
      <div className="mb-12">
        <p className="text-white/60 font-inter max-w-2xl text-lg">
          El lenguaje visual de Tyckli se basa en{' '}
          <span className="text-white font-medium">
            bloques, módulos, puntos y grid
          </span>
          . Una abstracción del código QR llevada a la interfaz.
        </p>
      </div>

      <div className="bg-tyckli-dark border border-white/5 rounded-3xl p-8 md:p-12 relative overflow-hidden">
        {/* Decorative Grid Background */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#FF2D8D 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }}>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-y-12 gap-x-6 relative z-10">
          {iconsList.map((item, idx) =>
          <div key={idx} className="flex flex-col items-center gap-3 group">
              <div className="w-14 h-14 rounded-xl bg-tyckli-black border border-white/10 flex items-center justify-center group-hover:border-tyckli-fucsia/50 group-hover:bg-tyckli-fucsia/5 transition-all duration-300">
                <item.icon
                className={`w-6 h-6 ${item.color || 'text-white'} group-hover:scale-110 transition-transform duration-300`}
                strokeWidth={1.5} />
              
              </div>
              <span className="text-white/60 font-inter text-xs">
                {item.label}
              </span>
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>);

}