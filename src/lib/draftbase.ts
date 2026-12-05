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
  gallery?: Media[];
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
  bio: "<p>Hola, soy Merlina Brizuela, egresada de la Tecnicatura en Desarrollo de Software. Me especializo principalmente en simulaciones, juegos y experiencias interactivas. Me gusta crear mundos con historia, personajes, diseño, narrativa y jugabilidad.</p><p>Trabajo sobre todo con Unity, Blender 3d y la implementación de IA. Me interesa seguir creciendo con cada proyecto por lo que sigo capacitandome constantemente.</p>",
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
    slug: "Entorno de Simulación Vial",
    title: "Entorno de Simulación Vial",
    summary: "Blender 3D",
    year: 2026,
    cover: {
      url: "/vial.png",
      altText: "Entorno de Simulación Vial",
    },
    gallery: [
      { url: "/vial2.png", altText: "Entorno de Simulación Vial" },
      { url: "/vial3.png", altText: "Entorno de Simulación Vial" },
    ],
    body: "Escena 3D interactiva desarrollada como base para una simulación vial. Funciona como una herramienta estratégica para la representación urbana, permitiendo evaluar en tiempo real distintos parámetros, escenarios y comportamientos.Incluye elementos modelados en 3D como viviendas, edificios, semáforos, vehículos y peatones, conformando un entorno urbano completo y funcional.",
    liveUrl: "https://merlybriz.github.io",
  },
  {
    slug: "Ajedrez 3D",
    title: "Ajedrez 3D",
    summary: "Fusion Hub",
    year: 2026,
    cover: {
      url: "/ajedrez.png",
      altText: "Ajedrez 3D",
    },
    gallery: [
      { url: "/ajedrez2.png", altText: "Ajedrez 3D" },
      { url: "/ajedrez3.png", altText: "Ajedrez 3D" },
      { url: "/ajedrez4.png", altText: "Ajedrez 3D" },
      { url: "/ajedrez5.png", altText: "Ajedrez 3D" },
      { url: "/ajedrez6.png", altText: "Ajedrez 3D" },
      { url: "/ajedrez7.png", altText: "Ajedrez 3D" },
    ],
    body: "Incluye el diseño completo de las seis piezas principales del ajedrez. Todas fueron modeladas a escala y bajo un mismo lenguaje visual, para que no se perciban como elementos aislados, sino como parte de una misma familia de producto.",
    liveUrl: "",
  },
    {
    slug: "Cementerio 3D",
    title: "Cementerio 3D",
    summary: "Blender 3D",
    year: 2026,
    cover: {
      url: "/mausoleo.png",
      altText: "Cementerio 3D",
    },
    gallery: [
      { url: "/mausoleo2.png", altText: "Cementerio 3D" },
      { url: "/mausoleo3.png", altText: "Cementerio 3D" },
    ],
    body:"Proyecto completo que gira en torno a un mausoleo como pieza central, abarcando desde la conceptualización en papel hasta la animación terminada. Me basé en referencias fotográficas, siguiendo sus lineamientos, y generé los componentes clave en Blender aprovechando sus herramientas y modificadores.",
    liveUrl: "",
  },
  {
    slug: "Rocky",
    title: "Rocky",
    summary: "Construct 2",
    year: 2026,
    cover: {
      url: "/Rocky.png",
      altText: "Rocky",
    },
    gallery: [
      { url: "/rocky2.png", altText: "Rocky" },
      { url: "/rocky3.png", altText: "Rocky" },
      { url: "/rocky4.png", altText: "Rocky" },
      { url: "/rocky6.png", altText: "Rocky" },
    ],
    body:"Es un juego retro 2d donde jugador encarna al boxeador entrenando y superando obstáculos en las calles de Filadelfia con el objetivo de avanzar hasta el museo de arte de la ciudad. Fue desarrollado en el marco de la materia desarrollo de software de simuladores 2d.</p><p>Hecho para ordenadores y publicado en Netlify para que se pueda jugar gratis en el navegador.",
    liveUrl: "https://merlinabrizuela-rocky.netlify.app/",
  },
  {
    slug: "PractiCajero",
    title: "PractiCajero",
    summary: "Unity",
    year: 2026,
    cover: {
      url: "/practicajero.png",
      altText: "PractiCajero",
    },
    gallery: [
      { url: "/practicajero2.png", altText: "Practicajero" },
      { url: "/practicajero3.png", altText: "Practicajero" },
      { url: "/practicajero4.png", altText: "Practicajero" },
    ],
    body: "Es una simulación creada con el objetivo de promover la autonomía digital e inclusión financiera de los usuarios mediante un entorno interactivo, seguro y accesible para el aprendizaje del uso de cajeros automáticos. Los principales destinatarios son adultos mayores en alfabetización digital, personas con discapacidad cognitiva o cualquier persona que desee practicar en un cajero.",
    liveUrl: "",
  },
  {
    slug: "Nexo 1",
    title: "Nexo 1",
    summary: "Unity",
    year: 2026,
    cover: {
<<<<<<< HEAD
      url: "/nexo1.png",
=======
      url: "/nexo1.png",
>>>>>>> a73f97d247b5a0823b7b726a20ece42e1d055e22
      altText: "Nexo 1",
    },
    gallery: [
      { url: "/nexo2.png", altText: "Nexo 1" },
      { url: "/nexo3.png", altText: "Nexo 1" },
      { url: "/nexo4.png", altText: "Nexo 1" },
      { url: "/nexo5.png", altText: "Nexo 1" },
      { url: "/nexo6.png", altText: "Nexo 1" },
      { url: "/nexo7.png", altText: "Nexo 1" },
    ],
    body: "Desarrollo de un recorrido interactivo 3D. Es una simulación virtual orientada a la presentación inmobiliaria y/o de desarrollo urbano de alta gama. El objetivo principal es ofrecer una vivienda futurista donde el usuario no solo observe la arquitectura y el diseño de interiores, sino que experimente la habitabilidad del espacio a través de la interacción directa con la domótica (conjunto de tecnologías aplicadas a la automatización y control inteligente de una vivienda) y los sistemas integrados de la casa.",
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