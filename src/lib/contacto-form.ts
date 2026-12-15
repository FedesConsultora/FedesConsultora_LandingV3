import { contacto } from '../content/contacto';
import { mercadoLibre, RESOLVER_MERCADO_LIBRE } from '../content/mercado-libre';

export type CamposContacto = {
  nombre: string;
  empresa: string;
  email: string;
  cargo: null;
  whatsapp: string | null;
  tamano: string;
  resolver: string;
  ruta_referido: string | null;
  comentarios: string | null;
  gclid: string | null;
  gbraid: string | null;
  wbraid: string | null;
};

// Identificadores de clic de Google Ads. Si llegan mal formados se descartan sin rechazar el
// envío: un dato de medición nunca debe hacer perder un lead.
const ID_CLIC = /^[A-Za-z0-9_-]{1,200}$/;
const CAMPOS_CLIC = ['gclid', 'gbraid', 'wbraid'] as const;

function leerIdClic(form: FormData, campo: (typeof CAMPOS_CLIC)[number]) {
  const valores = form.getAll(campo);
  if (valores.length !== 1 || typeof valores[0] !== 'string') return null;
  const valor = valores[0].trim();
  return ID_CLIC.test(valor) ? valor : null;
}

export type ResultadoContacto =
  | { ok: true; fields: CamposContacto }
  | { ok: false; error: string };

const CONTROL = /[\u0000-\u001F\u007F]/u;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LIMITES = {
  nombre: 200,
  empresa: 200,
  email: 320,
  tamano: 80,
  resolver: 120,
  ruta_referido: 120,
} as const;

type Campo = keyof typeof LIMITES;

// Orígenes de las páginas de unidades (Mercado Libre, Tienda Nube, Humand) que pueden llegar a
// Contacto con «?ruta=». Se guardan en ruta_referido para verlos en el panel; no son opciones de
// «¿Qué querés resolver?» en el formulario de Contacto.
export const REFERIDOS_UNIDADES = ['Mercado Libre', 'Tienda Nube', 'Humand'] as const;
const RUTAS_VALIDAS: readonly string[] = [...contacto.form.resolverOptions, ...REFERIDOS_UNIDADES];

function leerCampo(form: FormData, campo: string, limite: number): { value?: string; error?: string } {
  const valores = form.getAll(campo);
  if (valores.length > 1) return { error: `invalid_${campo}` };
  if (valores.length === 0) return { value: '' };
  const valor = valores[0];
  if (typeof valor !== 'string') return { error: `invalid_${campo}` };
  const limpio = valor.trim();
  if (limpio.length > limite || CONTROL.test(limpio)) return { error: `invalid_${campo}` };
  return { value: limpio };
}

const leerUnico = (form: FormData, campo: Campo) => leerCampo(form, campo, LIMITES[campo]);

function aceptaPrivacidad(form: FormData) {
  const privacidad = form.getAll('privacidad');
  return privacidad.length === 1 && privacidad[0] === 'on';
}

export function honeypotCompleto(form: FormData) {
  const valores = form.getAll('web');
  if (valores.length === 0) return false;
  if (valores.length > 1) return true;
  const valor = valores[0];
  return typeof valor !== 'string' || valor.trim().length > 0;
}

export function parseContactoForm(form: FormData): ResultadoContacto {
  const origen = form.getAll('origen');
  if (origen.length > 1) return { ok: false, error: 'invalid_origen' };
  if (origen.length === 1) {
    if (origen[0] === ORIGEN_MERCADO_LIBRE) return parseMercadoLibreForm(form);
    return { ok: false, error: 'invalid_origen' };
  }

  const leidos = Object.fromEntries(
    (Object.keys(LIMITES) as Campo[]).map((campo) => {
      const r = leerUnico(form, campo);
      return [campo, r];
    }),
  ) as Record<Campo, { value?: string; error?: string }>;

  for (const campo of Object.keys(leidos) as Campo[]) {
    if (leidos[campo].error) return { ok: false, error: leidos[campo].error! };
  }

  for (const campo of ['nombre', 'empresa', 'email', 'tamano', 'resolver'] as const) {
    if (!leidos[campo].value) return { ok: false, error: `missing_${campo}` };
  }

  const email = leidos.email.value!.toLowerCase();
  if (!EMAIL.test(email)) return { ok: false, error: 'invalid_email' };

  const tamano = leidos.tamano.value!;
  if (!(contacto.form.tamanoOptions as readonly string[]).includes(tamano)) {
    return { ok: false, error: 'invalid_tamano' };
  }

  const resolver = leidos.resolver.value!;
  if (!(contacto.form.resolverOptions as readonly string[]).includes(resolver)) {
    return { ok: false, error: 'invalid_resolver' };
  }

  const ruta = leidos.ruta_referido.value || null;
  if (ruta && !RUTAS_VALIDAS.includes(ruta)) {
    return { ok: false, error: 'invalid_ruta_referido' };
  }

  if (!aceptaPrivacidad(form)) return { ok: false, error: 'privacy' };

  return {
    ok: true,
    fields: {
      nombre: leidos.nombre.value!,
      empresa: leidos.empresa.value!,
      email,
      cargo: null,
      whatsapp: null,
      tamano,
      resolver,
      ruta_referido: ruta,
      comentarios: null,
      gclid: leerIdClic(form, 'gclid'),
      gbraid: leerIdClic(form, 'gbraid'),
      wbraid: leerIdClic(form, 'wbraid'),
    },
  };
}

// Formulario de diagnóstico de /mercado-libre (docs/11-unidad-mercado-libre.md). Usa el mismo
// endpoint y el mismo pipeline que Contacto, sin migraciones: el teléfono va a la columna
// whatsapp y la tienda y la facturación, a comentarios. El tamaño de empresa no se pide.
export const ORIGEN_MERCADO_LIBRE = 'mercado-libre';

const LIMITES_ML = {
  nombre: 200,
  empresa: 200,
  email: 320,
  telefono: 40,
  tienda_ml: 300,
  facturacion_ml: 80,
} as const;

const TELEFONO = /^\+?[0-9()\s.-]{6,40}$/;

// Link a la tienda: opcional (quien todavía no vende no tiene). Si viene sin esquema se le agrega https://.
function normalizarTienda(valor: string): string | null {
  const conEsquema = /^https?:\/\//i.test(valor) ? valor : `https://${valor}`;
  try {
    const url = new URL(conEsquema);
    if ((url.protocol !== 'https:' && url.protocol !== 'http:') || !url.hostname.includes('.')) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function parseMercadoLibreForm(form: FormData): ResultadoContacto {
  const leidos = Object.fromEntries(
    (Object.keys(LIMITES_ML) as (keyof typeof LIMITES_ML)[]).map((campo) => [
      campo,
      leerCampo(form, campo, LIMITES_ML[campo]),
    ]),
  ) as Record<keyof typeof LIMITES_ML, { value?: string; error?: string }>;

  for (const r of Object.values(leidos)) {
    if (r.error) return { ok: false, error: r.error };
  }

  for (const campo of ['nombre', 'empresa', 'email', 'telefono', 'facturacion_ml'] as const) {
    if (!leidos[campo].value) return { ok: false, error: `missing_${campo}` };
  }

  const email = leidos.email.value!.toLowerCase();
  if (!EMAIL.test(email)) return { ok: false, error: 'invalid_email' };

  const telefono = leidos.telefono.value!;
  if (!TELEFONO.test(telefono)) return { ok: false, error: 'invalid_telefono' };

  const facturacion = leidos.facturacion_ml.value!;
  if (!(mercadoLibre.form.facturacionOptions as readonly string[]).includes(facturacion)) {
    return { ok: false, error: 'invalid_facturacion_ml' };
  }

  let tienda: string | null = null;
  if (leidos.tienda_ml.value) {
    tienda = normalizarTienda(leidos.tienda_ml.value);
    if (!tienda) return { ok: false, error: 'invalid_tienda_ml' };
  }

  if (!aceptaPrivacidad(form)) return { ok: false, error: 'privacy' };

  const L = mercadoLibre.form.labels;
  const comentarios = [`${L.tienda}: ${tienda ?? 'sin tienda'}`, `${L.facturacion}: ${facturacion}`].join(' · ');

  return {
    ok: true,
    fields: {
      nombre: leidos.nombre.value!,
      empresa: leidos.empresa.value!,
      email,
      cargo: null,
      whatsapp: telefono,
      tamano: 'Sin dato',
      resolver: RESOLVER_MERCADO_LIBRE,
      ruta_referido: RESOLVER_MERCADO_LIBRE,
      comentarios,
      gclid: leerIdClic(form, 'gclid'),
      gbraid: leerIdClic(form, 'gbraid'),
      wbraid: leerIdClic(form, 'wbraid'),
    },
  };
}
