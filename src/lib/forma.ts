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
      kicker: 'Asistente con el contexto de mi CV',
      note: 'Responde únicamente con información real de mi trayectoria, en el idioma en que le escribas.',
      clear: 'Limpiar',
      greet: 'Hola. Pregúntame por mi experiencia, mis proyectos o mi formación.',
      placeholder: 'Escribe tu pregunta',
      send: 'Enviar',
      limits: 'Máximo 6 preguntas por minuto y 40 al día.',
      you: 'Tú', bot: 'Asistente',
      thinking: 'Pensando…',
      preview: 'Vista previa: el asistente todavía no está conectado, así que no responderá.',
      offline: 'El asistente aún no está conectado. Mientras tanto, escríbeme por correo o descarga el CV.',
      rate: 'Demasiadas preguntas seguidas. Prueba de nuevo en un minuto.',
      day: 'Has llegado al límite de hoy (40 preguntas). Vuelve mañana o escríbeme por correo.',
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
      kicker: 'Assistant with the context of my CV',
      note: 'It answers only with real information about my background, in the language you write in.',
      clear: 'Clear',
      greet: 'Hi. Ask me about my experience, my projects or my education.',
      placeholder: 'Type your question',
      send: 'Send',
      limits: 'Up to 6 questions a minute and 40 a day.',
      you: 'You', bot: 'Assistant',
      thinking: 'Thinking…',
      preview: 'Preview: the assistant is not connected yet, so it will not answer.',
      offline: 'The assistant is not connected yet. In the meantime, write to me by email or download the CV.',
      rate: 'Too many questions in a row. Try again in a minute.',
      day: 'You have reached today’s limit (40 questions). Come back tomorrow or email me.',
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
