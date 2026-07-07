import React from 'react';
import { Mic, MessageSquareText, Send, ShieldCheck } from 'lucide-react';

const examples = [
  'Crea un evento para 300 personas en Miami el 15 de agosto.',
  'Pon la entrada general a 40 dolares y VIP a 120.',
  'Genera 20 cortesias y enviame una vista previa.',
  'Muestrame las ventas de hoy.',
];

export function CommandCenter() {
  return (
    <div className="min-h-screen bg-platform-bg text-platform-text font-inter">
      <main className="mx-auto grid min-h-screen max-w-6xl gap-8 px-6 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <section>
          <a href="/app" className="mb-8 inline-flex text-sm font-semibold text-platform-violet hover:text-platform-violet-soft">
            Volver al panel
          </a>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-platform-violet">Command assistant</p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            Crea y opera eventos hablando o escribiendo.
          </h1>
          <p className="mt-5 text-platform-text-secondary">
            Este centro convertira chat, voz y WhatsApp en acciones estructuradas: crear eventos,
            cambiar precios, emitir e-cards, publicar paginas y revisar ventas.
          </p>

          <div className="mt-8 grid gap-3">
            <div className="flex items-start gap-3 rounded-card border border-platform-border bg-platform-card p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 text-platform-success" />
              <p className="text-sm text-platform-text-secondary">
                Acciones sensibles como publicar, cambiar precios o enviar tickets masivos siempre pediran confirmacion.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-card border border-platform-border bg-platform-card p-5 shadow-[0_0_60px_rgba(255,45,141,0.08)]">
          <div className="mb-5 flex items-center justify-between border-b border-platform-border pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-btn bg-platform-violet/10 text-platform-violet">
                <MessageSquareText className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-semibold">Nuevo comando</h2>
                <p className="text-xs text-platform-text-secondary">Prototipo visual de Etapa 1</p>
              </div>
            </div>
            <button className="flex h-10 w-10 items-center justify-center rounded-btn border border-platform-border text-platform-text-secondary hover:text-platform-violet" aria-label="Grabar comando de voz">
              <Mic className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-3">
            {examples.map((example) => (
              <button key={example} className="w-full rounded-btn border border-platform-border bg-white/[0.02] px-4 py-3 text-left text-sm text-platform-text-secondary hover:border-platform-violet hover:text-white">
                {example}
              </button>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-3 rounded-btn border border-platform-border bg-platform-bg p-2">
            <input
              className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-platform-text-secondary"
              placeholder="Escribe una instruccion para Tyckli..."
            />
            <button className="flex h-10 w-10 items-center justify-center rounded-btn bg-platform-violet text-white hover:bg-platform-violet-soft" aria-label="Enviar comando">
              <Send className="h-4 w-4" />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
