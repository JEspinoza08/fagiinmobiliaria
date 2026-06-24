import { Check, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { waLink, waMessages } from "@/lib/site";
import about from "@/assets/about.jpg";

const points = [
  "Atención cercana y transparente",
  "Procesos seguros y profesionales",
  "Experiencia en familias, inversionistas y empresas",
];

export function About() {
  return (
    <section id="nosotros" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative order-2 lg:order-1">
          <div className="absolute -left-4 -top-4 h-24 w-24 rounded-2xl bg-gold/20" />
          <div className="absolute -bottom-4 -right-4 h-28 w-28 rounded-2xl bg-navy/10" />
          <img
            src={about}
            alt="Asesores inmobiliarios de FAGI"
            loading="lazy"
            width={1200}
            height={1400}
            className="relative aspect-[4/5] w-full rounded-2xl object-cover shadow-[var(--shadow-card)]"
          />
        </Reveal>

        <Reveal delay={120} className="order-1 lg:order-2">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Sobre nosotros
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground text-balance sm:text-4xl">
            Tu aliado inmobiliario de confianza
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            En FAGI Inmobiliaria ayudamos a familias, inversionistas y empresas a encontrar
            oportunidades inmobiliarias seguras y rentables. Nuestro compromiso es brindar una
            atención cercana, transparente y profesional durante cada etapa del proceso.
          </p>
          <ul className="mt-7 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-foreground">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gold text-gold-foreground">
                  <Check className="size-4" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button variant="navy" size="lg" asChild>
              <a href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer">
                <MessageCircle /> Conversar con un asesor
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
