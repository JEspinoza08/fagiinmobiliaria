import { TrendingUp, MapPinned, ClipboardCheck, ScanSearch, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { waLink, waMessages } from "@/lib/site";

const benefits = [
  { icon: MapPinned, text: "Zonas con crecimiento urbano" },
  { icon: ClipboardCheck, text: "Asesoría antes de invertir" },
  { icon: ScanSearch, text: "Evaluación de oportunidades" },
  { icon: UserCog, text: "Atención personalizada" },
];

export function Investment() {
  return (
    <section
      id="inversion"
      className="relative overflow-hidden bg-[image:var(--gradient-navy)] px-4 py-24 text-primary-foreground sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-soft">
            <TrendingUp className="size-4" /> Inversión inmobiliaria
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white text-balance sm:text-4xl">
            Invierte hoy en oportunidades con proyección
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/80">
            Te ayudamos a identificar propiedades con potencial de crecimiento, terrenos
            estratégicos y espacios ideales para construir patrimonio.
          </p>
          <div className="mt-8">
            <Button variant="gold" size="xl" asChild>
              <a href={waLink(waMessages.invertir)} target="_blank" rel="noopener noreferrer">
                Quiero invertir
              </a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={120} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {benefits.map((b) => (
            <div
              key={b.text}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:border-gold/40"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-[image:var(--gradient-gold)] text-gold-foreground">
                <b.icon className="size-6" />
              </span>
              <p className="mt-4 font-semibold text-white">{b.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
