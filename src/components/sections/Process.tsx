import { MessageSquare, ListChecks, CalendarCheck, Handshake } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const steps = [
  {
    icon: MessageSquare,
    title: "Nos cuentas qué propiedad buscas",
    text: "Escuchamos tus necesidades, presupuesto y objetivos.",
  },
  {
    icon: ListChecks,
    title: "Te presentamos opciones",
    text: "Seleccionamos propiedades que se ajustan a tu perfil.",
  },
  {
    icon: CalendarCheck,
    title: "Coordinamos visita o asesoría",
    text: "Agendamos una visita o reunión para resolver tus dudas.",
  },
  {
    icon: Handshake,
    title: "Te acompañamos hasta el cierre",
    text: "Gestionamos cada detalle para una operación segura.",
  },
];

export function Process() {
  return (
    <section className="bg-secondary px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Cómo trabajamos
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground text-balance sm:text-4xl">
            Un proceso simple y transparente
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 90}
              className="relative rounded-2xl border border-border bg-card p-7 shadow-[var(--shadow-soft)]"
            >
              <span className="absolute right-5 top-4 font-display text-5xl font-bold text-gold/15">
                {i + 1}
              </span>
              <span className="grid size-14 place-items-center rounded-xl bg-navy text-gold">
                <s.icon className="size-7" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
