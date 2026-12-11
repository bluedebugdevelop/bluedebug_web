"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Contador de visitas propio: sin cookies y sin guardar la IP. Manda la ruta, de
// dónde llega y poco más al panel de BlueDebug, que lo agrupa por persona y día.
const PANEL = "https://bluedebug-management-production.up.railway.app/api/visitas";
const DOMINIO = "bluedebug.com";

function enviar(p: string, r: string, u: string) {
  const cuerpo = JSON.stringify({ p, r, u }); // texto plano: sendBeacon no necesita preflight
  if (navigator.sendBeacon?.(PANEL, cuerpo)) return;
  fetch(PANEL, { method: "POST", body: cuerpo, keepalive: true, mode: "no-cors", credentials: "omit" }).catch(() => {});
}

/**
 * Cuenta una visita por cada cambio de RUTA (no de #ancla ni de query). El
 * referrer y el utm_source solo viajan en la primera página de la carga.
 * Nunca debe romper la web: todo va en try/catch.
 */
export default function Visitas() {
  const pathname = usePathname();
  const primera = useRef(true);

  useEffect(() => {
    try {
      if (location.hostname !== DOMINIO) return;
      const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
      if (nav.globalPrivacyControl || nav.doNotTrack === "1" || nav.webdriver) return;
      const p = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname; // sin barra final
      const r = primera.current ? document.referrer : "";
      const u = primera.current ? new URLSearchParams(location.search).get("utm_source") ?? "" : "";
      primera.current = false;
      enviar(p, r, u);
    } catch {
      /* contar visitas no puede romper la web */
    }
  }, [pathname]);

  return null;
}
