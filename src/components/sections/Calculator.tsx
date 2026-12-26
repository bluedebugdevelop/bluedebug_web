"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { CALCULATOR_EVENT, CALCULATOR_PREFIX } from "@/components/sections/Contact";

// The chart library is heavy and far below the fold: it is fetched when the section gets close.
const CalculatorChart = dynamic(() => import("@/components/sections/CalculatorChart"), { ssr: false });

const BASE_YEAR = 2026;

/** Lo que se recupera no es el 100%: revisar y supervisar sigue costando. */
const RECOVERY_RATE = 0.75;

function euros(value: number) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function Calculator() {
  const [people, setPeople] = useState(4);
  const [hours, setHours] = useState(6);
  const [cost, setCost] = useState(22);
  const [near, setNear] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = chartRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "600px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const result = useMemo(() => {
    const weekly = people * hours * RECOVERY_RATE;
    const yearlyHours = weekly * 46;
    const monthly = yearlyHours / 12;
    const yearlySaving = yearlyHours * cost;
    const yearlyCost = people * hours * 46 * cost;
    const data = Array.from({ length: 12 }, (_, i) => ({
      date: new Date(BASE_YEAR, i, 1),
      // Multiply before dividing so the last point matches the yearly figure.
      horas: Math.round((yearlyHours * (i + 1)) / 12),
    }));
    return { monthly, yearlyHours, yearlySaving, yearlyCost, data };
  }, [people, hours, cost]);

  function sendToForm() {
    const who = people === 1 ? `1 persona, ${hours} h a la semana` : `${people} personas, ${hours} h a la semana cada una`;
    const line = `${CALCULATOR_PREFIX} ${who}, ${cost} € por hora.`;
    window.dispatchEvent(new CustomEvent(CALCULATOR_EVENT, { detail: line }));
  }

  return (
    <section id="calculadora" className="py-20 lg:py-28" style={{ borderTop: "1px solid var(--line)" }}>
      <div className="mx-auto w-[min(1180px,92vw)]">
        <h2 className="font-display max-w-[20ch] text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.038em]">
          Pon tus números y mira cuánto cuesta el trabajo manual
        </h2>

        {/* Whole fr units: with 0.85fr Chrome shrinks the column when the chart appears and leaves a gap. */}
        <div className="mt-14 grid gap-px lg:grid-cols-[17fr_23fr]" style={{ background: "var(--line)" }}>
          {/* Controles */}
          <div className="flex flex-col gap-9 p-8" style={{ background: "var(--surface)" }}>
            <Field
              label="Personas haciendo tareas repetitivas"
              value={people}
              min={1}
              max={40}
              onChange={setPeople}
              suffix={people === 1 ? "persona" : "personas"}
            />
            <Field
              label="Horas a la semana, cada una"
              value={hours}
              min={1}
              max={30}
              onChange={setHours}
              suffix="h / semana"
            />
            <Field
              label="Coste por hora de esa persona"
              value={cost}
              min={10}
              max={90}
              onChange={setCost}
              suffix="€ / hora"
            />
            <p className="mono leading-[1.9]" style={{ color: "var(--ink-faint)" }}>
              Lo recuperable es el 75% del tiempo: revisar y supervisar sigue
              costando algo. 46 semanas laborables al año.
            </p>
          </div>

          {/* Resultado */}
          <div className="p-8" style={{ background: "var(--surface)" }}>
            <div className="grid grid-cols-2 gap-px" style={{ background: "var(--line)" }}>
              <div className="col-span-2">
                <Metric
                  value={euros(result.yearlyCost)}
                  label="que te cuesta al año"
                  accent="var(--ink)"
                />
              </div>
              <Metric
                value={`${Math.round(result.monthly)}h`}
                label="recuperables al mes"
                accent="var(--blue)"
              />
              <Metric
                value={euros(result.yearlySaving)}
                label="recuperables al año"
                accent="var(--signal)"
              />
            </div>

            <div className="mono mt-8 mb-2 flex items-baseline justify-between" style={{ color: "var(--ink-faint)" }}>
              <span>horas recuperables · primer año</span>
              <span style={{ color: "var(--blue)" }}>
                {Math.round(result.yearlyHours)}h
              </span>
            </div>

            <div ref={chartRef} className="aspect-[16/7]">
              {near && <CalculatorChart data={result.data} revealSignature={`${people}-${hours}-${cost}`} />}
            </div>

            <a
              href="#contacto"
              onClick={sendToForm}
              className="mt-6 inline-flex text-[0.88rem] font-semibold text-white transition-all duration-150"
              style={{ background: "var(--blue)", padding: "14px 24px" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--ink)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--blue)")}
            >
              Quiero el informe con mis números reales ⟶
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  min,
  max,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  suffix: string;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="text-[0.92rem] font-medium" style={{ color: "var(--ink-soft)" }}>
        {label}
      </div>
      <div className="mt-3 flex items-center gap-5">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="min-w-0 flex-1 accent-[var(--blue)]"
          aria-label={label}
        />
        <div className="shrink-0 text-right">
          <span className="font-display text-[1.5rem] font-extrabold leading-none tracking-[-0.04em]">
            {value}
          </span>
          <span className="mono ml-1.5" style={{ color: "var(--ink-faint)" }}>
            {suffix}
          </span>
        </div>
      </div>
    </div>
  );
}

function Metric({
  value,
  label,
  accent,
}: {
  value: string;
  label: string;
  accent: string;
}) {
  return (
    <div className="p-6" style={{ background: "var(--surface)" }}>
      <div
        className="font-display text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold leading-none tracking-[-0.045em]"
        style={{ color: accent }}
      >
        {value}
      </div>
      <div className="mono mt-3" style={{ color: "var(--ink-faint)" }}>
        {label}
      </div>
    </div>
  );
}
