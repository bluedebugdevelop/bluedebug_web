export const site = {
  name: "BlueDebug",
  domain: "https://bluedebug.com",
  tagline: "Ingeniería de procesos y automatización",
  email: "bluedebug.contact@gmail.com",
  // Railway Function that sends the contact form through Resend (the site is static).
  contactEndpoint: "https://contacto-production-9c844071.up.railway.app/contacto",
  founded: "2025",
  claim:
    "Auditamos el trabajo manual que hace tu equipo, lo medimos en horas y construimos el sistema que lo sustituye.",
  stats: {
    appsLive: 4,
    federations: 2,
  },
  nav: [
    { label: "El problema", href: "/#problema" },
    { label: "Qué hacemos", href: "/#servicios" },
    { label: "Automatización", href: "/automatizacion-de-procesos" },
    { label: "Método", href: "/#metodo" },
    { label: "Calculadora", href: "/#calculadora" },
    { label: "Trabajos", href: "/#trabajos" },
  ],
} as const;
