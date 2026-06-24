import { MessageCircle, Instagram, MapPin } from "lucide-react";
import { site, waLink, waMessages } from "@/lib/site";
import logo from "@/assets/fagi-logo.jpg";

const quickLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Propiedades", href: "#propiedades" },
  { label: "Inversión", href: "#inversion" },
  { label: "Contacto", href: "#contacto" },
];

export function Footer() {
  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full bg-white">
                <img src={logo} alt="FAGI Inmobiliaria" className="h-full w-full object-contain" />
              </span>
              <span className="font-display text-xl font-bold">
                FAGI <span className="text-gold">Inmobiliaria</span>
              </span>
            </div>
            <p className="mt-5 max-w-md leading-relaxed text-primary-foreground/70">
              Tu aliado inmobiliario de confianza en {site.location}. Compra, venta, alquiler e
              inversión con asesoría personalizada y acompañamiento profesional.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={waLink(waMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid size-11 place-items-center rounded-xl bg-white/10 text-white transition-colors hover:bg-gold hover:text-gold-foreground"
              >
                <MessageCircle className="size-5" />
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid size-11 place-items-center rounded-xl bg-white/10 text-white transition-colors hover:bg-gold hover:text-gold-foreground"
              >
                <Instagram className="size-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold text-white">Enlaces rápidos</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-gold"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold text-white">Contacto</h3>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/70">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" /> {site.location}
              </li>
              <li>{site.hours}</li>
              <li>{site.instagramHandle}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-primary-foreground/60">
          © {new Date().getFullYear()} FAGI Inmobiliaria. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
