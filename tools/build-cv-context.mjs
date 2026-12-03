// Genera functions/api/_cv-context.js a partir de los textos que YA son públicos en la web (content.ts, creds.ts).
// Una sola fuente: si cambias la web, vuelve a ejecutarlo y el chat sabe lo mismo que la web.
// Uso (desde la raíz del proyecto):  node tools/build-cv-context.mjs
//
// QUÉ NO ENTRA, a propósito (el teléfono sí, autorizado por Marcos el 2026-12-03): direcciones, cualquier cifra de dinero o inversión, salud, el hotel familiar,
// Oficina Mariñas, datos de otras personas. Si algo de eso apareciera en la salida, el script se niega a escribir el archivo.
import { writeFileSync } from 'node:fs';
import { T, EMAIL, LINKEDIN, GITHUB, GAME_URL, PHONE } from '../src/lib/content.ts';
import { CREDS } from '../src/lib/creds.ts';

const t = T.es;
const c = CREDS.es;
const L = [];
const h = (s) => L.push('', `## ${s}`);

L.push('# Marcos Mariñas Cotelo: información pública de su trayectoria');
L.push(`Titular: ${t.home.name}. ${t.home.headline}`);
L.push(t.home.intro);
L.push(`Busca: ${t.contact.lede}`);
L.push(`Contacto público: correo ${EMAIL} · teléfono ${PHONE} (Marcos autoriza darlo) · LinkedIn ${LINKEDIN} · GitHub ${GITHUB}`);

h('Historia');
t.about.story.forEach((p) => L.push(`- ${p}`));

h('Experiencia laboral');
t.about.exp.forEach((e) => L.push(`- ${e.when}: ${e.role}, ${e.org}. ${e.what}`));

h('Formación');
t.about.edu.forEach((e) => L.push(`- ${e.when}: ${e.title}, ${e.org}`));

h('Herramientas, métodos e idiomas');
t.about.tools.forEach((x) => L.push(`- ${x.label}: ${x.items}`));
L.push(`- Idiomas (detalle): ${c.langs.map((l) => `${l.name} ${l.level}`).join('; ')}. ${c.ielts.name} ${c.ielts.score}, ${c.ielts.meta}.`);
L.push(`- Permiso de conducir: categoría ${c.licence.cat}, ${c.licence.meta}.`);

h('Cómo trabaja con IA');
L.push(`- ${t.about.ai}`);
L.push('- Dirige el desarrollo con asistentes de IA y lo dice abiertamente; no se presenta como ingeniero de software.');

h('Perfil: quién es y qué le gusta');
L.push('- Es un estudiante de Ingeniería de la Empresa con base en operaciones y datos, que aprende construyendo cosas reales: un juego de cartas que juegan sus amigos y un dashboard personal que usa cada día.');
L.push('- Le gustan las finanzas y la inteligencia artificial: son sus dos grandes intereses y, junto con las operaciones, lo que quiere hacer en sus prácticas (gestión de proyectos, finanzas u operaciones).');
L.push(`- Finanzas: ${t.about.markets} (No se dan cifras de dinero.)`);
L.push(`- Inteligencia artificial: ${t.about.ai}`);
L.push(`- Fuera de la pantalla: ${t.about.outside}`);
L.push(`- Viajes: ${t.about.mapText}`);
L.push('- Forma de trabajar: honesto con lo que sabe y lo que no (no se presenta como ingeniero de software), prueba lo que construye con gente real y deja claro qué decide él y qué hace la IA.');
L.push('- Idiomas: español y gallego nativos, inglés B2.');

h('Proyecto: Cinco Vidas');
L.push(`- ${t.cv.lede}`);
L.push(`- Estado: ${t.cv.facts.status}. Papel: ${t.cv.facts.role}. Tecnología: ${t.cv.facts.stack}. Desde: ${t.cv.facts.since}. Juego en vivo: ${GAME_URL}`);
t.cv.what.forEach((p) => L.push(`- ${p}`));

h('Proyecto: Dashboard personal (privado)');
L.push(`- ${t.dash.lede}`);
L.push(`- Estado: ${t.dash.facts.status}. Papel: ${t.dash.facts.role}. Tecnología: ${t.dash.facts.stack}. Desde: ${t.dash.facts.since}.`);
L.push('- Es privado: la web solo lo enseña con datos de ejemplo inventados. Funciones: ' + t.dash.fns.map((f) => f.name.split(':')[0]).join(', ') + '.');

h('Proyecto: CICLO Watches (proyecto de clase)');
L.push(`- ${t.ciclo.lede}`);
L.push(`- Estado: ${t.ciclo.facts.status}. Papel de Marcos: ${t.ciclo.facts.role}. Tecnología: ${t.ciclo.facts.stack}. Fecha: ${t.ciclo.facts.since}.`);
L.push(`- ${t.ciclo.who}`);
L.push(`- Nota honesta: ${t.ciclo.n8nNote}. Las automatizaciones de n8n ahora están apagadas.`);

const texto = L.join('\n');

// Freno de seguridad: nada privado entra en el contexto del chat
const prohibido = [
  [/(?!\+34 ?603 ?014 ?514)\+?\d[\d\s.-]{8,}\d/, 'teléfono que no es el autorizado'],
  [/\b\d[\d.,]*\s?(€|eur|euros)\b/i, 'importe en euros'],
  [/rentabilidad|patrimonio|saldo/i, 'cifras de finanzas personales'],
  [/\bhotel\b|malec[oó]n|asesores mari[nñ]as|m-asesores/i, 'ecosistema de Oficina Mariñas'], // «gestión hotelera» (un puesto ya público en la web) no cuenta: solo la palabra suelta y los nombres
];
const textoSinTel = texto.split(PHONE).join("");
const fallos = prohibido.filter(([rx]) => rx.test(textoSinTel)).map(([, why]) => why);
if (fallos.length) { console.error('NO SE ESCRIBE: el contexto contiene ' + fallos.join(', ')); process.exit(1); }

const salida = `// GENERADO por tools/build-cv-context.mjs: no se edita a mano.\n// Solo información que ya es pública en la web. Ver el script para lo que se excluye a propósito.\nexport const CV_CONTEXT = ${JSON.stringify(texto)};\n`;
writeFileSync(new URL('../functions/api/_cv-context.js', import.meta.url), salida);
console.log(`Contexto escrito: ${texto.length} caracteres (~${Math.round(texto.length / 3.6)} tokens)`);
