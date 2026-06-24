import { UserCheck, BadgeCheck, Repeat, HeartHandshake } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const items = [
  {
    icon: UserCheck,
    title: "Asesoría personalizada",
    text: "Atención cercana y a la medida de cada cliente.",
  },
  {
    icon: BadgeCheck,
    title: "Propiedades seleccionadas",
    text: "Oportunidades evaluadas y verificadas para ti.",
  },
  {
    icon: Repeat,
    title: "Compra, venta y alquiler",
    text: "Una solución integral para cada operación.",
  },
  {
    icon: HeartHandshake,
    title: "Acompañamiento inmobiliario",
    text: "Te guiamos en cada etapa hasta el cierre.",
  },
];

export function Trust() {
  return (
    <section className="relative z-10 -mt-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)] sm:grid-cols-2 lg:grid-cols-4 lg:p-6">
          {items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 90}
              className="flex items-start gap-4 rounded-xl p-4 transition-colors hover:bg-secondary"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-gold">
                <item.icon className="size-6" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold text-foreground">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
