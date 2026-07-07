import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Users, Ticket, DollarSign } from 'lucide-react';
export function DashboardPreview() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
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
            className="text-3xl md:text-5xl font-satoshi font-bold text-platform-text mb-6">
            
            Todo el control en un solo lugar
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
            className="text-platform-text-secondary font-inter text-lg">
            
            El Organizer Dashboard te da visibilidad total. Monitorea ventas,
            aforos y rendimiento del staff en tiempo real.
          </motion.p>
        </div>

        <motion.div
          initial={{
            opacity: 0,
            y: 40
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.8
          }}
          className="relative mx-auto max-w-5xl">
          
          {/* Glow effect behind dashboard */}
          <div className="absolute -inset-4 bg-platform-violet/20 blur-[80px] rounded-full opacity-50"></div>

          {/* Dashboard UI Mockup */}
          <div className="relative bg-platform-bg border border-platform-border rounded-xl shadow-2xl overflow-hidden flex flex-col">
            {/* Topbar */}
            <div className="h-14 border-b border-platform-border flex items-center justify-between px-6 bg-platform-card">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded bg-platform-violet/20 flex items-center justify-center">
                  <BarChart3 className="w-4 h-4 text-platform-violet" />
                </div>
                <span className="font-satoshi font-bold text-platform-text">
                  Summer Fest 2025
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-platform-success animate-pulse"></div>
                <span className="text-platform-text-secondary text-sm font-inter">
                  En vivo
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-4 gap-6 bg-platform-bg">
              {/* Stats Row */}
              <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                {
                  label: 'Ingresos Totales',
                  value: '$45,200',
                  icon: DollarSign,
                  color: 'text-platform-success'
                },
                {
                  label: 'Entradas Vendidas',
                  value: '1,204',
                  icon: Ticket,
                  color: 'text-platform-violet'
                },
                {
                  label: 'Accesos Validados',
                  value: '842',
                  icon: Users,
                  color: 'text-platform-text'
                },
                {
                  label: 'Upsells en Puerta',
                  value: '$3,450',
                  icon: TrendingUp,
                  color: 'text-platform-warning'
                }].
                map((stat, i) =>
                <div
                  key={i}
                  className="bg-platform-card border border-platform-border rounded-card p-4">
                  
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-platform-text-secondary text-xs font-inter uppercase tracking-wider">
                        {stat.label}
                      </span>
                      <stat.icon className={`w-4 h-4 ${stat.color}`} />
                    </div>
                    <span className="text-2xl font-satoshi font-bold text-platform-text">
                      {stat.value}
                    </span>
                  </div>
                )}
              </div>

              {/* Main Chart Area */}
              <div className="md:col-span-3 bg-platform-card border border-platform-border rounded-card p-6 min-h-[300px] flex flex-col">
                <h3 className="text-platform-text font-satoshi font-bold mb-6">
                  Flujo de Acceso (Últimas 2 hrs)
                </h3>
                <div className="flex-1 flex items-end gap-2">
                  {/* Fake bar chart */}
                  {[
                  40, 60, 45, 80, 100, 85, 60, 40, 30, 50, 70, 90, 100, 80,
                  60, 40].
                  map((height, i) =>
                  <div
                    key={i}
                    className="flex-1 bg-platform-violet/20 rounded-t-sm relative group">
                    
                      <div
                      className="absolute bottom-0 left-0 right-0 bg-platform-violet rounded-t-sm transition-all duration-500"
                      style={{
                        height: `${height}%`
                      }}>
                    </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Side Panel */}
              <div className="md:col-span-1 flex flex-col gap-4">
                <div className="bg-platform-card border border-platform-border rounded-card p-5 flex-1">
                  <h3 className="text-platform-text font-satoshi font-bold mb-4 text-sm">
                    Staff Activo
                  </h3>
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) =>
                    <div key={i} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-platform-border"></div>
                        <div>
                          <div className="h-3 w-20 bg-platform-text-secondary/50 rounded mb-1"></div>
                          <div className="h-2 w-12 bg-platform-success/50 rounded"></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

}
// Need to import TrendingUp for the stats array above
import { TrendingUp } from 'lucide-react';