import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = { title: "Página no encontrada" };

// The export emits it as 404.html, which GitHub Pages serves with a 404 status.
export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <section className="pt-[132px] pb-20 lg:pb-28">
          <div className="mx-auto w-[min(1180px,92vw)]">
            <div className="mono" style={{ color: "var(--blue)" }}>
              error 404
            </div>
            <h1 className="font-display mt-6 max-w-[18ch] text-[clamp(2.3rem,5.2vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.042em]">
              Esta página no existe
            </h1>
            <p className="mt-6 max-w-[42rem] text-[1.08rem] leading-[1.75]" style={{ color: "var(--ink-soft)" }}>
              Puede que el enlace esté mal escrito o que la página se haya quitado. Desde el inicio
              llegas a todo lo demás.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 text-[0.9rem] font-semibold text-white transition-transform duration-150 hover:translate-x-[3px] hover:translate-y-[3px]"
                style={{ background: "var(--ink)", padding: "16px 30px", boxShadow: "var(--shadow-hard)" }}
              >
                Ir al inicio ⟶
              </Link>
              <Link
                href="/#contacto"
                className="text-[0.9rem] font-medium underline-offset-4 hover:underline"
                style={{ color: "var(--ink-soft)" }}
              >
                Escríbenos
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
