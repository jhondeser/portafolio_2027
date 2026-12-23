// Todo el texto del portafolio vive aquí. Edita este archivo y la web se actualiza.

export const profile = {
  name: "Jhonatan Mogollon",
  alias: "JHONDESER",
  role: "Desarrollador full-stack",
  roleSecondary: "Educador tecnológico",
  location: "Valencia, España",
  intro:
    "Construyo productos web con precisión y enseño a otros a construirlos. React, Next.js, IA y automatización, con el mismo cuidado por el detalle que pongo en todo lo que creo.",
  email: "jhonatan.mog2829@gmail.com",
  phone: "+34 661 409 658",
  // Deja vacío ("") lo que no quieras mostrar.
  socials: [
    { label: "Instagram", href: "https://instagram.com/jhondeser" },
    { label: "GitHub", href: "" }, // TODO: pon tu URL de GitHub
    { label: "LinkedIn", href: "" }, // TODO: pon tu URL de LinkedIn
  ],
};

export const manifesto = {
  quote: "El código también es oficio. Pocas piezas, bien hechas, que funcionen cuando nadie mira.",
  sign: "Memento vivere",
};

// ---------------------------------------------------------------- Proyectos
// Para añadir uno: copia un objeto de la lista y cámbialo.
// - featured: true  → aparece también en la portada (recomendado: 3–4 como mucho)
// - category        → sirve para los filtros de /proyectos; usa una de projectCategories
// - href: ""        → se muestra sin enlace (proyecto aún sin publicar)
// El orden en /proyectos es por año, del más reciente al más antiguo.

export const projectCategories = [
  "Plantillas para negocios",
  "Producto",
  "Tiendas y plataformas",
  "Webs profesionales",
  "Marca propia",
] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  slug: string;
  name: string;
  kind: string;
  category: ProjectCategory;
  year: number;
  description: string;
  stack: string[];
  href: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "panel-crm-academias",
    name: "Panel CRM para academias",
    kind: "CRM y panel de administración · demo",
    category: "Producto",
    year: 2026,
    description:
      "Toda la gestión de una academia en un panel: interesados, inscripciones, pedidos y suscripciones, clases, profesores, contenido y automatizaciones. En español e inglés, con datos ficticios.",
    stack: ["Next.js", "React", "Tailwind CSS"],
    href: "https://crm-and-admin-panel.vercel.app",
    featured: true,
  },
  {
    slug: "navaja-club",
    name: "Navaja Club",
    kind: "Barbería · demo para negocios con cita",
    category: "Plantillas para negocios",
    year: 2026,
    description:
      "Plantilla para barberías, peluquerías y estética: servicios con precio y duración, equipo, galería y reserva de cita por WhatsApp. Negocio ficticio.",
    stack: ["Next.js", "React", "Tailwind CSS"],
    href: "https://web-negocios-cita.vercel.app",
    featured: true,
  },
  {
    slug: "llar",
    name: "Llar",
    kind: "Restaurante · demo de hostelería",
    category: "Plantillas para negocios",
    year: 2026,
    description:
      "Plantilla para restaurantes y bares: carta interactiva con filtros de alérgenos y dieta, horario en directo y reservas. Negocio ficticio.",
    stack: ["Next.js", "React", "Tailwind CSS"],
    href: "https://web-restaurantes-2027.vercel.app/es/carta",
    featured: true,
  },
  {
    slug: "ferrer-arquitectura",
    name: "Ferrer Arquitectura",
    kind: "Estudio de arquitectura · demo",
    category: "Plantillas para negocios",
    year: 2026,
    description:
      "Plantilla para arquitectos, ingenieros y diseñadores: modelo 3D que gira con el scroll, proyectos con ficha y servicios por fases. Negocio ficticio.",
    stack: ["Next.js", "React", "Three.js"],
    href: "https://web-arquitectura-2027.vercel.app",
  },
  {
    slug: "kaimana",
    name: "Kaimana",
    kind: "E-commerce deportivo",
    category: "Tiendas y plataformas",
    year: 2026,
    description:
      "Tienda online de deportes outdoor con sistema de reservas para clases privadas y alquiler de material.",
    stack: ["Next.js", "React", "TypeScript"],
    href: "https://kaimana-web.vercel.app",
  },
  {
    slug: "escuela-virtual-it",
    name: "Escuela Virtual IT",
    kind: "Plataforma educativa",
    category: "Tiendas y plataformas",
    year: 2026,
    description:
      "La base de Xhiggs: cursos de programación, diseño de videojuegos, modelado 3D y desarrollo de software para niños y jóvenes.",
    stack: ["Next.js", "React", "MongoDB"],
    href: "https://www.xhiggs.com",
  },
  {
    slug: "portafolio-elvira",
    name: "Portafolio Elvira",
    kind: "Web profesional",
    category: "Webs profesionales",
    year: 2026,
    description:
      "Sitio para una creadora de contenido: muestra su trabajo y centraliza las vías de contacto.",
    stack: ["Next.js", "React", "TypeScript"],
    href: "https://portafolio-elvira-pro.vercel.app",
  },
  {
    slug: "jhondeser-streetwear",
    name: "JHONDESER",
    kind: "Streetwear · marca propia",
    category: "Marca propia",
    year: 2027,
    description:
      "Tienda y manifiesto de mi marca de ropa. Modo noche/día, drops limitados y la estética que también viste este portafolio.",
    stack: ["Next.js", "React", "CSS Modules"],
    href: "https://marca-de-ropa-ten.vercel.app",
    featured: true,
  },
];

/** Todos los proyectos, del más reciente al más antiguo (a igual año, en el orden de la lista). */
export const projectsByDate = [...projects].sort((a, b) => b.year - a.year);

export const stack = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { group: "Datos y pagos", items: ["MongoDB", "Stripe", "Redsys"] },
  { group: "Inteligencia artificial", items: ["Chatbots", "RAG", "Prompt engineering"] },
  { group: "Automatización", items: ["n8n", "HubSpot", "Zoho"] },
  { group: "Entrega", items: ["Vercel", "SEO técnico", "Core Web Vitals"] },
];

export const services = [
  { name: "Desarrollo web", detail: "Landings, webs corporativas y e-commerce.", from: "300 €" },
  { name: "Bots con IA", detail: "Desde FAQ simples hasta asistentes con RAG.", from: "400 €" },
  { name: "CRM e integraciones", detail: "HubSpot, Zoho o un CRM a medida.", from: "400 €" },
  { name: "Automatizaciones n8n", detail: "Flujos que te devuelven horas cada semana.", from: "200 €" },
];

export const process = [
  { title: "Llamada", text: "20–30 min, sin compromiso." },
  { title: "Propuesta", text: "Alcance, plazos y precio cerrado en 48–72 h." },
  { title: "Construcción", text: "Sprints con revisión semanal." },
  { title: "Entrega", text: "Lanzamiento, formación y documentación." },
  { title: "Soporte", text: "30 días de garantía incluidos." },
];

export const about = [
  "Soy colombiano y vivo en Valencia. Programo productos completos, del diseño al despliegue, y me importa tanto cómo se siente una interfaz como lo limpio que queda el código detrás.",
  "Fundé Xhiggs, una plataforma donde niños aprenden programación, diseño 3D, Minecraft, Roblox, robótica e IA, y cofundé el bootcamp Mundo IT. Enseñar me obliga a entender las cosas de verdad.",
];
