import type { LegalSection } from "@/components/LegalPage";
import { legalReady, owner, registry } from "@/lib/legal-config";
import { site } from "@/lib/site-config";

/**
 * Textos de /aviso-legal y /privacidad. Describen lo que hace el código: el formulario
 * (sections/Contact), el contador (components/Visitas y el panel de gestión) y el alojamiento.
 * Si cambia algo de eso, hay que cambiarlo también aquí.
 */
export type LegalPageData = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: LegalSection[];
};

const email = <a href={`mailto:${site.email}`}>{site.email}</a>;

const ownerData = (
  <ul>
    <li>Titular: {owner.name}</li>
    <li>NIF: {owner.taxId}</li>
    <li>Domicilio: {owner.address}</li>
    <li>Correo: {email}</li>
    {registry && <li>Datos registrales: {registry}</li>}
  </ul>
);

const pages: LegalPageData[] = [
  {
    slug: "aviso-legal",
    title: "Aviso legal",
    description: "Quién está detrás de bluedebug.com y en qué condiciones se usa la web.",
    intro: "Quién está detrás de esta web y en qué condiciones se usa.",
    sections: [
      { title: "Titular", body: ownerData },
      {
        title: "Para qué es esta web",
        body: (
          <p>
            Explica los servicios de BlueDebug y permite escribirnos. Verla es gratis y no hace
            falta registrarse. Lo que se cuenta aquí es informativo: las condiciones de cada
            trabajo son las del presupuesto que se acepte.
          </p>
        ),
      },
      {
        title: "La calculadora",
        body: (
          <p>
            Hace una estimación con los valores que pones tú. Sirve para hacerse una idea y no es un
            presupuesto ni una promesa de ahorro.
          </p>
        ),
      },
      {
        title: "Contenidos y marcas",
        body: (
          <p>
            Los textos, el diseño y el logo de BlueDebug son del titular. Los nombres y escudos de
            clubes, federaciones y tiendas de aplicaciones son de sus dueños.
          </p>
        ),
      },
      {
        title: "Enlaces a otras webs",
        body: <p>Hay enlaces a webs que no llevamos nosotros. De lo que publican responden ellas.</p>,
      },
      { title: "Ley aplicable", body: <p>Se aplica la ley española.</p> },
    ],
  },
  {
    slug: "privacidad",
    title: "Política de privacidad",
    description: "Qué datos recoge bluedebug.com, para qué se usan, quién los trata y cómo pedir que se borren.",
    intro: "Qué datos nos llegan por esta web, para qué los usamos y cómo pedir que los borremos.",
    sections: [
      { title: "Responsable", body: ownerData },
      {
        title: "Lo que nos escribes",
        body: (
          <>
            <p>
              El formulario nos manda tu nombre, tu correo, por dónde quieres empezar y, si los
              rellenas, tu empresa y tu mensaje. Los usamos para contestarte y, si seguimos adelante,
              preparar el presupuesto. Sin el nombre, el correo y esa opción no se puede enviar.
            </p>
            <p>
              La base legal es que nos lo pides tú: son los pasos previos a un posible contrato
              (artículo 6.1.b del RGPD).
            </p>
            <p>Los mensajes los guardamos {owner.messageRetention}.</p>
          </>
        ),
      },
      {
        title: "El contador de visitas",
        body: (
          <>
            <p>
              Contamos las visitas con un sistema propio. De cada página vista guardamos el día y la
              hora, la página, la web o la campaña de la que vienes, el tipo de dispositivo y un código
              que sale de tu IP y tu navegador. Ese código cambia cada día, así que no sirve para
              reconocerte si vuelves otro día.
            </p>
            <p>
              La IP y el navegador no se guardan: se usan en el momento para calcular el código, y la
              IP también para frenar abusos. Las visitas se borran a los 400 días. Si tu navegador
              pide no ser rastreado, no te contamos.
            </p>
            <p>
              La base legal es nuestro interés legítimo en saber qué páginas se leen (artículo 6.1.f
              del RGPD). Puedes oponerte escribiéndonos o activando esa opción en tu navegador.
            </p>
          </>
        ),
      },
      {
        title: "Quién más los trata",
        body: (
          <>
            <ul>
              <li>Railway: recibe el formulario y las visitas.</li>
              <li>Resend: nos hace llegar por correo lo que escribes en el formulario.</li>
              <li>{owner.mailbox}: el buzón donde lo leemos.</li>
              <li>
                GitHub: aloja esta web y registra la IP de quien la visita por seguridad, según su
                propia política.
              </li>
            </ul>
            <p>
              Railway, Resend y GitHub son empresas de Estados Unidos y pueden tratar los datos allí.
              Railway y Resend lo cubren con las cláusulas contractuales tipo de la Comisión Europea,
              que están en sus contratos de tratamiento de datos (
              <a href="https://railway.com/legal/dpa" target="_blank" rel="noopener noreferrer">
                Railway
              </a>{" "}
              y{" "}
              <a href="https://resend.com/legal/dpa" target="_blank" rel="noopener noreferrer">
                Resend
              </a>
              ).
            </p>
          </>
        ),
      },
      {
        title: "Cookies",
        body: <p>Esta web no usa cookies ni guarda nada en tu navegador.</p>,
      },
      {
        title: "Tus derechos",
        body: (
          <>
            <p>
              Puedes pedirnos ver tus datos, corregirlos, borrarlos, limitar su uso, llevártelos u
              oponerte a que los usemos. Escríbenos a {email} y dinos qué necesitas.
            </p>
            <p>
              Si crees que no lo hemos hecho bien, puedes reclamar ante la{" "}
              <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">
                Agencia Española de Protección de Datos
              </a>
              .
            </p>
          </>
        ),
      },
    ],
  },
];

/** Vacío mientras falten datos del titular: sin páginas en la exportación. */
export const legalPages = legalReady ? pages : [];

export function getLegalPage(slug: string): LegalPageData | undefined {
  return legalPages.find((p) => p.slug === slug);
}
