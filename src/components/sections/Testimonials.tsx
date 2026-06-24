import { Star, Quote } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const testimonials = [
  {
    name: "María Fernández",
    role: "Compró su primera casa",
    text: "El acompañamiento de FAGI fue excepcional. Me explicaron cada paso y encontré la casa perfecta para mi familia sin complicaciones.",
  },
  {
    name: "Carlos Rodríguez",
    role: "Inversionista",
    text: "Invertí en un terreno que ellos recomendaron por su proyección. Asesoría seria, transparente y con resultados. Totalmente recomendados.",
  },
  {
    name: "Lucía Vargas",
    role: "Vendió su departamento",
    text: "Vendieron mi departamento en tiempo récord y al precio que esperaba. Profesionales, atentos y siempre disponibles para resolver dudas.",
  },
];

export function Testimonials() {
  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Testimonios
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground text-balance sm:text-4xl">
            Clientes que confiaron en nosotros
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 110}
              className="relative flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[var(--shadow-soft)]"
            >
              <Quote className="size-9 text-gold/30" />
              <p className="mt-4 flex-1 leading-relaxed text-foreground">{t.text}</p>
              <div className="mt-6 flex items-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="size-4 fill-current" />
                ))}
              </div>
              <div className="mt-4 border-t border-border pt-4">
                <p className="font-display font-bold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
