import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export type LegalSection = { title: string; body: React.ReactNode };

/** Plantilla común de /aviso-legal y /privacidad. */
export default function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <Navbar />
      <main>
        <section className="pt-[132px] pb-16">
          <div className="mx-auto w-[min(1180px,92vw)]">
            <h1 className="font-display max-w-[18ch] text-[clamp(2.3rem,5.2vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.042em]">
              {title}
            </h1>
            <p className="mt-6 max-w-[42rem] text-[1.08rem] leading-[1.75]" style={{ color: "var(--ink-soft)" }}>
              {intro}
            </p>
          </div>
        </section>

        {sections.map((section) => (
          <section key={section.title} className="py-10" style={{ borderTop: "1px solid var(--line)" }}>
            <div className="mx-auto grid w-[min(1180px,92vw)] gap-5 lg:grid-cols-[0.4fr_1fr] lg:gap-10">
              <h2 className="font-display text-[1.32rem] font-bold leading-[1.2] tracking-[-0.025em]">
                {section.title}
              </h2>
              <div
                className="flex max-w-[68ch] flex-col gap-4 text-[1rem] leading-[1.75] [&_a]:underline [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:pl-5"
                style={{ color: "var(--ink-soft)" }}
              >
                {section.body}
              </div>
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
