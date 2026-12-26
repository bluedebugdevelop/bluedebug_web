"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { site } from "@/lib/site-config";

const AREAS = [
  "Tareas repetitivas",
  "Integrar sistemas",
  "Paneles y datos",
  "App a medida",
  "Aún no lo tengo claro",
];

type State = "idle" | "sending" | "sent" | "error" | "timeout" | "unconfigured";

const EMPTY = { name: "", email: "", company: "", area: "", message: "" };
type Form = typeof EMPTY;
type Errors = Partial<Record<keyof Form, string>>;

// Without a limit, a server that never answers leaves the button on "Enviando…" forever.
const TIMEOUT_MS = 20_000;

/** Lo lanza la calculadora al pulsar su enlace, con una línea que resume los valores. */
export const CALCULATOR_EVENT = "bluedebug:calculadora";
/** Cómo empieza esa línea: así se reconoce en el mensaje aunque la hayan editado. */
export const CALCULATOR_PREFIX = "Datos de la calculadora:";
const MESSAGE_MAX = 4000;

function validate(form: Form): Errors {
  const errors: Errors = {};
  if (!form.name.trim()) errors.name = "Hace falta tu nombre";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = "Email no válido";
  if (!form.area) errors.area = "Elige una opción";
  return errors;
}

const noSubscribe = () => () => {};

/**
 * `ownerName` llega vacío mientras falten datos del titular. Se resuelve en el servidor:
 * importar aquí `legal-config` los dejaría, incompletos, en el JavaScript público.
 */
export default function Contact({ ownerName }: { ownerName: string }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>("idle");
  // False in the served HTML: until React runs, the form would only lose what is typed in it.
  const ready = useSyncExternalStore(noSubscribe, () => true, () => false);
  const sentRef = useRef<HTMLDivElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  const calculatorLine = useRef("");
  const fieldId = useId();
  const areaLabelId = useId();
  const areaErrorId = useId();
  const sentLabelId = useId();
  const sentTitleId = useId();

  useEffect(() => {
    if (state === "sent") {
      // The confirmation is much shorter than the form: without this the page ends up at the footer.
      sentRef.current?.focus({ preventScroll: true });
      sentRef.current?.scrollIntoView({ block: "start" });
    } else if (state !== "idle" && state !== "sending") {
      // The button lost the focus when the fieldset was disabled.
      submitRef.current?.focus({ preventScroll: true });
    }
  }, [state]);

  useEffect(() => {
    if (state === "sending" || state === "sent") return;
    const onCalculator = (event: Event) => {
      const line = (event as CustomEvent<string>).detail;
      const previous = calculatorLine.current;
      calculatorLine.current = line;
      setForm((current) => {
        const { message } = current;
        // Same values again: it is already there, maybe edited by hand.
        if (line === previous && message.includes(CALCULATOR_PREFIX)) return current;
        const next =
          previous && message.includes(previous)
            ? message.replace(previous, line)
            : [message.trimEnd(), line].filter(Boolean).join("\n\n");
        return next.length > MESSAGE_MAX ? current : { ...current, message: next };
      });
    };
    window.addEventListener(CALCULATOR_EVENT, onCalculator);
    return () => window.removeEventListener(CALCULATOR_EVENT, onCalculator);
  }, [state]);

  function change(field: keyof Form, value: string) {
    const next = { ...form, [field]: value };
    setForm(next);
    if (errors[field]) setErrors({ ...errors, [field]: validate(next)[field] });
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const payload = { ...form, email: form.email.trim() };
    const next = validate(form);
    setErrors(next);
    const [firstError] = Object.keys(next);
    if (firstError) {
      document.getElementById(`${fieldId}-${firstError}`)?.focus();
      return;
    }

    setState("sending");
    // Not AbortSignal.timeout: older Safari lacks it and the form would stay locked.
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await fetch(site.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const data = await response.json().catch(() => null);
      if (response.ok) setState("sent");
      else if (data?.error === "unconfigured") setState("unconfigured");
      else setState("error");
    } catch {
      setState(controller.signal.aborted ? "timeout" : "error");
    } finally {
      clearTimeout(timer);
    }
  }

  return (
    <section id="contacto" className="py-20 lg:py-28" style={{ borderTop: "1px solid var(--line)" }}>
      <div className="mx-auto grid w-[min(1180px,92vw)] gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="font-display max-w-[16ch] text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.038em]">
            Cuéntanos qué se hace a mano en tu empresa
          </h2>
          <p className="mt-6 max-w-[42ch] text-[1rem] leading-[1.7]" style={{ color: "var(--ink-soft)" }}>
            Una llamada, sin compromiso. Salimos de ahí sabiendo los dos si
            esto tiene sentido o no. Si no lo tiene, te lo decimos en esa
            misma llamada. Estamos en Gijón y trabajamos con empresas de toda
            España.
          </p>
          <ul className="mt-8 flex flex-col gap-3">
            {[
              "Primera llamada gratis y sin compromiso",
              "Presupuesto cerrado antes de firmar nada",
              "Sin permanencias ni licencias nuestras",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-[0.95rem]" style={{ color: "var(--ink-soft)" }}>
                <span className="mono mt-0.5" style={{ color: "var(--blue)" }}>
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {state === "sent" ? (
          // It takes the focus, so screen readers already say its name: a role="status" would repeat it.
          <motion.div
            ref={sentRef}
            tabIndex={-1}
            role="group"
            aria-labelledby={`${sentLabelId} ${sentTitleId}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="cornered p-10 outline-none"
            style={{ background: "var(--surface)", border: "1px solid var(--line-strong)" }}
          >
            <div id={sentLabelId} className="mono" style={{ color: "var(--blue)" }}>
              mensaje recibido
            </div>
            <h3 id={sentTitleId} className="font-display mt-4 text-[1.6rem] font-extrabold tracking-[-0.03em]">
              Te escribimos en cuanto lo veamos
            </h3>
            <p className="mt-3 text-[0.95rem] leading-[1.7]" style={{ color: "var(--ink-soft)" }}>
              Revisa también la carpeta de spam, que a veces se cuela ahí.
            </p>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="cornered flex flex-col gap-5 p-8"
            style={{ background: "var(--surface)", border: "1px solid var(--line-strong)" }}
          >
            {/* Locked while sending: a change made then would be lost without notice. */}
            <fieldset disabled={!ready || state === "sending"} className="flex min-w-0 flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id={`${fieldId}-name`}
                  label="Nombre *"
                  autoComplete="name"
                  maxLength={120}
                  required
                  value={form.name}
                  onChange={(v) => change("name", v)}
                  error={errors.name}
                />
                <Field
                  id={`${fieldId}-email`}
                  label="Email *"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  value={form.email}
                  onChange={(v) => change("email", v)}
                  error={errors.email}
                />
              </div>
              <Field
                label="Empresa"
                autoComplete="organization"
                maxLength={160}
                value={form.company}
                onChange={(v) => change("company", v)}
              />

              <div>
                <span id={areaLabelId} className="mono block" style={{ color: "var(--ink-faint)" }}>
                  ¿Por dónde empezamos? *
                </span>
                <div
                  role="group"
                  aria-labelledby={areaLabelId}
                  aria-describedby={errors.area ? areaErrorId : undefined}
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {AREAS.map((area, i) => {
                    const active = form.area === area;
                    return (
                      <button
                        key={area}
                        id={i === 0 ? `${fieldId}-area` : undefined}
                        type="button"
                        aria-pressed={active}
                        onClick={() => change("area", area)}
                        className="mono px-3 py-2 transition-colors duration-150"
                        style={{
                          background: active ? "var(--blue)" : "transparent",
                          border: `1px solid ${active ? "var(--blue)" : "var(--line-strong)"}`,
                          color: active ? "#fff" : "var(--ink-soft)",
                        }}
                      >
                        {area}
                      </button>
                    );
                  })}
                </div>
                {errors.area && (
                  <p id={areaErrorId} role="alert" className="mono mt-2" style={{ color: "var(--signal-ink)" }}>
                    {errors.area}
                  </p>
                )}
              </div>

              <label className="block">
                <span className="mono block" style={{ color: "var(--ink-faint)" }}>
                  Cuéntanos un poco más
                </span>
                <textarea
                  rows={3}
                  maxLength={MESSAGE_MAX}
                  autoComplete="off"
                  value={form.message}
                  onChange={(e) => change("message", e.target.value)}
                  placeholder="Qué proceso te está comiendo el tiempo…"
                  className={`mt-2 w-full px-4 py-3 text-[0.92rem] placeholder:text-[var(--ink-faint)] ${FOCUS}`}
                  style={{
                    background: "var(--paper)",
                    border: "1px solid var(--line-strong)",
                    color: "var(--ink)",
                  }}
                />
              </label>

              {ownerName && (
                <p className="text-[0.85rem] leading-[1.6]" style={{ color: "var(--ink-soft)" }}>
                  Responsable: {ownerName}. Usamos estos datos para contestarte y, si seguimos
                  adelante, preparar el presupuesto. Puedes pedirnos verlos, corregirlos o borrarlos.
                  Lo demás está en la{" "}
                  <a href="/privacidad/" target="_blank" className="underline underline-offset-4">
                    política de privacidad
                  </a>
                  .
                </p>
              )}

              <button
                ref={submitRef}
                type="submit"
                className="mt-1 w-full py-4 text-[0.9rem] font-semibold text-white transition-all duration-150 disabled:opacity-60"
                style={{ background: "var(--ink)", boxShadow: "var(--shadow-hard)" }}
              >
                {state === "sending" ? "Enviando…" : "Agendar llamada gratuita ⟶"}
              </button>
            </fieldset>

            {state === "unconfigured" && (
              <p role="alert" className="mono leading-[1.8]" style={{ color: "var(--signal-ink)" }}>
                El envío todavía no está conectado. Escríbenos directamente a{" "}
                <a href={`mailto:${site.email}`} className="underline">
                  {site.email}
                </a>
              </p>
            )}
            {state === "error" && (
              <p role="alert" className="mono leading-[1.8]" style={{ color: "var(--signal-ink)" }}>
                No hemos podido enviarlo. Prueba otra vez o escríbenos a{" "}
                <a href={`mailto:${site.email}`} className="underline">
                  {site.email}
                </a>
              </p>
            )}
            {state === "timeout" && (
              <p role="alert" className="mono leading-[1.8]" style={{ color: "var(--signal-ink)" }}>
                No hemos podido confirmar que haya llegado. Para asegurarte, escríbenos a{" "}
                <a href={`mailto:${site.email}`} className="underline">
                  {site.email}
                </a>
              </p>
            )}
            {(state === "idle" || state === "sending") && (
              <p className="text-[0.85rem] leading-[1.6]" style={{ color: "var(--ink-soft)" }}>
                Si prefieres el correo, escríbenos a{" "}
                <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                  {site.email}
                </a>
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}

const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-1 focus-visible:outline-[var(--blue)]";

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  maxLength,
  required,
}: {
  id?: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  maxLength?: number;
  required?: boolean;
}) {
  const errorId = useId();
  const labelId = useId();

  return (
    <label className="block">
      <span id={labelId} className="mono block" style={{ color: "var(--ink-faint)" }}>
        {label}
      </span>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        maxLength={maxLength}
        aria-labelledby={labelId}
        aria-required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`mt-2 w-full px-4 py-3 text-[0.92rem] ${FOCUS}`}
        style={{
          background: "var(--paper)",
          border: `1px solid ${error ? "var(--signal)" : "var(--line-strong)"}`,
          color: "var(--ink)",
        }}
      />
      {error && (
        <span id={errorId} role="alert" className="mono mt-1.5 block" style={{ color: "var(--signal-ink)" }}>
          {error}
        </span>
      )}
    </label>
  );
}
