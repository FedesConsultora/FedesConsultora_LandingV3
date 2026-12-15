// Contenido de la página /mercado-libre. Fuente literal: docs/11-unidad-mercado-libre.md
// Sin precios, sin nombres de clientes, sin logo ni sello oficial de Mercado Libre.
// El link de autorización de partners NO va acá: se envía al cliente después del diagnóstico.

export interface Item {
  title: string;
  body: string;
}

export const mercadoLibre = {
  meta: {
    title: 'Gestión de cuentas de Mercado Libre | Fedes Consultora',
    description:
      'Gestionamos tu cuenta de Mercado Libre y ordenamos la empresa que está detrás: catálogo, Mercado Ads, Full y estrategia. Pedí tu diagnóstico sin cargo.',
  },

  hero: {
    eyebrow: 'Mercado Libre',
    title: 'Tu cuenta de Mercado Libre, gestionada con la mirada de toda tu empresa.',
    body: 'En Fedes no solo gestionamos tu cuenta: ordenamos la empresa que está detrás. Catálogo, publicaciones, Mercado Ads y logística, conectados con tu estrategia comercial, tus finanzas y tu tecnología.',
    cta: { label: 'Pedí tu diagnóstico sin cargo', href: '#diagnostico' },
  },

  propuesta: {
    title: 'Vender más en Mercado Libre empieza afuera de Mercado Libre',
    body: 'Una cuenta que crece necesita stock ordenado, precios que cierren, un equipo que responda y números claros. Por eso combinamos la operación diaria de tu cuenta con la consultoría de negocio que Fedes hace hace más de 5 años: marca, comercial, organización y finanzas.',
  },

  servicios: {
    eyebrow: 'Servicios',
    gestion: {
      title: 'Gestión integral de tu cuenta',
      items: [
        { title: 'Catálogo y publicaciones', body: 'alta, optimización de títulos, fichas técnicas, fotos y variantes.' },
        { title: 'Mercado Ads', body: 'campañas, presupuesto y seguimiento del retorno.' },
        { title: 'Mercado Envíos Full y logística', body: 'planificación de stock y envíos.' },
        { title: 'Reputación y atención', body: 'preguntas, reclamos y métricas para cuidar tu calificación.' },
        { title: 'Automatización y reportes', body: 'tareas repetitivas automatizadas y tablero con tus números.' },
      ] as Item[],
    },
    suman: {
      title: 'Servicios que se suman a tu cuenta',
      items: [
        {
          title: 'Tienda Nube',
          body: 'tu tienda propia, minorista o mayorista, conectada con tu operación. Somos partners de Tienda Nube.',
          href: '/tienda-nube',
        },
        { title: 'Publicidad y redes', body: 'pauta y contenido fuera de Mercado Libre.' },
        {
          title: 'Tecnología',
          body: 'software de stock, desarrollo a medida y Vaddar, nuestro sistema de gestión.',
          // Regla de CLAUDE.md: Vaddar se presenta siempre como versión beta.
          badge: 'Vaddar en versión beta',
        },
        {
          title: 'Consultoría de empresa',
          body: 'rutas de marca, comercial, organización y finanzas, también para tus locales físicos.',
          href: '/onboardings',
        },
      ] as (Item & { href?: string; badge?: string })[],
    },
  },

  proceso: {
    eyebrow: 'Cómo trabajamos',
    pasos: [
      {
        title: 'Diagnóstico sin cargo',
        body: 'revisamos tu cuenta, tu catálogo y tus números, y te decimos dónde está la oportunidad.',
      },
      {
        title: 'Acceso seguro a tu cuenta',
        body: 'nos autorizás desde el link oficial de partners de Mercado Libre, sin compartir contraseñas.',
      },
      { title: 'Plan', body: 'definimos objetivos, prioridades y qué servicios necesitás.' },
      {
        title: 'Gestión',
        body: 'operamos tu cuenta todos los días, con un responsable de Fedes a cargo de la relación.',
      },
      { title: 'Medición', body: 'reporte mensual con ventas, inversión y próximos pasos.' },
    ] as Item[],
  },

  paraQuien: {
    eyebrow: 'Para quién es',
    items: [
      'Marcas y fabricantes que ya venden en Mercado Libre y quieren crecer con orden.',
      'Empresas que venden en Mercado Libre, en su tienda online y en locales, y necesitan que todo hable entre sí.',
      'Negocios que quieren empezar en Mercado Libre con una estrategia desde el día uno.',
    ],
  },

  porQue: {
    eyebrow: 'Por qué Fedes',
    // «Empresa B certificada» figura en el documento de la unidad, pero CLAUDE.md prohíbe
    // mencionar la certificación hasta confirmar su estado (docs/08-pendientes.md). No se publica.
    items: [
      { title: 'Empresa completa, no solo la cuenta', body: 'vemos tu negocio entero, no solo las publicaciones.' },
      { title: 'Método con entregables', body: 'cada etapa tiene objetivos y resultados medibles.' },
      { title: 'Tecnología propia', body: 'automatizamos y desarrollamos herramientas para tu operación.' },
    ] as Item[],
    partners: 'Partners de Mercado Libre (consultoría), Tienda Nube y Humand.',
  },

  // Bloque «Casos»: reservado hasta tener autorización escrita de clientes. No se renderiza.

  cierre: {
    title: '¿Querés saber cuánto más puede vender tu cuenta?',
    body: 'Pedí un diagnóstico sin cargo y te mostramos dónde están las oportunidades.',
  },

  form: {
    submit: 'Quiero mi diagnóstico',
    labels: {
      nombre: 'Nombre y apellido',
      empresa: 'Empresa',
      email: 'Email',
      telefono: 'Teléfono',
      tienda: 'Link a tu tienda de Mercado Libre',
      facturacion: 'Facturación mensual en Mercado Libre',
    },
    tiendaAyuda: 'Si todavía no vendés en Mercado Libre, dejalo vacío.',
    // [CONFIRMAR] Rangos provisorios: el documento pide el dato pero no define los rangos.
    // Validar con Federico antes de publicar (docs/08-pendientes.md).
    facturacionPlaceholder: 'Elegí un rango',
    facturacionOptions: [
      'Todavía no vendo en Mercado Libre',
      'Hasta $10 millones',
      'Entre $10 y $50 millones',
      'Entre $50 y $200 millones',
      'Más de $200 millones',
    ],
  },
};

// Valor de «¿Qué querés resolver?» con el que entran al panel los leads de esta página.
export const RESOLVER_MERCADO_LIBRE = 'Mercado Libre';
