/**
 * Datos del titular para el aviso legal y la privacidad. Es el único sitio donde van.
 *
 * Mientras falte uno, no se publica nada: ni /aviso-legal, ni /privacidad, ni sus
 * enlaces del pie, ni la frase del formulario. Con todos puestos, sale todo a la vez.
 */
export const owner = {
  /** Nombre y apellidos, o razón social. */
  name: "",
  /** NIF. */
  taxId: "",
  /** Domicilio completo. */
  address: "",
  /** Proveedor del buzón al que llega el formulario (el CONTACT_TO de Railway). Por ejemplo, «Google (Gmail)». */
  mailbox: "",
  /** Hasta cuándo se guardan los mensajes. Completa la frase «Los mensajes los guardamos…». */
  messageRetention: "",
};

/** Solo si es una sociedad inscrita: registro, tomo, folio y hoja. Es opcional. */
export const registry = "";

export const legalReady = Object.values(owner).every((value) => value.trim() !== "");

export const legalLinks = legalReady
  ? [
      { label: "Aviso legal", href: "/aviso-legal" },
      { label: "Privacidad", href: "/privacidad" },
    ]
  : [];
