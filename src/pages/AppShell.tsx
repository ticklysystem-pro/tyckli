import React from 'react';
import { CalendarPlus, CreditCard, Palette, Settings, Ticket, Wand2 } from 'lucide-react';

const setupItems = [
  { icon: Settings, title: 'Configuracion general', text: 'Empresa, marca, facturacion, pasarelas y webhooks.' },
  { icon: CalendarPlus, title: 'Eventos', text: 'Crea eventos desde cero o desde plantillas guiadas.' },
  { icon: Ticket, title: 'Tickets y e-cards', text: 'Disena entradas, QR, cortesias y reglas de acceso.' },
  { icon: Palette, title: 'Marca por evento', text: 'Heredar la marca general o ajustar colores e imagenes.' },
  { icon: CreditCard, title: 'Pagos', text: 'Tyckli gateway, Wompi, Stripe, PayPal o API propia.' },
  { icon: Wand2, title: 'Command assistant', text: 'Chat, voz y WhatsApp para convertir instrucciones en acciones.' },
];

export function AppShell() {
  return (
    <div className="min-h-screen bg-platform-bg text-platform-text font-inter">
      <header className="border-b border-platform-border bg-platform-card/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <img src="/Tyckli_logo_White-Photoroom.png" alt="Tyckli" className="h-8 w-auto" />
          <nav className="hidden items-center gap-6 text-sm text-platform-text-secondary md:flex">
            <a href="/command" className="hover:text-platform-violet">Command</a>
            <a href="/e/latido-y-huella" className="hover:text-platform-violet">Demo evento</a>
            <a href="/brand" className="hover:text-platform-violet">Brand</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <section className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-platform-violet">Etapa 1</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Panel SaaS de Tyckli
          </h1>
          <p className="mt-4 max-w-2xl text-platform-text-secondary">
            Esta es la entrada inicial del producto. Aqui conectaremos configuracion general de empresa,
            eventos, tickets, e-cards, pagos y el asistente por comandos.
          </p>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {setupItems.map((item) => (
            <article key={item.title} className="rounded-card border border-platform-border bg-platform-card p-5">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-btn bg-platform-violet/10 text-platform-violet">
                <item.icon className="h-5 w-5" />
              </div>
              <h2 className="mb-2 text-lg font-semibold">{item.title}</h2>
              <p className="text-sm leading-6 text-platform-text-secondary">{item.text}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
