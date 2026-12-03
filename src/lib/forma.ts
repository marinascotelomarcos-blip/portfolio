// Textos de la portada de una sola página (rama change/forma-clara).
// Todo sale de lo que ya decía la web (content.ts, creds.ts): aquí solo se recorta y se reordena. Nada nuevo en cifras ni logros.
import type { Lang } from './content';

/** Dirección del Worker del chat. Vacía = el asistente aún no está conectado. Se rellena al desplegar (ver docs del chat). */
export const CHAT_ENDPOINT = import.meta.env.PUBLIC_CHAT_ENDPOINT ?? '';
/** Vista previa: enseña el chat aunque no haya backend (con aviso). Solo para revisar; la web pública no lo activa. */
export const CHAT_PREVIEW = import.meta.env.PUBLIC_CHAT_PREVIEW === '1';
export const CHAT_VISIBLE = Boolean(CHAT_ENDPOINT) || CHAT_PREVIEW;

export const F = {
  es: {
    nav: { about: 'Sobre mí', ask: 'Pregúntale a mi CV', exp: 'Experiencia', projects: 'Proyectos', route: 'Mi ruta', contact: 'Contacto', label: 'Principal' },
    hero: {
      status: 'Disponible desde enero de 2027',
      intro: 'Estudiante de 4.º de Ingeniería de la Empresa (UIE, A Coruña). Busco prácticas curriculares desde enero de 2027, en gestión de proyectos, finanzas u operaciones.',
    },
    about: {
      title: 'Sobre mí',
      paras: [
        'Mi base son las operaciones: ERP y MRP, Lean, previsión de demanda, Excel con Solver y R. Encima de eso aprendo construyendo: un juego de cartas online y un dashboard personal que uso cada día.',
        'Programo con un asistente de IA y lo digo: yo decido qué se construye, las reglas y qué se publica, y lo pruebo con gente real. No soy ingeniero de software y no lo aparento.',
      ],
      tags: ['UIE · 2023–2027', 'Erasmus en Poznań · 2026', 'Español y gallego nativos · inglés B2 (IELTS 6.0)'],
      more: 'Herramientas y métodos',
    },
    chat: {
      title: 'Pregúntale a mi CV',
      kicker: 'Asistente de IA con mi CV',
      note: 'Habla en mi nombre, pero es una IA que solo usa información real de mi trayectoria. Te contesta en el idioma en que le escribas.',
      suggest: ['¿Qué buscas en tus prácticas?', '¿Qué proyectos has hecho?', '¿Qué te gusta hacer fuera de la pantalla?'],
      clear: 'Limpiar',
      greet: 'Hola, soy el asistente de Marcos. Elige una pregunta o escribe la tuya: te cuento mi experiencia, mis proyectos, mi formación o lo que me gusta.',
      placeholder: 'Escribe tu pregunta',
      send: 'Enviar',
      limits: 'Máximo 15 preguntas al día por persona.',
      you: 'Tú', bot: 'Marcos · IA',
      thinking: 'Pensando…',
      preview: 'Vista previa: el asistente todavía no está conectado, así que no responderá.',
      offline: 'El asistente aún no está conectado. Mientras tanto, escríbeme por correo o descarga el CV.',
      rate: 'Demasiadas preguntas seguidas. Prueba de nuevo en un minuto.',
      day: 'Has llegado al límite de hoy (15 preguntas). Vuelve mañana o escríbeme por correo.',
      fail: 'No he podido responder ahora. Prueba otra vez o escríbeme por correo.',
      tooLong: 'La pregunta es demasiado larga (máximo 300 letras).',
    },
    exp: { title: 'Experiencia y formación', work: 'Experiencia', study: 'Formación' },
    projects: { title: 'Proyectos' },
    contact: {
      title: 'Contacto',
      lede: 'Busco prácticas curriculares desde enero de 2027, sobre todo en gestión de proyectos, finanzas u operaciones. Un café o una llamada, lo que te venga mejor.',
      cv: 'Descargar CV (PDF, en español)',
      extras: 'Más',
      route: 'La ruta: de California a Poznań',
      tools: 'Herramientas y métodos',
    },
    ruta: { title: 'La ruta', lede: 'Dónde he estudiado y trabajado, y lo que viene.', back: 'Volver al inicio' },
  },
  en: {
    nav: { about: 'About', ask: 'Ask my CV', exp: 'Experience', projects: 'Projects', route: 'My route', contact: 'Contact', label: 'Main' },
    hero: {
      status: 'Available from January 2027',
      intro: 'Fourth-year Business Engineering student (UIE, A Coruña). Looking for a curricular internship from January 2027, in project management, finance or operations.',
    },
    about: {
      title: 'About',
      paras: [
        'My base is operations: ERP and MRP, Lean, demand forecasting, Excel with Solver and R. On top of that I learn by building: an online card game and a personal dashboard I use every day.',
        'I code with an AI assistant and I say so: I decide what gets built, the rules and what gets published, and I test it with real people. I am not a software engineer and I do not pretend to be.',
      ],
      tags: ['UIE · 2023–2027', 'Erasmus in Poznań · 2026', 'Native Spanish and Galician · English B2 (IELTS 6.0)'],
      more: 'Tools and methods',
    },
    chat: {
      title: 'Ask my CV',
      kicker: 'AI assistant with my CV',
      note: 'It speaks on my behalf, but it is an AI that only uses real information about my background. It answers in the language you write in.',
      suggest: ['What are you looking for in an internship?', 'What projects have you built?', 'What do you enjoy outside the screen?'],
      clear: 'Clear',
      greet: 'Hi, I am Marcos’s assistant. Pick a question or type your own: I can tell you about my experience, projects, education and what I enjoy.',
      placeholder: 'Type your question',
      send: 'Send',
      limits: 'Up to 15 questions a day per person.',
      you: 'You', bot: 'Marcos · AI',
      thinking: 'Thinking…',
      preview: 'Preview: the assistant is not connected yet, so it will not answer.',
      offline: 'The assistant is not connected yet. In the meantime, write to me by email or download the CV.',
      rate: 'Too many questions in a row. Try again in a minute.',
      day: 'You have reached today’s limit (15 questions). Come back tomorrow or email me.',
      fail: 'I could not answer right now. Try again or email me.',
      tooLong: 'The question is too long (300 characters at most).',
    },
    exp: { title: 'Experience and education', work: 'Experience', study: 'Education' },
    projects: { title: 'Projects' },
    contact: {
      title: 'Contact',
      lede: 'Looking for a curricular internship from January 2027, mainly in project management, finance or operations. A coffee or a call, whatever suits you.',
      cv: 'Download CV (PDF, in Spanish)',
      extras: 'More',
      route: 'The route: from California to Poznań',
      tools: 'Tools and methods',
    },
    ruta: { title: 'The route', lede: 'Where I have studied and worked, and what comes next.', back: 'Back to start' },
  },
} satisfies Record<Lang, unknown>;

export const f = (l: Lang) => F[l];
