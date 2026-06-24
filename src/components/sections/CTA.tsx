import { MessageCircle, CalendarClock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { waLink, waMessages } from "@/lib/site";

export function CTA() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="relative overflow-hidden rounded-3xl bg-[image:var(--gradient-navy)] px-6 py-16 text-center text-primary-foreground sm:px-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-gold/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-60 w-60 rounded-full bg-gold/15 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold text-white text-balance sm:text-4xl">
              ¿Buscas comprar, vender o alquilar una propiedad?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              Conversemos y encuentra la mejor oportunidad inmobiliaria para ti.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button variant="whatsapp" size="xl" asChild>
                <a href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle /> Escribir por WhatsApp
                </a>
              </Button>
              <Button variant="gold" size="xl" asChild>
                <a href={waLink(waMessages.asesoria)} target="_blank" rel="noopener noreferrer">
                  <CalendarClock /> Agendar asesoría
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
