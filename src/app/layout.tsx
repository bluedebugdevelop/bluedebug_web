import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque, IBM_Plex_Mono } from "next/font/google";
import { site } from "@/lib/site-config";
import { apps } from "@/data/apps";
import { legalPages } from "@/data/legal";
import { serviceLinks } from "@/data/services";
import Visitas from "@/components/Visitas";
import "./globals.css";

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// Titulares: grotesca con carácter. Inter queda solo para texto corrido.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bricolage",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-tech",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "BlueDebug · Automatización de procesos y software a medida en Gijón",
    template: "%s · BlueDebug",
  },
  description:
    "Estudio de Gijón (Asturias). Auditamos el trabajo manual de tu equipo, lo medimos en horas y construimos el sistema que lo sustituye. Presupuesto cerrado.",
  keywords: [
    "automatización de procesos",
    "integración de sistemas",
    "software a medida",
    "digitalización pymes",
    "apps a medida",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "BlueDebug · Automatización de procesos y software a medida en Gijón",
    description:
      "Estudio de Gijón (Asturias). Auditamos el trabajo manual de tu equipo, lo medimos en horas y construimos el sistema que lo sustituye.",
    url: site.domain,
    siteName: site.name,
    locale: "es_ES",
    type: "website",
    // Generated at build time by app/og.png/route.tsx. A real .png path keeps the
    // right Content-Type on GitHub Pages, which types files by extension.
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "BlueDebug — El trabajo manual que sobra, fuera",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BlueDebug · Automatización de procesos y software a medida en Gijón",
    description:
      "Estudio de Gijón (Asturias). Auditamos el trabajo manual de tu equipo, lo medimos en horas y construimos el sistema que lo sustituye.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.domain}#organization`,
      name: site.name,
      url: site.domain,
      email: site.email,
      logo: `${site.domain}/logo-bd/logo-bd-256.png`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Gijón",
        addressRegion: "Asturias",
        addressCountry: "ES",
      },
      sameAs: ["https://play.google.com/store/apps/developer?id=BlueDebug"],
      foundingDate: site.founded,
      description: site.claim,
      areaServed: "ES",
      knowsAbout: [
        "Automatización de procesos",
        "Integración de sistemas",
        "Desarrollo de aplicaciones móviles",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${site.domain}#website`,
      url: site.domain,
      name: site.name,
      inLanguage: "es-ES",
      publisher: { "@id": `${site.domain}#organization` },
    },
  ],
};

// Las páginas publicadas, para el contador de visitas.
const rutas = [
  "/",
  ...serviceLinks.map((s) => `/${s.slug}`),
  ...apps.map((app) => `/portfolio/${app.slug}`),
  ...legalPages.map((page) => `/${page.slug}`),
];

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${body.variable} ${display.variable} ${mono.variable}`}
    >
      <body className="antialiased" suppressHydrationWarning>
        {children}
        <Visitas rutas={rutas} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
