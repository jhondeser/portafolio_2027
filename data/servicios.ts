// Textos de /servicios (pública, sin precios) y /planes-pdf (privada, con precios).
// Edita aquí: las dos páginas leen de este archivo.

export const site = {
  // Dominio publicado. Si compras un dominio propio, cámbialo aquí (afecta a SEO, sitemap y enlaces)
  baseUrl: "https://portafolio-2027-nine.vercel.app",
  whatsapp: "34661409658", // formato internacional, sin "+" ni espacios
  areaServed: ["Valencia", "Burjassot", "L'Horta Nord", "Comunitat Valenciana"],
};

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const hero = {
  kicker: "Diseño web · Valencia y Burjassot",
  title: ["Tu negocio,", "encontrado", "y elegido."],
  intro:
    "Webs para negocios locales: que te encuentren en Google, vean tu trabajo y te escriban por WhatsApp. Lista en días, no en meses.",
  from: "Desde 300 €",
  waMessage: "Hola Jhonatan, tengo un negocio y me interesa una web.",
};

export type PlanId = "presencia" | "escaparate" | "autonomo";

export interface Plan {
  id: PlanId;
  name: string;
  promise: string; // lo que gana el cliente
  benefits: string[];
  idealFor: string;
  recommended?: boolean;
  // Solo /planes-pdf
  price: number; // € sin IVA
  delivery: string;
  revisions: number;
  difference: string;
}

export const plans: Plan[] = [
  {
    id: "presencia",
    name: "Presencia",
    promise: "Que te encuentren y te llamen.",
    benefits: [
      "Apareces cuando buscan tu oficio en tu zona",
      "Te escriben por WhatsApp o te llaman con un toque",
      "Llegan a tu puerta con Google Maps y tu horario",
      "Se ve perfecta en el móvil, que es donde te buscan",
    ],
    idealFor: "Oficios y negocios que viven del teléfono.",
    price: 300,
    delivery: "5–7 días",
    revisions: 2,
    difference: "Una página completa con todo lo necesario para que te encuentren y te contacten.",
  },
  {
    id: "escaparate",
    name: "Escaparate",
    promise: "Que vean tu trabajo antes de llamarte.",
    benefits: [
      "Todo lo de Presencia",
      "Galería de trabajos, platos o servicios",
      "El cliente llega convencido: ya ha visto lo que haces",
      "Tus mejores fotos, ordenadas y rápidas de cargar",
    ],
    idealFor: "Reformas, estética, barberías, restaurantes.",
    price: 400,
    delivery: "7–10 días",
    revisions: 2,
    difference: "Añade una galería para enseñar trabajos, platos o servicios con fotos reales.",
  },
  {
    id: "autonomo",
    name: "Negocio autónomo",
    promise: "Cambia tú la carta, los precios o las fotos, sin depender de nadie.",
    benefits: [
      "Todo lo de Escaparate",
      "Panel sencillo para editar desde el móvil",
      "Actualizas carta, precios y galería en minutos",
      "Sin esperar ni pagar por cada cambio",
    ],
    idealFor: "Cartas que cambian, precios de temporada, catálogos vivos.",
    recommended: true,
    price: 700,
    delivery: "2–3 semanas",
    revisions: 3,
    difference:
      "Añade un panel de administración: el cliente edita carta, precios, servicios y galería. Incluye 30 min de formación.",
  },
];

export interface Sector {
  name: string;
  covers: string;
  shows: string;
  demoName: string; // negocio ficticio de la demo
  href: string; // TODO: URL de la demo publicada. Vacío = botón "te la enseño" por WhatsApp
  palette: [string, string, string]; // fondo, texto, acento de la plantilla
}

// Para añadir un nicho (oficios, reformas…), añade un objeto aquí cuando su demo esté publicada.
export const sectors: Sector[] = [
  {
    name: "Negocios con cita",
    covers: "Barberías, peluquerías, estética, uñas, fisio",
    shows: "Servicios con precio y duración, equipo, galería de trabajos y reserva de cita por WhatsApp.",
    demoName: "Navaja Club",
    href: "https://web-negocios-cita.vercel.app",
    palette: ["#111214", "#f2eee7", "#c9a46b"],
  },
  {
    name: "Hostelería",
    covers: "Restaurantes, bares, cafeterías",
    shows: "Carta interactiva con filtros de alérgenos y dieta, horario en directo y reservas por WhatsApp.",
    demoName: "Llar",
    href: "https://web-restaurantes-2027.vercel.app/es/carta",
    palette: ["#141210", "#f3ede2", "#e0562b"],
  },
  {
    name: "Profesionales",
    covers: "Arquitectura, ingeniería, diseño",
    shows: "Portfolio de proyectos con fichas, servicios por fases y contacto por tipo de encargo.",
    demoName: "Ferrer Arquitectura",
    href: "https://web-arquitectura-2027.vercel.app",
    palette: ["#f4f1ec", "#1a1917", "#b5532e"],
  },
  {
    name: "Creativos",
    covers: "Fotografía, vídeo, filmmakers",
    shows: "Galería y showreel a pantalla completa, trabajos por categoría y versión en inglés.",
    demoName: "Julián Ríos",
    href: "", // TODO: URL de la demo de fotógrafo cuando la publiques
    palette: ["#0e0e0d", "#efebe4", "#d9442b"],
  },
];

export const steps = [
  {
    title: "La ves antes de pagar",
    text: "Preparo una versión de tu web con tu nombre, tus fotos y tus servicios. Te la enseño en el móvil antes de que decidas nada.",
  },
  { title: "50 % para empezar", text: "Si te convence, eliges plan y empezamos. Precio cerrado, sin sorpresas." },
  { title: "Lista en días", text: "Ajustamos los detalles contigo y la dejo funcionando en tu dominio." },
  { title: "50 % al publicar", text: "Pagas el resto cuando tu web ya está en línea." },
];

export const maintenance = {
  title: "Tu web, siempre encendida.",
  text: "Una cuota mensual pequeña cubre todo lo que una web necesita para seguir funcionando. Te la detallo con el presupuesto.",
  items: ["Alojamiento rápido", "Dominio y https", "Copias de seguridad", "Actualizaciones de seguridad", "Cambios pequeños"],
};

export const faq = [
  {
    q: "¿La web es mía?",
    a: "Sí. El dominio se registra a tu nombre y los textos, fotos y logo son tuyos. Si un día lo dejas, te paso el dominio y una copia.",
  },
  {
    q: "Ya tengo Instagram, ¿para qué quiero una web?",
    a: "Instagram no te pone en Google ni en Maps cuando alguien busca tu servicio en tu zona. La web sí, y le da al cliente tu horario, tus precios y un botón para escribirte.",
  },
  {
    q: "¿Cuánto tarda?",
    a: "Entre unos días y tres semanas según el plan, contando desde que tengo tus fotos y textos. La primera versión ya te la enseño antes de empezar.",
  },
];

export const businessTypes = ["Restaurante o bar", "Oficio o reformas", "Barbería o estética", "Profesional", "Otro"];
export const presenceOptions = ["Tengo web", "Solo Instagram", "Nada todavía"];

// ---------------------------------------------------------------- /planes-pdf

export const comparison: { label: string; values: [boolean | string, boolean | string, boolean | string] }[] = [
  { label: "Web a medida con tu nombre, logo, colores y fotos", values: [true, true, true] },
  { label: "Botones de WhatsApp y llamada", values: [true, true, true] },
  { label: "Google Maps, dirección y horario", values: [true, true, true] },
  { label: "SEO local y revisión de tu ficha de Google", values: [true, true, true] },
  { label: "Textos legales básicos (aviso legal, privacidad, cookies)", values: [true, true, true] },
  { label: "Dominio y certificado https configurados", values: [true, true, true] },
  { label: "Galería de trabajos, platos o servicios", values: [false, true, true] },
  { label: "Panel para editar carta, precios y fotos", values: [false, false, true] },
  { label: "Formación para usar el panel", values: [false, false, "30 min"] },
  { label: "Rondas de cambios incluidas", values: ["2", "2", "3"] },
  { label: "Plazo de entrega*", values: ["5–7 días", "7–10 días", "2–3 semanas"] },
];

export const pricing = {
  vat: "Precios sin IVA (21 % no incluido).",
  launch: "Precios de lanzamiento",
  // TODO: ajusta la fecha o el número de clientes
  validity: "válidos hasta el 31/03/2027 o para los 5 primeros clientes",
};

export const maintenancePlan = {
  // € / mes sin IVA según el plan contratado
  monthly: { presencia: 20, escaparate: 20, autonomo: 30 } as Record<PlanId, number>,
  annualMonthsPaid: 10, // pago anual: 12 meses al precio de 10
  includes: [
    "Alojamiento rápido y seguro",
    "Renovación del dominio (.es o .com) y certificado https",
    "Copias de seguridad periódicas",
    "Actualizaciones de seguridad y aviso si la web se cae",
    "Hasta 2 cambios pequeños al mes (textos, horario, una foto)",
    "Soporte por WhatsApp en horario laboral, respuesta en 48 h",
  ],
  why: "El plan con panel lleva base de datos, almacenamiento de imágenes y cuentas de acceso, por eso su cuota es mayor.",
  excludes: "No incluye rediseños, secciones nuevas, sesiones de fotos ni publicidad: se presupuestan aparte.",
  terms:
    "Obligatorio para tener la web en línea. Empieza al publicar, sin permanencia: se cancela avisando con 30 días. Los cambios pequeños no se acumulan.",
};

export const conditions = [
  {
    title: "Pago",
    text: "50 % al aceptar el presupuesto y 50 % al publicar. Si la web está terminada y en 30 días no se publica por falta de contenido o de respuesta, se factura el segundo 50 %.",
  },
  {
    title: "Plazos",
    text: "*Cuentan desde que recibo todo el contenido. Si llega por partes, el plazo empieza con la última entrega.",
  },
  {
    title: "Rondas de cambios",
    text: "Una ronda es una lista de cambios enviada de una vez. Lo que salga del plan o supere las rondas incluidas se presupuesta antes de hacerlo.",
  },
  {
    title: "Propiedad",
    text: "El dominio se registra a nombre del cliente y el contenido es suyo. Si deja el mantenimiento, le transfiero el dominio y una copia de la web.",
  },
];

export const clientProvides = [
  "Logo en buena calidad (vectorial o PNG grande)",
  "Fotos reales del negocio y del trabajo (8–15 para la galería)",
  "Servicios o carta con precios",
  "Horario, dirección, teléfono y WhatsApp",
  "Datos para el aviso legal: nombre o razón social, NIF y dirección",
  "Acceso a tu ficha de Google y al dominio, si ya los tienes",
];
