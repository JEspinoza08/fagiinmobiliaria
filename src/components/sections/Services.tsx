import {
  Home,
  Tag,
  KeyRound,
  Briefcase,
  TrendingUp,
  Building2,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface Service {
  icon: LucideIcon;
  title: string;
  text: string;
}

const services: Service[] = [
  {
    icon: Home,
    title: "Compra de inmuebles",
    text: "Te ayudamos a encontrar la propiedad ideal según tu presupuesto y objetivos.",
  },
  {
    icon: Tag,
    title: "Venta de propiedades",
    text: "Posicionamos y vendemos tu inmueble al mejor valor del mercado.",
  },
  {
    icon: KeyRound,
    title: "Alquiler de inmuebles",
    text: "Gestionamos alquileres seguros para propietarios e inquilinos.",
  },
  {
    icon: Briefcase,
    title: "Asesoría inmobiliaria",
    text: "Orientación profesional para tomar decisiones informadas y seguras.",
  },
  {
    icon: TrendingUp,
    title: "Inversión en terrenos",
    text: "Identificamos terrenos estratégicos con proyección de crecimiento.",
  },
  {
    icon: Building2,
    title: "Propiedades comerciales",
    text: "Locales y espacios ideales para hacer crecer tu negocio.",
  },
];

export function Services() {
  return (
    <section id="servicios" className="bg-secondary px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Servicios
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground text-balance sm:text-4xl">
            Soluciones inmobiliarias completas
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Acompañamiento profesional en cada operación, con la confianza que tu patrimonio merece.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal
              key={s.title}
              delay={(i % 3) * 90}
              className="group rounded-2xl border border-border bg-card p-7 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[var(--shadow-card)]"
            >
              <span className="grid size-14 place-items-center rounded-xl bg-navy text-gold transition-colors group-hover:bg-[image:var(--gradient-gold)] group-hover:text-gold-foreground">
                <s.icon className="size-7" />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold text-foreground">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
