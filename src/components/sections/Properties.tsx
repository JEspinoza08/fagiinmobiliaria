import { MapPin, Ruler, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { waLink, waMessages } from "@/lib/site";
import propTerreno from "@/assets/prop-terreno.jpg";
import propCasa from "@/assets/prop-casa.jpg";
import propDepa from "@/assets/prop-depa.jpg";
import propLocal from "@/assets/prop-local.jpg";

interface Property {
  image: string;
  type: "Terreno" | "Casa" | "Departamento" | "Local";
  title: string;
  location: string;
  area: string;
  price: string;
}

const properties: Property[] = [
  {
    image: propTerreno,
    type: "Terreno",
    title: "Terreno en zona de expansión",
    location: "Trujillo, La Libertad",
    area: "300 m²",
    price: "Consultar precio",
  },
  {
    image: propCasa,
    type: "Casa",
    title: "Casa familiar",
    location: "Urb. residencial, Trujillo",
    area: "180 m²",
    price: "Consultar precio",
  },
  {
    image: propDepa,
    type: "Departamento",
    title: "Departamento moderno",
    location: "Zona céntrica, Trujillo",
    area: "95 m²",
    price: "Consultar precio",
  },
  {
    image: propLocal,
    type: "Local",
    title: "Local comercial",
    location: "Av. principal, Trujillo",
    area: "120 m²",
    price: "Consultar precio",
  },
];

export function Properties() {
  return (
    <section id="propiedades" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Catálogo
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground text-balance sm:text-4xl">
            Propiedades destacadas
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Una selección de oportunidades disponibles. Escríbenos para conocer disponibilidad y
            condiciones.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {properties.map((p, i) => (
            <Reveal
              key={p.title}
              delay={(i % 4) * 80}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card)]"
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  width={1000}
                  height={750}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[image:var(--gradient-gold)] px-3 py-1 text-xs font-semibold text-gold-foreground shadow-[var(--shadow-gold)]">
                  {p.type}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold text-foreground">{p.title}</h3>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="size-4 shrink-0 text-gold" /> {p.location}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Ruler className="size-4 shrink-0 text-gold" /> {p.area}
                </p>
                <p className="mt-4 font-display text-lg font-bold text-navy">{p.price}</p>
                <Button variant="whatsapp" className="mt-4 w-full" asChild>
                  <a
                    href={waLink(waMessages.propiedad(p.title))}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle /> Consultar por WhatsApp
                  </a>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
