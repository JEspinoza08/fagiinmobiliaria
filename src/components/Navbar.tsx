import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site, waLink, waMessages } from "@/lib/site";
import logo from "@/assets/fagi-logo.jpg";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Propiedades", href: "#propiedades" },
  { label: "Inversión", href: "#inversion" },
  { label: "Contacto", href: "#contacto" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-navy-deep text-primary-foreground transition-shadow duration-300 ${
        scrolled ? "shadow-[var(--shadow-soft)]" : ""
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex min-w-0 items-center gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full bg-white">
            <img src={logo} alt="FAGI Inmobiliaria" className="h-full w-full object-contain" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-lg font-bold tracking-wide">
              FAGI <span className="text-gold">Inmobiliaria</span>
            </span>
            <span className="block truncate text-[0.65rem] uppercase tracking-[0.2em] text-primary-foreground/60">
              {site.tagline}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-primary-foreground/80 transition-colors hover:text-gold"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button variant="gold" size="lg" asChild>
            <a href={waLink(waMessages.asesoria)} target="_blank" rel="noopener noreferrer">
              <Phone /> Agendar asesoría
            </a>
          </Button>
        </div>

        <button
          className="grid h-11 w-11 place-items-center rounded-md text-primary-foreground lg:hidden"
          aria-label="Abrir menú"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-navy-deep lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-primary-foreground/85 transition-colors hover:bg-white/10 hover:text-gold"
              >
                {l.label}
              </a>
            ))}
            <Button variant="gold" size="lg" className="mt-2" asChild>
              <a href={waLink(waMessages.asesoria)} target="_blank" rel="noopener noreferrer">
                <Phone /> Agendar asesoría
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
