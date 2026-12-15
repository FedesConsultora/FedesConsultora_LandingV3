// Contenido de la página /tienda-nube. Fuente literal: docs/11-unidad-mercado-libre.md
// Sin precios ni promociones de planes: cambian seguido y los muestra Tienda Nube al entrar con el link.

// Link de afiliado de Fedes: lo usan todos los botones de crear tienda.
export const AFILIADO_TIENDA_NUBE = 'https://www.tiendanube.com/partners/fedesagency';

export const tiendaNube = {
  // [CONFIRMAR] Metadatos propuestos al construir (el documento no los define).
  meta: {
    title: 'Tienda Nube con Fedes como partner | Fedes Consultora',
    description:
      'Te ayudamos a crear, diseñar y hacer crecer tu tienda propia en Tienda Nube, minorista o mayorista, conectada con Mercado Libre, tus locales y tu gestión.',
  },

  hero: {
    eyebrow: 'Tienda Nube',
    title: 'Tu tienda online en Tienda Nube, con Fedes como partner',
    body: 'Te ayudamos a crear, diseñar y hacer crecer tu tienda propia, minorista o mayorista, conectada con Mercado Libre, tus locales y tu gestión.',
    cta: { label: 'Creá tu tienda', href: AFILIADO_TIENDA_NUBE },
  },

  queHacemos: {
    eyebrow: 'Qué hacemos',
    items: [
      {
        title: 'Puesta en marcha',
        body: 'alta de la tienda, diseño sobre plantilla, carga de catálogo, medios de pago y envíos.',
      },
      { title: 'Tienda mayorista', body: 'listas de precios, mínimos de compra y catálogo para clientes B2B.' },
      { title: 'Integración con Mercado Libre y stock', body: 'un solo catálogo y stock para todos tus canales.' },
      { title: 'Gestión y crecimiento', body: 'publicidad, redes, campañas y reporte mensual.' },
    ],
  },

  porQue: {
    eyebrow: 'Por qué con Fedes',
    body: 'Somos partners oficiales de Tienda Nube y miramos tu negocio entero, no solo la tienda.',
  },

  cierre: {
    conTienda: {
      title: '¿Ya tenés tienda?',
      body: 'Pedí un diagnóstico sin cargo.',
      cta: { label: 'Pedí un diagnóstico sin cargo', href: '/contacto?ruta=Tienda%20Nube' },
    },
    sinTienda: {
      title: '¿Todavía no?',
      body: 'Creala con nuestro link y te acompañamos desde el primer día.',
      cta: { label: 'Creá tu tienda', href: AFILIADO_TIENDA_NUBE },
    },
  },
};
