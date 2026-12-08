import { LOGOS, SITE_URLS } from "../assets";
import type { ChooseSection, FeaturedProject, MoreProject, Track } from "../types";

export const choose: ChooseSection = {
  heading: "Avoex crea sitios web, campañas de marketing y software a medida",
  question: "¿Qué necesitas?",
  web: {
    title: "Un sitio web y una campaña de marketing",
    description: "Webs de empresa, tiendas online, SEO y campañas publicitarias que te traen clientes.",
    price: "Desde 120 €",
    cta: "Webs y marketing",
    points: ["Sitios web y tiendas online", "Campañas en Google y Meta", "SEO e identidad de marca"],
  },
  software: {
    title: "Software o un sistema de automatización",
    description: "Plataformas a medida, sistemas internos y automatizaciones con IA que ahorran horas a tu equipo cada semana.",
    price: "Propuesta cerrada en 48 horas",
    cta: "Software y automatización",
    points: ["Software a medida y SaaS", "Automatizaciones con IA", "Integraciones y seguridad"],
  },
};

export const tracks: { web: Track; software: Track } = {
  web: {
    label: "Webs",
    meta: {
      title: "Sitios web y tiendas online desde 120 €, campañas de marketing | Avoex",
      description:
        "Webs rápidas desde 120 €, tiendas online, SEO y campañas en Google y Meta. Mira nuestros proyectos en vivo y recibe una propuesta cerrada en 48 horas.",
    },
    hero: {
      title: "Webs y campañas que te traen clientes.",
      subtitle:
        "Desde una web de empresa de una página hasta una tienda online completa con pagos y envíos — diseñada, construida y promocionada por un equipo senior.",
      priceLabel: "Webs desde",
      price: "120 €",
      priceNote: "El precio final depende de páginas y funciones. Recibes una propuesta cerrada en 48 horas.",
      primary: "Pedir propuesta",
      secondary: "Ver nuestras webs",
    },
    offer: {
      nav: "Qué ofrecemos",
      title: "Qué ofrecemos",
      subtitle: "Todo lo que un negocio necesita para que lo encuentren online y vender — en un solo lugar.",
      items: [
        {
          title: "Sitios web",
          description: "Webs rápidas, pensadas para móvil, fáciles de actualizar y preparadas para posicionar.",
          bullets: ["Webs de empresa y landing pages", "Contenido multilingüe", "Edición sencilla", "Dominio y hosting"],
        },
        {
          title: "Tiendas online",
          description: "Tiendas que cobran y envían — con un panel de administración cómodo de usar.",
          bullets: ["Pago con tarjeta vía Stripe", "Envío por mensajería y taquillas", "Pedidos y stock", "Códigos promocionales y cajas regalo"],
        },
        {
          title: "Campañas de marketing",
          description: "Campañas de pago y contenido que convierten visitas en consultas y ventas.",
          bullets: ["Google Ads y Meta Ads", "Contenido para redes sociales", "Páginas de campaña", "Seguimiento de conversiones"],
        },
        {
          title: "SEO y visibilidad",
          description: "SEO técnico desde el primer día, para que te encuentren en Google y en buscadores con IA.",
          bullets: ["Velocidad y Core Web Vitals", "Perfil de empresa en Google", "Datos estructurados", "Search Console y Analytics"],
        },
        {
          title: "Identidad de marca",
          description: "Una imagen reconocible en tu web, redes y material impreso.",
          bullets: ["Logo y colores", "Tipografía", "Manual de marca", "Plantillas para redes"],
        },
        {
          title: "Mantenimiento y soporte",
          description: "Seguimos después del lanzamiento: actualizaciones, copias de seguridad y los pequeños cambios que necesites.",
          bullets: ["Actualizaciones y copias", "Monitorización de seguridad", "Cambios de contenido", "Respuesta rápida"],
        },
      ],
    },
    work: {
      title: "Webs que hemos lanzado",
      subtitle: "Tiendas online, webs de reservas y sitios de empresa que están en vivo y trabajando para nuestros clientes.",
    },
    contactService: "website",
  },
  software: {
    label: "Software",
    meta: {
      title: "Software a medida, SaaS y automatización con IA | Avoex",
      description:
        "Plataformas a medida, sistemas de gestión internos, automatizaciones con IA e integraciones — de un equipo senior. Propuesta cerrada en 48 horas.",
    },
    hero: {
      title: "Software y automatizaciones que hacen el trabajo por ti.",
      subtitle:
        "Plataformas de formación, sistemas de gestión, SaaS y pipelines de IA — desde el primer taller hasta producción y más allá.",
      priceLabel: "Propuesta cerrada en",
      price: "48 h",
      priceNote: "Primero una llamada gratuita de 30 minutos. Luego alcance, plazos y precio claros antes de escribir una línea de código.",
      primary: "Reservar llamada gratuita",
      secondary: "Ver nuestros sistemas",
    },
    offer: {
      nav: "Qué ofrecemos",
      title: "Qué ofrecemos",
      subtitle: "Sistemas que gestionan tus operaciones, conectan tus herramientas y automatizan el trabajo repetitivo.",
      items: [
        {
          title: "Software a medida",
          description: "Sistemas internos construidos según cómo funciona de verdad tu negocio.",
          bullets: ["Sistemas de gestión y CRM", "Paneles de administración y dashboards", "Roles y permisos", "Registros de auditoría"],
        },
        {
          title: "Automatizaciones con IA",
          description: "Pipelines que escriben, ordenan y publican — con revisión humana donde importa.",
          bullets: ["Generación y publicación de contenido", "Procesamiento de documentos", "Asistentes y chatbots con IA", "Automatización de procesos"],
        },
        {
          title: "SaaS y plataformas",
          description: "Productos en los que tus clientes inician sesión y por los que pagan.",
          bullets: ["Plataformas de e-learning", "Suscripciones y créditos", "Multilingüe", "Arquitectura escalable"],
        },
        {
          title: "Integraciones y APIs",
          description: "Tus herramientas hablando entre sí, sin copiar y pegar.",
          bullets: ["Pagos y facturación", "Mensajería y logística", "Email, SMS y WhatsApp", "Zoom, CRM y ERP"],
        },
        {
          title: "Datos y analítica",
          description: "Cifras en las que puedes confiar, en tiempo real.",
          bullets: ["Dashboards en tiempo real", "Informes y exportaciones", "Pipelines de datos", "Análisis con IA"],
        },
        {
          title: "Seguridad e infraestructura",
          description: "Sistemas que no se caen, van rápido y protegen los datos.",
          bullets: ["Ciberseguridad y RGPD", "Hosting en la nube y DevOps", "Monitorización y copias", "Optimización del rendimiento"],
        },
      ],
    },
    work: {
      title: "Sistemas que hemos construido",
      subtitle: "Desde una academia de esgrima hasta una de las mayores redacciones de Turquía — plataformas y automatizaciones en producción.",
    },
    contactService: "software",
  },
};

export const fie: FeaturedProject = {
  id: "fie",
  name: "FIE Fencing Academy",
  location: "Internacional",
  category: "Plataforma de e-learning · LMS",
  summary: "Una academia online para árbitros de esgrima de la FIE, con cursos para equipos médicos, comentaristas de TV y marketing en camino.",
  description:
    "Construimos toda la plataforma: cursos por disciplina, arma y nivel, lecciones en vídeo con seguimiento real del progreso, sesiones en directo por Zoom con códigos de asistencia, exámenes corregidos en el servidor, un sistema de créditos y un panel de administración con registro de auditoría completo — en inglés, francés y español.",
  highlights: [
    "Cursos por disciplina, arma y nivel",
    "Lecciones en vídeo con seguimiento del progreso",
    "Sesiones en directo, códigos de asistencia y exámenes",
    "Créditos, roles y registro de auditoría completo",
  ],
  tags: ["Next.js", "LMS", "PostgreSQL", "Seguridad", "EN / FR / ES"],
  url: SITE_URLS.fie,
  urlLabel: "fie-academy-deploy.vercel.app",
  linkKind: "site",
  logo: LOGOS.fie,
};

export const brushPastWeb: FeaturedProject = {
  id: "brushPastWeb",
  name: "Brush Past",
  location: "Londres, Reino Unido",
  category: "Tienda online · Donaciones · Blog",
  status: "Completado · En vivo",
  summary: "La web completa de una empresa social de Londres que ayuda a personas afectadas por el sinhogarismo y las adicciones a convertir su creatividad en arte e ingresos.",
  description:
    "Una tienda online de cajas regalo, arte para llevar y láminas con pago con tarjeta, una campaña de donaciones donde los visitantes patrocinan a un artista, un journal (blog), una página con la historia de cada artista, páginas de talleres y todas las páginas legales — gestionado desde un panel de administración propio.",
  highlights: [
    "Tienda online con pago vía Stripe",
    "Campaña de donaciones: patrocina a un artista",
    "Journal (blog) e historias de artistas",
    "Talleres, páginas legales y panel de administración",
  ],
  tags: ["Next.js", "E-commerce", "Stripe", "Donaciones", "Blog"],
  url: SITE_URLS.brushPast,
  urlLabel: "brushpast.org",
  linkKind: "site",
  logo: LOGOS.brushPast,
};

export const culte: MoreProject = {
  name: "Culte",
  url: SITE_URLS.culte,
  category: "Peluquería canina · Tienda online",
  description: "Web de una peluquería canina con reservas online y señal, más una tienda de cosmética para mascotas con envío a domicilio y a taquilla.",
};

export const avtoplatformi: MoreProject = {
  name: "STZ Avtoplatformi",
  url: SITE_URLS.avtoplatformi,
  category: "Alquiler",
  description: "Alquiler de remolques portacoches con tablas de precios, solicitudes de reserva y panel de administración.",
};

export const havi: MoreProject = {
  name: "Havi 24",
  url: SITE_URLS.havi,
  category: "Servicio de maquinaria · Plovdiv",
  description: "Reparación y diagnóstico a domicilio de excavadoras y maquinaria de obra, con casos de reparación y formulario de recambios.",
};

export const faqPrice =
  "Depende del alcance. Las webs empiezan desde 120 €, las tiendas online y las campañas se presupuestan según funciones, y el software a medida o las automatizaciones con IA tras una breve llamada. Siempre recibes una propuesta cerrada antes de empezar.";
