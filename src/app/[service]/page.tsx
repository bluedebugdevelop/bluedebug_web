import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LegalPage from "@/components/LegalPage";
import { getLegalPage, legalPages } from "@/data/legal";
import { getService, serviceLinks, services } from "@/data/services";
import { site } from "@/lib/site-config";

type Params = { params: Promise<{ service: string }> };

// Only the slugs listed in `services` and `legalPages` exist; required for the static export.
// The legal ones live here because this list never comes out empty: on their own, a page
// calling notFound() would be exported anyway, as a 404 text served with a 200.
export const dynamicParams = false;

export function generateStaticParams() {
  return [...services, ...legalPages].map((s) => ({ service: s.slug }));
}

// The per-page object replaces the layout's: the image has to be repeated here.
const OG_IMAGE = { url: "/og.png", width: 1200, height: 630, type: "image/png" };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { service } = await params;
  const legal = getLegalPage(service);
  if (legal) {
    return {
      title: legal.title,
      description: legal.description,
      alternates: { canonical: `/${legal.slug}` },
      robots: { index: false, follow: true },
    };
  }
  const s = getService(service);
  if (!s) return {};
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: `/${s.slug}` },
    openGraph: {
      title: s.title,
      description: s.description,
      url: `${site.domain}/${s.slug}/`,
      siteName: site.name,
      locale: "es_ES",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: s.title,
      description: s.description,
      images: [OG_IMAGE.url],
    },
  };
}

const H2 =
  "font-display max-w-[24ch] text-[clamp(1.8rem,3.6vw,2.8rem)] font-extrabold leading-[1.08] tracking-[-0.038em]";
const BODY = "text-[1rem] leading-[1.75]";
const LINK = "font-semibold underline underline-offset-4 hover:no-underline";
const CTA =
  "inline-flex items-center gap-2.5 text-[0.9rem] font-semibold text-white transition-transform duration-150 hover:translate-x-[3px] hover:translate-y-[3px]";
const CTA_STYLE = { background: "var(--ink)", padding: "16px 30px", boxShadow: "var(--shadow-hard)" };
const SOFT = { color: "var(--ink-soft)" };
const LINE = { borderTop: "1px solid var(--line)" };
const WARM = { ...LINE, background: "var(--paper-warm)" };

export default async function ServicePage({ params }: Params) {
  const { service } = await params;
  const legal = getLegalPage(service);
  if (legal) return <LegalPage title={legal.title} intro={legal.intro} sections={legal.sections} />;
  const s = getService(service);
  if (!s) notFound();

  const url = `${site.domain}/${s.slug}/`;
  const others = serviceLinks.filter((l) => l.slug !== s.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: s.name,
        serviceType: s.name,
        description: s.description,
        url,
        provider: { "@id": `${site.domain}#organization` },
        areaServed: [
          { "@type": "City", name: "Gijón" },
          { "@type": "AdministrativeArea", name: "Asturias" },
          { "@type": "Country", name: "España" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${site.domain}/` },
          { "@type": "ListItem", position: 2, name: s.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <Navbar />
      <main>
        <section className="pt-[132px] pb-16 lg:pb-24">
          <div className="mx-auto w-[min(1180px,92vw)]">
            <div className="mono" style={{ color: "var(--blue)" }}>
              {s.code} / {s.name.toLowerCase()} — Gijón, Asturias
            </div>
            <h1 className="font-display mt-6 max-w-[18ch] text-[clamp(2.3rem,5.2vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.042em]">
              {s.h1}
            </h1>
            <p className={`${BODY} mt-6 max-w-[42rem] text-[1.08rem]`} style={SOFT}>
              {s.intro}
            </p>
            <Link href="/#contacto" className={`${CTA} mt-9`} style={CTA_STYLE}>
              Cuéntanos tu caso ⟶
            </Link>
          </div>
        </section>

        <section className="py-16 lg:py-24" style={LINE}>
          <div className="mx-auto w-[min(1180px,92vw)]">
            <h2 className={H2}>{s.itemsTitle}</h2>
            <p className={`${BODY} mt-5 max-w-[46rem]`} style={SOFT}>
              {s.itemsIntro}
            </p>
            <div className="mt-12 grid gap-px sm:grid-cols-2" style={{ background: "var(--line)" }}>
              {s.items.map((item) => (
                <article key={item.title} className="p-8" style={{ background: "var(--surface)" }}>
                  <h3 className="font-display text-[1.32rem] font-bold leading-[1.2] tracking-[-0.025em]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-[1.65]" style={SOFT}>
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24" style={LINE}>
          <div className="mx-auto grid w-[min(1180px,92vw)] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 className={H2}>{s.fitTitle}</h2>
            <div className="flex flex-col gap-5">
              {s.fit.map((text) => (
                <p key={text} className={BODY} style={SOFT}>
                  {text}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24" style={WARM}>
          <div className="mx-auto grid w-[min(1180px,92vw)] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 className={H2}>{s.example.title}</h2>
            <div className="flex flex-col gap-5">
              {s.example.text.map((text) => (
                <p key={text} className={BODY} style={SOFT}>
                  {text}
                </p>
              ))}
              <p className={BODY}>
                <Link href={s.example.href} className={LINK} style={{ color: "var(--blue)" }}>
                  {s.example.link} ⟶
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24" style={LINE}>
          <div className="mx-auto grid w-[min(1180px,92vw)] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 className={H2}>Preguntas frecuentes</h2>
            <div style={{ borderTop: "1px solid var(--line-strong)" }}>
              {s.faqs.map((f) => (
                <details key={f.q} className="group" style={{ borderBottom: "1px solid var(--line)" }}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                    <span className="font-display text-[1.06rem] font-bold tracking-[-0.02em]">{f.q}</span>
                    <span
                      className="mono shrink-0 transition-transform duration-200 group-open:rotate-45"
                      style={{ color: "var(--signal-ink)" }}
                      aria-hidden
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-[60ch] pb-6 text-[0.96rem] leading-[1.7]" style={SOFT}>
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24" style={WARM}>
          <div className="mx-auto w-[min(1180px,92vw)]">
            <h2 className={H2}>{s.ctaTitle}</h2>
            <p className={`${BODY} mt-5 max-w-[42rem]`} style={SOFT}>
              Una llamada para ver tu caso. Salimos de ahí sabiendo los dos si tiene sentido hacerlo o no.
            </p>
            <Link href="/#contacto" className={`${CTA} mt-9`} style={CTA_STYLE}>
              Agendar llamada ⟶
            </Link>
            <p className={`${BODY} mt-12`} style={SOFT}>
              También hacemos{" "}
              {others.map((o, i) => (
                <span key={o.slug}>
                  {i > 0 && (i === others.length - 1 ? " y " : ", ")}
                  <Link href={`/${o.slug}`} className={LINK} style={{ color: "var(--blue)" }}>
                    {o.name.toLowerCase()}
                  </Link>
                </span>
              ))}
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
