// Contenido de la página /humand. Fuente literal: docs/11-unidad-mercado-libre.md
// Fedes es partner de referidos: no decir que Fedes vende ni implementa Humand, ni sugerir que
// cobra la licencia. El acompañamiento es un servicio propio de Fedes y se presupuesta aparte.

export const humand = {
  // [CONFIRMAR] Metadatos propuestos al construir (el documento no los define).
  meta: {
    title: 'Humand con Fedes | Fedes Consultora',
    description:
      'Humand reúne comunicación interna, onboarding, capacitación y documentos de tu gente en una app. En Fedes te acompañamos para que la adopción funcione.',
  },

  hero: {
    eyebrow: 'Humand',
    title: 'Tu equipo conectado en una sola app, con Humand y Fedes',
    body: 'Humand reúne comunicación interna, onboarding, capacitación y documentos de tu gente en una app. En Fedes analizamos cómo se organiza tu empresa, te presentamos al equipo de Humand y te acompañamos para que la adopción funcione.',
    // Las consultas llegan a Fedes y Fedes deriva a Humand. Si Humand da un link o formulario
    // de referido, reemplazar este href.
    cta: { label: 'Quiero una demo', href: '/contacto?ruta=Humand' },
  },

  queHacemos: {
    eyebrow: 'Qué hacemos',
    items: [
      { title: 'Diagnóstico de organización', body: 'procesos, comunicación y necesidades de tu equipo.' },
      {
        title: 'Presentación a Humand',
        body: 'te conectamos con el equipo de Humand para la demo, la propuesta y la implementación.',
      },
      {
        title: 'Acompañamiento',
        body: 'alineamos procesos y comunicación interna para que tu equipo use la app de verdad.',
      },
    ],
  },

  paraQuien: {
    eyebrow: 'Para quién es',
    body: 'Empresas con equipos en planta, locales o calle que no están frente a una computadora, y empresas que usan muchas herramientas sueltas para gestionar a su gente.',
  },

  porQue: {
    eyebrow: 'Por qué con Fedes',
    body: 'Somos partners de Humand y la sumamos a nuestra ruta de organización, para que la herramienta acompañe un cambio real en la empresa.',
  },

  cierre: {
    title: 'Pedí una demo y te mostramos cómo funcionaría en tu empresa.',
    cta: { label: 'Quiero una demo', href: '/contacto?ruta=Humand' },
  },
};
