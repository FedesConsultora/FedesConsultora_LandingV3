# 11 · Unidad Mercado Libre, Tienda Nube y Humand

Fuente: documento «Unidad Mercado Libre — contenido para la web de Fedes» (Federico Chironi, 11/12/2026, actualizado el 13/12/2026) y tarea #1268 de Vaddar. Los textos de abajo son los que se publican; el código los toma de `src/content/mercado-libre.ts`, `src/content/tienda-nube.ts` y `src/content/humand.ts`.

## Estado

**Sin publicar.** Las tres páginas quedan en la rama `feat/unidad-mercado-libre` hasta que Federico confirme la fecha. Según el plan de la unidad, el anuncio público va después de firmar el acuerdo y avisar a equipos y clientes.

## Qué queda afuera del sitio

- Precios, fees, comisiones, ingresos, márgenes y cualquier monto. Tampoco precios ni promociones de planes de Tienda Nube.
- Nombres de clientes, razones sociales, cantidad de clientes y datos de sus tiendas.
- Acuerdos con socios y nombres de las personas del equipo operativo.
- Comparaciones con competidores, riesgos y plan interno.
- Logos o sellos oficiales de Mercado Libre, hasta confirmar en el panel de partners que Fedes puede usarlos. Fedes sí se presenta como partner de Mercado Libre (consultoría).
- El link de autorización de partners de Mercado Libre: no va como botón público; se envía al cliente después del diagnóstico.
- **Empresa B:** el documento de la unidad lo lista como respaldo («Empresa B certificada»), pero `CLAUDE.md` y `08-pendientes.md` prohíben mencionar la certificación hasta confirmar su estado. No se publica.
- **Casos:** el bloque queda reservado y no se muestra hasta tener casos autorizados por escrito.

## Decisiones de implementación

- URL `/mercado-libre`, con Fedes como marca madre. Los textos usan solo «Fedes» hasta definir el nombre de la unidad.
- Acceso desde el menú principal (el sitio no tiene un menú «Servicios»). El acceso desde la home queda pendiente de texto.
- `/tienda-nube` y `/humand` son páginas propias, enlazadas desde los servicios de `/mercado-libre`.
- El formulario de `/mercado-libre` usa el mismo endpoint y el mismo flujo de dos pasos que Contacto (datos y luego agenda de Google Calendar). El lead entra al panel con «¿Qué querés resolver?» = «Mercado Libre»; el teléfono se guarda como WhatsApp y la tienda y la facturación, en comentarios.
- Los botones de Tienda Nube («¿Ya tenés tienda?») y de Humand («Quiero una demo») llevan a Contacto con el origen marcado (`?ruta=Tienda Nube`, `?ruta=Humand`), para verlo en el panel.

## Página /mercado-libre

### 1. Hero
- **Título:** Tu cuenta de Mercado Libre, gestionada con la mirada de toda tu empresa.
- **Bajada:** En Fedes no solo gestionamos tu cuenta: ordenamos la empresa que está detrás. Catálogo, publicaciones, Mercado Ads y logística, conectados con tu estrategia comercial, tus finanzas y tu tecnología.
- **Botón:** Pedí tu diagnóstico sin cargo

### 2. Propuesta de valor
- **Título:** Vender más en Mercado Libre empieza afuera de Mercado Libre
- Una cuenta que crece necesita stock ordenado, precios que cierren, un equipo que responda y números claros. Por eso combinamos la operación diaria de tu cuenta con la consultoría de negocio que Fedes hace hace más de 5 años: marca, comercial, organización y finanzas.

### 3. Servicios
**Gestión integral de tu cuenta**
- **Catálogo y publicaciones:** alta, optimización de títulos, fichas técnicas, fotos y variantes.
- **Mercado Ads:** campañas, presupuesto y seguimiento del retorno.
- **Mercado Envíos Full y logística:** planificación de stock y envíos.
- **Reputación y atención:** preguntas, reclamos y métricas para cuidar tu calificación.
- **Automatización y reportes:** tareas repetitivas automatizadas y tablero con tus números.

**Servicios que se suman a tu cuenta**
- **Tienda Nube:** tu tienda propia, minorista o mayorista, conectada con tu operación. Somos partners de Tienda Nube.
- **Publicidad y redes:** pauta y contenido fuera de Mercado Libre.
- **Tecnología:** software de stock, desarrollo a medida y Vaddar, nuestro sistema de gestión.
- **Consultoría de empresa:** rutas de marca, comercial, organización y finanzas, también para tus locales físicos.

### 4. Cómo trabajamos
1. **Diagnóstico sin cargo:** revisamos tu cuenta, tu catálogo y tus números, y te decimos dónde está la oportunidad.
2. **Acceso seguro a tu cuenta:** nos autorizás desde el link oficial de partners de Mercado Libre, sin compartir contraseñas.
3. **Plan:** definimos objetivos, prioridades y qué servicios necesitás.
4. **Gestión:** operamos tu cuenta todos los días, con un responsable de Fedes a cargo de la relación.
5. **Medición:** reporte mensual con ventas, inversión y próximos pasos.

### 5. Para quién es
- Marcas y fabricantes que ya venden en Mercado Libre y quieren crecer con orden.
- Empresas que venden en Mercado Libre, en su tienda online y en locales, y necesitan que todo hable entre sí.
- Negocios que quieren empezar en Mercado Libre con una estrategia desde el día uno.

### 6. Por qué Fedes
- **Empresa completa, no solo la cuenta:** vemos tu negocio entero, no solo las publicaciones.
- **Método con entregables:** cada etapa tiene objetivos y resultados medibles.
- **Tecnología propia:** automatizamos y desarrollamos herramientas para tu operación.
- **Partners de Mercado Libre (consultoría), Tienda Nube y Humand.**

### 7. Casos
Bloque reservado, sin publicar.

### 8. Cierre
- **Título:** ¿Querés saber cuánto más puede vender tu cuenta?
- **Bajada:** Pedí un diagnóstico sin cargo y te mostramos dónde están las oportunidades.
- **Formulario:** nombre, empresa, email, teléfono, link a la tienda de Mercado Libre y rango de facturación mensual en Mercado Libre.
- **Botón:** Quiero mi diagnóstico

### SEO
| Campo | Texto |
|---|---|
| Meta title | Gestión de cuentas de Mercado Libre \| Fedes Consultora |
| Meta description | Gestionamos tu cuenta de Mercado Libre y ordenamos la empresa que está detrás: catálogo, Mercado Ads, Full y estrategia. Pedí tu diagnóstico sin cargo. |
| H1 | Tu cuenta de Mercado Libre, gestionada con la mirada de toda tu empresa |
| Palabras clave | gestión de cuentas Mercado Libre, consultora ecommerce, Mercado Ads, Mercado Libre Full |

«agencia Mercado Libre» figura en el documento como palabra clave, pero no se usa en ningún texto visible del sitio (regla de posicionamiento de `CLAUDE.md`).

## Página /tienda-nube

Todos los botones de crear tienda usan el link de afiliado de Fedes: https://www.tiendanube.com/partners/fedesagency

- **Título:** Tu tienda online en Tienda Nube, con Fedes como partner
- **Bajada:** Te ayudamos a crear, diseñar y hacer crecer tu tienda propia, minorista o mayorista, conectada con Mercado Libre, tus locales y tu gestión.
- **Botón principal:** Creá tu tienda (link de afiliado)
- **Qué hacemos**
  - **Puesta en marcha:** alta de la tienda, diseño sobre plantilla, carga de catálogo, medios de pago y envíos.
  - **Tienda mayorista:** listas de precios, mínimos de compra y catálogo para clientes B2B.
  - **Integración con Mercado Libre y stock:** un solo catálogo y stock para todos tus canales.
  - **Gestión y crecimiento:** publicidad, redes, campañas y reporte mensual.
- **Por qué con Fedes:** somos partners oficiales de Tienda Nube y miramos tu negocio entero, no solo la tienda.
- **Cierre:** ¿Ya tenés tienda? Pedí un diagnóstico sin cargo. ¿Todavía no? Creala con nuestro link y te acompañamos desde el primer día.

## Página /humand

Fedes es partner de referidos de Humand: no decir que Fedes vende ni implementa la plataforma, ni sugerir que Fedes cobra la licencia. El acompañamiento es un servicio propio de Fedes. El acuerdo autoriza el logo de Humand en esta página y en «Por qué Fedes».

- **Título:** Tu equipo conectado en una sola app, con Humand y Fedes
- **Bajada:** Humand reúne comunicación interna, onboarding, capacitación y documentos de tu gente en una app. En Fedes analizamos cómo se organiza tu empresa, te presentamos al equipo de Humand y te acompañamos para que la adopción funcione.
- **Botón principal:** Quiero una demo
- **Qué hacemos**
  - **Diagnóstico de organización:** procesos, comunicación y necesidades de tu equipo.
  - **Presentación a Humand:** te conectamos con el equipo de Humand para la demo, la propuesta y la implementación.
  - **Acompañamiento:** alineamos procesos y comunicación interna para que tu equipo use la app de verdad.
- **Para quién es:** empresas con equipos en planta, locales o calle que no están frente a una computadora, y empresas que usan muchas herramientas sueltas para gestionar a su gente.
- **Por qué con Fedes:** somos partners de Humand y la sumamos a nuestra ruta de organización, para que la herramienta acompañe un cambio real en la empresa.
- **Cierre:** Pedí una demo y te mostramos cómo funcionaría en tu empresa.
