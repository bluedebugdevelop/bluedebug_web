"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Contador de visitas propio: sin cookies y sin guardar la IP. Manda la ruta, de
// dónde llega y poco más al panel de BlueDebug, que lo agrupa por persona y día.
const PANEL = "https://bluedebug-management-production.up.railway.app/api/visitas";
const DOMINIO = "bluedebug.com";

// El utm_source lo escribe quien hace el enlace y puede traer cualquier cosa, también
// un correo. Solo salen estos códigos; para una campaña nueva, añádelo aquí.
const CAMPANAS = ["ig", "instagram", "facebook", "tiktok", "whatsapp", "x", "twitter", "youtube", "linkedin", "google", "bing"];

function campana(query: string) {
  const u = new URLSearchParams(query).get("utm_source")?.toLowerCase() ?? "";
  return CAMPANAS.includes(u) ? u : "";
}

/** Solo el origen y solo si es de fuera: la dirección entera puede llevar datos personales. */
function origenExterno(referrer: string) {
  if (!referrer) return "";
  const { protocol, hostname, origin } = new URL(referrer);
  const propio = hostname === DOMINIO || hostname.endsWith(`.${DOMINIO}`);
  return protocol.startsWith("http") && !propio ? origin : "";
}

function enviar(p: string, r: string, u: string) {
  const cuerpo = JSON.stringify({ p, r, u }); // texto plano: sendBeacon no necesita preflight
  if (navigator.sendBeacon?.(PANEL, cuerpo)) return;
  fetch(PANEL, { method: "POST", body: cuerpo, keepalive: true, mode: "no-cors", credentials: "omit" }).catch(() => {});
}

/**
 * Cuenta una visita por cada cambio de RUTA (no de #ancla ni de query). Una que no
 * esté en `rutas` no existe, la escribe cualquiera y puede llevar datos personales:
 * cuenta como «/404». El
 * origen y la campaña solo viajan en la primera página de la carga.
 * Nunca debe romper la web: todo va en try/catch.
 */
export default function Visitas({ rutas }: { rutas: string[] }) {
  const pathname = usePathname();
  const primera = useRef(true);

  useEffect(() => {
    try {
      if (location.hostname !== DOMINIO) return;
      const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
      if (nav.globalPrivacyControl || nav.doNotTrack === "1" || nav.webdriver) return;
      const ruta = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname; // sin barra final
      const p = rutas.includes(ruta) ? ruta : "/404";
      const r = primera.current ? origenExterno(document.referrer) : "";
      const u = primera.current ? campana(location.search) : "";
      primera.current = false;
      enviar(p, r, u);
    } catch {
      /* contar visitas no puede romper la web */
    }
  }, [pathname, rutas]);

  return null;
}
