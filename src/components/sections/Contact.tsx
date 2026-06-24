import { useState } from "react";
import { MessageCircle, Phone, Instagram, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Reveal } from "@/components/Reveal";
import { site, waLink } from "@/lib/site";

const operaciones = ["Comprar", "Vender", "Alquilar", "Invertir", "Asesoría"];

export function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [operacion, setOperacion] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hola FAGI Inmobiliaria 👋
Nombre: ${name || "-"}
Teléfono: ${phone || "-"}
Operación: ${operacion || "-"}
Mensaje: ${message || "-"}`;
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contacto" className="bg-secondary px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Contacto
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-foreground text-balance sm:text-4xl">
            Hablemos de tu próxima propiedad
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Completa el formulario y te responderemos por WhatsApp lo antes posible.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre completo"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej. 976 047 797"
                    required
                  />
                </div>
              </div>
              <div className="mt-5 space-y-2">
                <Label>Tipo de operación</Label>
                <Select value={operacion} onValueChange={setOperacion}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Selecciona una opción" />
                  </SelectTrigger>
                  <SelectContent>
                    {operaciones.map((o) => (
                      <SelectItem key={o} value={o}>
                        {o}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="mt-5 space-y-2">
                <Label htmlFor="message">Mensaje</Label>
                <Textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Cuéntanos qué propiedad buscas..."
                  rows={4}
                />
              </div>
              <Button type="submit" variant="whatsapp" size="lg" className="mt-6 w-full">
                <Send /> Enviar por WhatsApp
              </Button>
            </form>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-4">
              <a
                href={waLink(site.name ? "Hola FAGI Inmobiliaria 👋" : "")}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)] transition-colors hover:border-gold/40"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#25D366] text-white">
                  <MessageCircle className="size-6" />
                </span>
                <div className="min-w-0">
                  <p className="font-display font-bold text-foreground">WhatsApp</p>
                  <p className="text-sm text-muted-foreground">Escríbenos directamente</p>
                </div>
              </a>

              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)] transition-colors hover:border-gold/40"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-gold">
                  <Instagram className="size-6" />
                </span>
                <div className="min-w-0">
                  <p className="font-display font-bold text-foreground">Instagram</p>
                  <p className="truncate text-sm text-muted-foreground">{site.instagramHandle}</p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-gold">
                  <MapPin className="size-6" />
                </span>
                <div className="min-w-0">
                  <p className="font-display font-bold text-foreground">Ubicación</p>
                  <p className="text-sm text-muted-foreground">{site.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-gold">
                  <Clock className="size-6" />
                </span>
                <div className="min-w-0">
                  <p className="font-display font-bold text-foreground">Horario de atención</p>
                  <p className="text-sm text-muted-foreground">{site.hours}</p>
                </div>
              </div>

              <Button variant="gold" size="lg" className="mt-auto" asChild>
                <a
                  href={waLink("Hola FAGI Inmobiliaria 👋, deseo agendar una asesoría.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Phone /> Agendar asesoría
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
