// Configuración central de marca y contacto de FAGI Inmobiliaria
export const site = {
  name: "FAGI Inmobiliaria",
  tagline: "Casas de campo · Terrenos · Inversión",
  // Número de WhatsApp en formato internacional sin "+" ni espacios
  whatsappNumber: "51976047797",
  instagram: "https://instagram.com/fagiinmobiliaria",
  instagramHandle: "@fagiinmobiliaria",
  location: "Trujillo, Perú",
  hours: "Lun a Sáb · 9:00 a.m. – 7:00 p.m.",
};

export function waLink(message: string): string {
  const text = encodeURIComponent(message);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}

export const waMessages = {
  general:
    "Hola FAGI Inmobiliaria 👋, quiero recibir asesoría sobre propiedades.",
  asesoria:
    "Hola FAGI Inmobiliaria 👋, me gustaría agendar una asesoría inmobiliaria.",
  invertir:
    "Hola FAGI Inmobiliaria 👋, estoy interesado(a) en oportunidades de inversión inmobiliaria.",
  propiedad: (titulo: string) =>
    `Hola FAGI Inmobiliaria 👋, me interesa la propiedad "${titulo}". ¿Me brindan más información?`,
};
