// Datos locales - sin Draftbase
// Acá editás tu nombre, proyectos y preguntas. Guardás y se publica solo.

export interface Media {
  url: string;
  altText?: string;
}

export interface Profile {
  name: string;
  headline: string;
  bio: string;
  email: string;
  githubUrl?: string;
  linkedinUrl?: string;
  avatar?: Media;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  year: number;
  cover?: Media;
  body: string;
  liveUrl?: string;
}

export interface Faq {
  question: string;
  answer: string;
  order: number;
}

export interface Entry<T> {
  fields: T;
}

const myProfile: Profile = {
  name: "Merly Briz",
  headline: "Desarrolladora de Software",
  bio: "<p>Hola, soy Merlina Brizuela, egresada de la Tecnicatura en Desarrollo de Software, con orientación en simulaciones.Hago simulaciones, juegos y experiencias interactivas. Me gusta crear mundos con historia, personajes, diseño, narrativa y jugabilidad.</p><p>Trabajo principalmente con Unity, Blender 3d y la implementación de IA. Me interesa seguir creciendo con cada proyecto por lo que sigo capacitandome constantemente.</p>",
  email: "merlinabrizuela@gmail.com",
  githubUrl: "https://github.com/MerlyBriz",
  linkedinUrl: "",
  avatar: {
    url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
    altText: "Merly Briz",
  },
};

const myProjects: Project[] = [
  {
    slug: "Entorno de simulación vial",
    title: "Entorno de simulación vial",
    summary: "Mi primer juego de plataformas basado en la pelicula homonima.",
    year: 2025,
    cover: {
      url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800",
      altText: "Rocky juego",
    },
    body: "<p><strong>Rocky</strong>  Es un juego retro 2d donde jugador encarna al boxeador entrenando y superando obstáculos en las calles de Filadelfia con el objetivo de avanzar hasta el museo de arte de la ciudad. Fue desarrollado en el marco de la materia desarrollo de software de simuladores 2d.</p><p>Lo hice con Construct2, hecho para ordenadores y publicado para que se pueda jugar gratis en el navegador.</p>",
    liveUrl: "https://merlybriz.github.io",
  },
  {
    slug: "Diseño de piezas 3d, Ajedrez",
    title: "Diseño de piezas 3d, Ajedrez",
    summary: "Cambiá este texto por tu segundo proyecto.",
    year: 2026,
    cover: {
      url: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800",
      altText: "Segundo proyecto",
    },
    body: "<p>Acá escribís de qué trata tu segundo proyecto, cómo lo hiciste y qué aprendiste.</p>",
    liveUrl: "",
  },
    {
    slug: "Cementerio 3d",
    title: "Cementerio 3d",
    summary: "Escena completa hecha en Blender 3d con un mausoleo como objeto principal hecha desde el boceto a mano hasta la animación final. ",
    year: 2026,
    cover: {
      url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800",
      altText: "Proyecto 3",
    },
    body: "<p>Acá escribís de qué trata este proyecto.</p>",
    liveUrl: "",
  },
  {
    slug: "Rocky",
    title: "Proyecto 4",
    summary: "Acá poné de qué trata.",
    year: 2026,
    cover: {
      url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800",
      altText: "Proyecto 4",
    },
    body: "<p>Acá escribís de qué trata este proyecto.</p>",
    liveUrl: "",
  },
  {
    slug: "Practicajero",
    title: "Proyecto 5",
    summary: "Acá poné de qué trata.",
    year: 2026,
    cover: {
      url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800",
      altText: "Proyecto 5",
    },
    body: "<p>Acá escribís de qué trata este proyecto.</p>",
    liveUrl: "",
  },
  {
    slug: "Nexo 1: Diseño de casa futurista",
    title: "Nexo 1: Diseño de casa futurista",
    summary: "Acá poné de qué trata.",
    year: 2026,
    cover: {
      url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800",
      altText: "Proyecto 6",
    },
    body: "<p>Acá escribís de qué trata este proyecto.</p>",
    liveUrl: "",
  },
];

const myFaqs: Faq[] = [
  {
    question: "¿Hacés comisiones?",
    answer: "Sí, escribime por mail y lo charlamos.",
    order: 1,
  },
  {
    question: "¿Con qué herramientas trabajás?",
    answer: "Unity, Blender 3d, IA y GitHub.",
    order: 2,
  },
];

export async function getAll<T>(templateId: string): Promise<Entry<T>[]> {
  if (templateId === "profile") return [{ fields: myProfile as unknown as T }];
  if (templateId === "project") return myProjects.map((p) => ({ fields: p as unknown as T }));
  if (templateId === "faq") return myFaqs.map((f) => ({ fields: f as unknown as T }));
  return [];
}

export function url(path = "") {
  const base = import.meta.env.BASE_URL ?? "/";
  return `${base}${path}`.replace(/\/+/g, "/");
}