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
  headline: "Game Developer & Diseñadora",
  bio: "<p>Hola, soy Merly. Hago juegos y experiencias interactivas. Me gusta crear mundos con historia, personajes y jugabilidad.</p><p>Trabajo con Godot, HTML y Canva.</p>",
  email: "tu-mail@gmail.com",
  githubUrl: "https://github.com/MerlyBriz",
  linkedinUrl: "",
  avatar: {
    url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
    altText: "Merly Briz",
  },
};

const myProjects: Project[] = [
  {
    slug: "rocky",
    title: "Rocky",
    summary: "Mi juego de plataformas con historia y personajes.",
    year: 2026,
    cover: {
      url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800",
      altText: "Rocky juego",
    },
    body: "<p><strong>Rocky</strong> es mi proyecto principal. Un juego de plataformas donde tenés que explorar, saltar y descubrir la historia.</p><p>Lo hice con Godot y lo publiqué para que se pueda jugar gratis en el navegador.</p>",
    liveUrl: "https://merlybriz.github.io",
  },
  {
    slug: "mi-segundo-juego",
    title: "Mi segundo juego",
    summary: "Cambiá este texto por tu segundo proyecto.",
    year: 2025,
    cover: {
      url: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800",
      altText: "Segundo proyecto",
    },
    body: "<p>Acá escribís de qué trata tu segundo proyecto, cómo lo hiciste y qué aprendiste.</p>",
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
    answer: "Godot, HTML/CSS/JS, Canva y GitHub.",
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