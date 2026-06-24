import { MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { site, waLink, waMessages } from "@/lib/site";
import hero from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <img
        src={hero}
        alt="Casa moderna de lujo al atardecer"
        className="absolute inset-0 h-full w-full object-cover"
        width={1920}
        height={1280}
      />
      {/* Overlay oscuro con degradado para legibilidad */}
      <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold-soft backdrop-blur-sm">
            <MapPin className="size-3.5" /> {site.location}
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-white text-balance sm:text-5xl lg:text-6xl">
            Encuentra la propiedad ideal para{" "}
            <span className="text-gold">vivir, invertir o crecer</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            En FAGI Inmobiliaria te acompañamos en la compra, venta y alquiler de propiedades con
            asesoría personalizada y oportunidades inmobiliarias seleccionadas.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button variant="gold" size="xl" asChild>
              <a href="#propiedades">Ver propiedades</a>
            </Button>
            <Button variant="whatsapp" size="xl" asChild>
              <a href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer">
                <MessageCircle /> Hablar por WhatsApp
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
