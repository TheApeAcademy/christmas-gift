'use strict';
const API = 'https://pxdmjvmohahqybkzpsir.supabase.co/functions/v1/noel';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const wide = () => innerWidth >= 900 && innerWidth >= innerHeight;

/* ---------------- words ---------------- */
const T = {
  en: {
    load: 'Lighting the fire', homeH: 'Leave something under their tree.', homeS: 'Photos, a letter, your voice. Wrapped up and sent as a link.', make: 'Make a Noel', demo: 'Open an example', by: 'Made by Zebraish',
    title: (a, b) => `${a}, ${b} left you something.`, arrS: 'It’s under the tree. Best with the sound on.', look: 'Go and look', skip: 'Skip',
    pull: 'Pull the ribbon', pullS: 'Drag down, or tap here', forr: 'For', love: 'love,',
    packed: (b, n) => (n === 1 ? `${b} packed one thing.` : `${b} packed ${['', '', 'two', 'three', 'four', 'five'][n]} things.`), first: 'See the first one', only: 'See what it is', next: 'Next', all: 'See it all',
    dear: (a) => `Dear ${a},`, owes: (b, a) => `${b} owes ${a}`, until: 'Good until<br>31 December 2027', vdef: (b) => `${b}, in their own voice.`, play: 'Play', pause: 'Pause', of: 'of', open: 'Open it', mem: 'Remember this?', wish: 'A wish for 2027',
    allH: (a) => `All yours, ${a}.`, back: (b) => `Send one back to ${b}`, other: 'Make one for someone else', vid: 'Save it as a video', turn: 'Your turn. Who’s next?', toSend: 'Back to sending', again: 'Open it again',
    whoH: 'Who’s it for?', whoS: 'Their name goes on the tag.', to: 'Their name', fr: 'Your name', friends: 'Friends', group: 'Sending to everyone? Use', needN: 'Add both names first.',
    inH: 'What goes in?', inS: 'Add one thing or all five.', wrap: 'Wrap it', needOne: 'Put at least one thing in.',
    k: { letter: ['A letter', 'The thing you never quite say'], photo: ['A photo', 'You two, ideally'], voice: ['Your voice', 'Up to a minute'], promise: ['A promise', 'Something you’ll actually do'], link: ['A link', 'A song, a gift card, a booking'] },
    letH: 'Write it down.', letP: 'This year…', letI: ['This year you carried more than you let on. I saw it, even when I didn’t say so.\n\nI’m proud of you.', 'We don’t talk as often as we should. You’re still one of the first people I think of.\n\nThank you for being in my life.'],
    phoH: 'Pick a photo.', phoB: 'Choose a photo', phoC: 'Write on it', phoCP: 'Nana’s, 2019', phoE: 'That photo wouldn’t open. Try another one.', change: 'Choose another',
    voiH: 'Say it out loud.', voiS: 'Up to a minute. Sing if you must.', rec: 'Record', stop: 'Stop', redo: 'Record again', voiC: 'What is it?', voiCP: 'Me, singing. Sorry in advance.', voiE: 'Noel can’t hear you. Allow the microphone for this page in your browser settings.', voiN: 'This browser can’t record. Open Noel in Safari or Chrome.',
    proH: 'What do you owe them?', proP: 'One hour of listening. Zero advice.', proI: ['One hour of listening. Zero advice.', 'Your favourite meal. I’m cooking.', 'A call every Sunday in 2027.', 'I’ll turn up when you move house.'],
    linH: 'Add a link.', linU: 'The link', linT: 'What is it?', linTP: 'Our car song', linN: 'Add a line', linNP: 'Loud. Windows down.', linE: 'That doesn’t look like a link. Paste the whole thing.', put: 'Put it in', out: 'Take it out',
    papH: 'Pick the paper.', papS: 'You can lock it till Christmas morning.', col: ['Berry red', 'Pine green', 'Cream', 'Midnight blue'], lock: 'Don’t open till Christmas', tie: 'Tie the ribbon', tying: 'Tying the ribbon…',
    keep: 'Stored privately, opened only by link, deleted on 31 January.',
    e: { net: 'No connection. Your gift is still here, so try again.', slow: 'Too many gifts from this connection. Try again in an hour.', x: 'That didn’t save. Try again.', big: 'That’s too big to wrap. Try a smaller photo or a shorter recording.' },
    rdyH: (a) => `${a}’s Noel is ready.`, rdyS: 'Send the link anywhere.', rdyL: 'It opens on Christmas morning.', wa: 'Send on WhatsApp', share: 'Share', copy: 'Copy link', copied: 'Link copied', story: 'Post to a story', see: (a) => `See it as ${a} will`,
    msg: (a) => `${a}, I left you something under the tree. Open it with the sound on.`,
    stH: 'Made for stories.', stS: 'Post this on Snapchat, Instagram or your WhatsApp status, then paste your link with the link sticker.', stR: 'Your Noel, ready to post.', pic: 'Save the picture', mk: 'Make the video', mking: 'Filming…', sv: 'Save the video', noV: 'This browser can’t make the video. Save the picture instead.',
    lkH: (a) => `No peeking, ${a}.`, lkS: (b) => `${b} wants you to open this on Christmas morning.`, lkT: 'Until Christmas morning', lkU: ['hours', 'minutes', 'seconds'], lkO: (d) => `You can open it ${d}`, wait: 'Make one while you wait',
    exH: 'This Noel has been packed away.', exS: 'Gifts are cleared after the holidays, photos and voices included.', new: 'Make a new one', dnH: 'The fire went out.', dnS: 'Noel couldn’t load this gift. Check your connection.', retry: 'Try again',
    ownT: (a, b) => `${b} left ${a} something.`, ends: 'Leave something under someone’s tree.', snd: 'Sound', bk: 'Back',
  },
  es: {
    load: 'Encendiendo la chimenea', homeH: 'Deja algo bajo su árbol.', homeS: 'Fotos, una carta, tu voz. Todo envuelto y enviado en un enlace.', make: 'Hacer un Noel', demo: 'Abrir un ejemplo', by: 'Hecho por Zebraish',
    title: (a, b) => `${a}, ${b} dejó algo bajo el árbol.`, arrS: 'Es para ti. Mejor con sonido.', look: 'Ir a ver', skip: 'Saltar',
    pull: 'Tira del lazo', pullS: 'Desliza hacia abajo o toca aquí', forr: 'Para', love: 'con cariño,',
    packed: (b, n) => (n === 1 ? `${b} metió una cosa.` : `${b} metió ${['', '', 'dos', 'tres', 'cuatro', 'cinco'][n]} cosas.`), first: 'Ver la primera', only: 'Ver qué es', next: 'Siguiente', all: 'Ver todo',
    dear: (a) => `Para ${a}:`, owes: (b, a) => `${b} le debe a ${a}`, until: 'Válido hasta el<br>31 de diciembre de 2027', vdef: (b) => `${b}, de viva voz.`, play: 'Reproducir', pause: 'Pausar', of: 'de', open: 'Abrir', mem: '¿Te acuerdas?', wish: 'Un deseo para 2027',
    allH: (a) => `Todo tuyo, ${a}.`, back: (b) => `Devolverle uno a ${b}`, other: 'Hacer uno para otra persona', vid: 'Guardarlo en vídeo', turn: 'Te toca. ¿Quién sigue?', toSend: 'Volver al envío', again: 'Abrirlo otra vez',
    whoH: '¿Para quién es?', whoS: 'Su nombre va en la etiqueta.', to: 'Su nombre', fr: 'Tu nombre', friends: 'Mi gente', group: '¿Es para todos? Pon', needN: 'Escribe antes los dos nombres.',
    inH: '¿Qué metemos?', inS: 'Una cosa o las cinco.', wrap: 'Envolverlo', needOne: 'Mete al menos una cosa.',
    k: { letter: ['Una carta', 'Eso que nunca llegas a decir'], photo: ['Una foto', 'Mejor si salen los dos'], voice: ['Tu voz', 'Hasta un minuto'], promise: ['Una promesa', 'Algo que sí vas a cumplir'], link: ['Un enlace', 'Una canción, una tarjeta regalo'] },
    letH: 'Escríbelo.', letP: 'Este año…', letI: ['Este año cargaste con más de lo que dejaste ver. Yo lo vi, aunque no te lo dijera.\n\nQué orgullo me das.', 'No hablamos tanto como deberíamos. Sigues siendo de las primeras personas en las que pienso.\n\nGracias por estar en mi vida.'],
    phoH: 'Elige una foto.', phoB: 'Elegir una foto', phoC: 'Escribe algo en ella', phoCP: 'En casa de la abuela, 2019', phoE: 'Esa foto no se pudo abrir. Prueba con otra.', change: 'Elegir otra',
    voiH: 'Dilo en voz alta.', voiS: 'Hasta un minuto. Si hay que cantar, se canta.', rec: 'Grabar', stop: 'Parar', redo: 'Grabar otra vez', voiC: '¿Qué es?', voiCP: 'Yo, cantando. Perdón por adelantado.', voiE: 'Noel no te oye. Permite el micrófono para esta página en los ajustes del navegador.', voiN: 'Este navegador no puede grabar. Abre Noel en Safari o Chrome.',
    proH: '¿Qué le debes?', proP: 'Una hora de escucharte. Cero consejos.', proI: ['Una hora de escucharte. Cero consejos.', 'Tu plato favorito. Cocino yo.', 'Una llamada cada domingo de 2027.', 'Apareceré el día de tu mudanza.'],
    linH: 'Añade un enlace.', linU: 'El enlace', linT: '¿Qué es?', linTP: 'Nuestra canción del coche', linN: 'Añade una frase', linNP: 'A todo volumen.', linE: 'Eso no parece un enlace. Pégalo entero.', put: 'Meterlo', out: 'Sacarlo',
    papH: 'Elige el papel.', papS: 'Puedes cerrarlo hasta la mañana de Navidad.', col: ['Rojo', 'Verde pino', 'Crema', 'Azul noche'], lock: 'No abrir hasta Navidad', tie: 'Atar el lazo', tying: 'Atando el lazo…',
    keep: 'Se guarda en privado, solo se abre con el enlace y se borra el 31 de enero.',
    e: { net: 'Sin conexión. Tu regalo sigue aquí, inténtalo de nuevo.', slow: 'Demasiados regalos desde esta conexión. Prueba en una hora.', x: 'No se guardó. Inténtalo de nuevo.', big: 'Pesa demasiado. Prueba con otra foto o una grabación más corta.' },
    rdyH: (a) => `El Noel de ${a} está listo.`, rdyS: 'Envía el enlace donde quieras.', rdyL: 'Se abre la mañana de Navidad.', wa: 'Enviar por WhatsApp', share: 'Compartir', copy: 'Copiar enlace', copied: 'Enlace copiado', story: 'Subir a historias', see: (a) => `Verlo como ${a}`,
    msg: (a) => `${a}, te dejé algo bajo el árbol. Ábrelo con sonido.`,
    stH: 'Hecho para historias.', stS: 'Súbelo a Snapchat, Instagram o tu estado de WhatsApp y pega tu enlace con el sticker de enlace.', stR: 'Tu Noel, listo para subir.', pic: 'Guardar la imagen', mk: 'Crear el vídeo', mking: 'Grabando…', sv: 'Guardar el vídeo', noV: 'Este navegador no puede crear el vídeo. Guarda la imagen.',
    lkH: (a) => `Sin mirar, ${a}.`, lkS: (b) => `${b} quiere que lo abras la mañana de Navidad.`, lkT: 'Para la mañana de Navidad faltan', lkU: ['horas', 'minutos', 'segundos'], lkO: (d) => `Podrás abrirlo el ${d}`, wait: 'Haz uno mientras esperas',
    exH: 'Este Noel ya está guardado.', exS: 'Los regalos se borran después de las fiestas, fotos y voces incluidas.', new: 'Hacer uno nuevo', dnH: 'Se apagó el fuego.', dnS: 'Noel no pudo cargar este regalo. Revisa tu conexión.', retry: 'Reintentar',
    ownT: (a, b) => `${b} dejó algo para ${a}.`, ends: 'Deja algo bajo el árbol de alguien.', snd: 'Sonido', bk: 'Atrás',
  },
};
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
let lang = store('noel-lang') || (/^es/i.test(navigator.language || '') ? 'es' : 'en');
if (document.body.dataset.lang) lang = document.body.dataset.lang;
if (!T[lang]) lang = 'en';
const L = () => T[lang];
const ic = (p, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = {
  letter: ic('<path d="M3.5 6.500h17v11h-17z"/><path d="M4 7l8 6 8-6"/>'), photo: ic('<path d="M4 4.500h16v15H4z"/><path d="M4 16l5-5 4 4 2.500-2.500L20 17"/><circle cx="15.500" cy="8.500" r="1.300"/>'), voice: ic('<path d="M12 4a2.500 2.500 0 0 1 2.500 2.500v5a2.500 2.500 0 0 1-5 0v-5A2.500 2.500 0 0 1 12 4z"/><path d="M6.500 11.500a5.500 5.500 0 0 0 11 0M12 17v3"/>'),
  promise: ic('<path d="M3.500 7h17v3.500a1.500 1.500 0 0 0 0 3V17h-17v-3.500a1.500 1.500 0 0 0 0-3z"/><path d="M14 7v10" stroke-dasharray="1.500 2.500"/>'), link: ic('<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1"/><path d="M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>'),
  back: ic('<path d="M14.500 5.500L8 12l6.500 6.500"/>', 22), lock: ic('<path d="M6 11h12v8.500H6z"/><path d="M8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>'), play: ic('<path d="M8 5.500v13l10.500-6.500z" fill="currentColor"/>'), pause: ic('<path d="M8.500 6v12M15.500 6v12"/>'), plus: ic('<path d="M12 5v14M5 12h14"/>'), stop: ic('<path d="M7 7h10v10H7z" fill="currentColor"/>', 34), mic: ic('<path d="M12 4a2.500 2.500 0 0 1 2.500 2.500v5a2.500 2.500 0 0 1-5 0v-5A2.500 2.500 0 0 1 12 4z"/><path d="M6.500 11.500a5.500 5.500 0 0 0 11 0M12 17v3"/>', 34),
  video: ic('<path d="M3.500 6.500h12v11h-12zM15.500 11l5-3v8l-5-3"/>'), chat: ic('<path d="M4 19.500l1.200-3.800A7.500 7.500 0 1 1 8.300 18.600z"/>'), share: ic('<path d="M12 15V4M8 7.500L12 4l4 3.500M5 12v7.500h14V12"/>'),
  on: ic('<path d="M4 9.500h3.500L12 6v12l-4.500-3.500H4z"/><path d="M15.500 9a4.500 4.500 0 0 1 0 6"/><path d="M18 6.500a8 8 0 0 1 0 11"/>'), off: ic('<path d="M4 9.500h3.500L12 6v12l-4.500-3.500H4zM16 9.500l5 5M21 9.500l-5 5"/>'),
};

/* ---------------- sound, all made here ---------------- */
let ac, master, verb, noise, muted = false, fireOn = false, musicT, musicOn = false;
function audio() {
  if (!ac) {
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain(); master.gain.value = muted ? 0 : 0.8; master.connect(ac.destination);
      const len = ac.sampleRate * 3, b = ac.createBuffer(2, len, ac.sampleRate);
      for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
      verb = ac.createConvolver(); verb.buffer = b; const g = ac.createGain(); g.gain.value = 0.5; verb.connect(g); g.connect(master);
      noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const n = noise.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
    } catch (e) { ac = null; return; }
  }
  if (ac.state !== 'running') ac.resume();
  if (!fireOn) {
    fireOn = true; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; f.type = 'lowpass'; f.frequency.value = 240; g.gain.value = 0.05; s.connect(f); f.connect(g); g.connect(master); s.start();
    setInterval(() => { if (!muted && !document.hidden && Math.random() < 0.6) puff(1500 + Math.random() * 3500, Math.random() * 0.2, 0.012 + Math.random() * 0.03, 0.035 * Math.random() + 0.01, 2.5); }, 170);
  }
}
function puff(f, at, d, v, q = 1, f2) {
  if (!ac) return; const t = ac.currentTime + at, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = noise; b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + d * 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(b); b.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + d + 0.05);
}
function bell(f, at = 0, v = 0.1, d = 2.6) {
  if (!ac) return; const t = ac.currentTime + at;
  [[1, 1], [2.01, 0.35], [3.98, 0.12]].forEach(([m, k]) => { const o = ac.createOscillator(), e = ac.createGain(); o.frequency.value = f * m; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v * k, t + 0.006); e.gain.exponentialRampToValueAtTime(0.0001, t + d / m ** 0.3); o.connect(e); e.connect(master); e.connect(verb); o.start(t); o.stop(t + d + 0.1); });
}
const paper = () => { puff(2600, 0, 0.22, 0.14, 0.7, 5200); puff(4200, 0.13, 0.16, 0.08, 0.8, 2600); }, ribbon = () => puff(900, 0, 0.5, 0.2, 0.9, 4200), jingles = (n) => { for (let i = 0; i < n; i++) [6200, 7900, 9800].forEach((f) => puff(f, 0.1 + i * 0.17, 0.16, 0.02 + 0.09 * Math.sin((i / n) * Math.PI), 16)); };
const NF = { G2: 98, C3: 130.81, C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46 };
const TUNE = 'G4 1.5 A4 .5 G4 1 E4 3 G4 1.5 A4 .5 G4 1 E4 3 D5 2 D5 1 B4 3 C5 2 C5 1 G4 3 A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3 A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3 D5 2 D5 1 F5 1.5 D5 .5 B4 1 C5 3 E5 3 C5 1.5 G4 .5 E4 1 G4 1.5 F4 .5 D4 1 C4 5'.split(' ');
let bus;
function music() {
  if (!ac || musicOn) return; musicOn = true; let at = 0.3, beat = 0; const q = 0.5, save = master; bus = ac.createGain(); bus.connect(save); master = bus;
  for (let i = 0; i < TUNE.length; i += 2) { const d = +TUNE[i + 1]; bell(NF[TUNE[i]] * 2, at, 0.05, 3); if (beat % 3 === 0) bell((beat % 6 === 0 ? NF.C3 : NF.G2) * 2, at, 0.028, 4); at += d * q; beat += d; }
  master = save; musicT = setTimeout(() => { musicOn = false; music(); }, (at + 3) * 1000);
}
const duck = (on) => { if (bus) bus.gain.setTargetAtTime(on ? 0.0001 : 1, ac.currentTime, 0.2); };
function quiet() { clearTimeout(musicT); musicOn = false; if (bus) { bus.gain.setTargetAtTime(0, ac.currentTime, 0.3); bus = null; } }
function mute(m) { muted = m; audio(); if (master) master.gain.setTargetAtTime(m ? 0 : 0.8, ac.currentTime, 0.1); $$('.snd').forEach((b) => { b.innerHTML = m ? I.off : I.on; b.setAttribute('aria-pressed', String(!m)); }); }

/* ---------------- the pictures ---------------- */
const IM = {}, loading = {};
const pic = (n, ext = 'webp') => loading[n] || (loading[n] = new Promise((ok, no) => { const i = new Image(); i.onload = () => { IM[n] = i; ok(i); }; i.onerror = () => { delete loading[n]; no(new Error(n)); }; i.src = `/img/${n}.${ext}`; }));
/* where the fire, the logs and the window sit in each picture, as fractions */
const ROOM = { p: { ar: 9 / 16, w: 864, h: 1536, fire: [0.876, 0.706, 0.606], win: [-0.22, 0.5], sy: 0.36, sw: 0.36 }, d: { ar: 16 / 9, w: 1728, h: 972, fire: [0.834, 0.748, 0.588], win: [0.37, 0.65], sy: 0.33, sw: 0.17 } };
let kind = innerWidth > innerHeight * 0.9 ? 'd' : 'p', LIGHTS = {};
const glc = document.createElement('canvas'); glc.width = 288; glc.height = 232; let gl, uT;
(function fireGL() {
  gl = glc.getContext('webgl', { premultipliedAlpha: true, alpha: true, preserveDrawingBuffer: true }); if (!gl) return;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform float t;
float h(vec2 p){p=mod(p,289.);p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y*7.13);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return (n(p)+n(p*2.+17.)*.5+n(p*4.+31.)*.25+n(p*8.+47.)*.125)/1.875;}
float fl(vec2 u,float cx,float H,float w,float s){H*=.86+.28*n(vec2(t*1.7+s*5.,s));float q=clamp(u.y/H,0.,1.3);
float wp=(fb(vec2(u.x*4.5+s*9.,u.y*2.6-s*5.-t*2.3))-.5)*(.10+.5*q);
float x=(u.x-cx+wp)/(w*(1.1-q*.92)*sqrt(clamp(q*5.+.35,0.,1.))+.001);
float f=exp(-x*x*1.3)*pow(clamp(1.08-q,0.,1.),.62)*clamp(u.y*9.+.5,0.,1.);return clamp(f*(.62+.62*fb(vec2(u.x*9.+s*3.,u.y*4.+s*7.-t*3.4))),0.,1.)*.92;}
void main(){vec2 u=vec2((v.x-.5)*1.8,v.y*1.45-.1);float k=1.;
k*=1.-fl(u,-.16,.72,.13,1.);k*=1.-fl(u,.02,1.,.17,2.);k*=1.-fl(u,.19,.8,.13,3.);k*=1.-fl(u,-.29,.42,.1,4.);k*=1.-fl(u,.31,.45,.1,5.);k*=1.-fl(u,.09,.6,.12,6.);
float e=clamp((1.-k-.1)/.86,0.,1.);
vec3 c=mix(vec3(0.),vec3(.42,.06,0.),smoothstep(0.,.2,e));c=mix(c,vec3(.95,.32,.02),smoothstep(.2,.45,e));c=mix(c,vec3(1.,.66,.13),smoothstep(.45,.75,e));c=mix(c,vec3(1.,.9,.52),smoothstep(.75,1.,e));
gl_FragColor=vec4(c,pow(e,.7)*.8);}`)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl = null; return; } gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); uT = gl.getUniformLocation(pr, 't');
}());
function burn(t) { if (!gl) return; gl.viewport(0, 0, glc.width, glc.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1f(uT, (t % 400) + 7); gl.drawArrays(gl.TRIANGLES, 0, 3); }
const dot = document.createElement('canvas'); dot.width = dot.height = 32; { const x = dot.getContext('2d'), g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(255,244,214,1)'); g.addColorStop(0.25, 'rgba(255,206,128,.7)'); g.addColorStop(1, 'rgba(255,170,70,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); }
const FLAKES = Array.from({ length: 70 }, () => [Math.random(), Math.random(), 0.4 + Math.random() * 0.9, Math.random() * 6]);
const winc = document.createElement('canvas');
/* everything that moves in the room: snow and the sleigh behind the glass, the fire, the tree lights */
function roomFx(x, W, H, k, t, sleigh = -1) {
  const R = ROOM[k], g = IM['glass-' + k];
  if (g) {
    const w = Math.round(W), h = Math.round(H * 0.72); if (winc.width !== w || winc.height !== h) { winc.width = w; winc.height = h; } const c = winc.getContext('2d'); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, w, h);
    const x0 = Math.max(0, R.win[0]) * W, ww = R.win[1] * W - x0; c.fillStyle = '#eaf2ff';
    FLAKES.forEach(([a, b, s, p]) => { const y = ((b + t * 0.035 * s) % 1) * h, q = x0 + ((a + Math.sin(t * 0.4 + p) * 0.02 + 1) % 1) * ww; c.globalAlpha = 0.35 + s * 0.35; c.beginPath(); c.arc(q, y, s * H * 0.0011 + 0.3, 0, 7); c.fill(); }); c.globalAlpha = 1;
    if (sleigh >= 0 && IM.sleigh) { const sw = R.sw * W, sh = sw * 0.3125, i = Math.floor(t * 20) % 16, sx = (R.win[0] + (R.win[1] - R.win[0] + R.sw * 0.4) * sleigh) * W - sw * 0.2, sy = (R.sy - Math.sin(sleigh * Math.PI) * 0.03 - sleigh * 0.02) * H; const gg = c.createRadialGradient(sx + sw * 0.4, sy, 0, sx + sw * 0.4, sy, sw * 0.6); gg.addColorStop(0, 'rgba(255,226,170,.42)'); gg.addColorStop(1, 'rgba(255,226,170,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); c.drawImage(IM.sleigh, (i % 4) * 720, Math.floor(i / 4) * 225, 720, 225, sx, sy - sh / 2, sw, sh); }
    c.globalCompositeOperation = 'destination-in'; c.drawImage(g, 0, 0, g.width, g.height * 0.72, 0, 0, w, h); x.drawImage(winc, 0, 0);
  }
  const [bx, by, ty] = R.fire, hh = (by - ty) * H, fw = hh * 1.8, fh = hh * 1.45, fk = 0.75 + 0.14 * Math.sin(t * 7.3) + 0.11 * Math.sin(t * 12.7 + 1);
  const cx = bx * W, cy = by * H - hh * 0.35, r = hh * 3.2; x.globalCompositeOperation = 'lighter'; const gr = x.createRadialGradient(cx, cy, 0, cx, cy, r); gr.addColorStop(0, `rgba(255,120,36,${0.34 * fk})`); gr.addColorStop(0.4, `rgba(255,96,24,${0.1 * fk})`); gr.addColorStop(1, 'rgba(255,80,20,0)'); x.fillStyle = gr; x.fillRect(cx - r, cy - r, r * 2, r * 2); x.globalCompositeOperation = 'source-over';
  if (gl) x.drawImage(glc, cx - fw / 2, (by + 0.1 * (by - ty)) * H - fh, fw, fh);
  x.globalCompositeOperation = 'lighter'; (LIGHTS[k] || []).forEach(([lx, ly, s], i) => { const a = Math.sin(t * (0.9 + (i % 7) * 0.23) + i * 1.7); if (a < 0.1) return; const z = s * W * (k === 'p' ? 0.030 : 0.015) * (0.6 + a * 0.6); x.globalAlpha = a * 0.75; x.drawImage(dot, lx * W - z / 2, ly * H - z / 2, z, z); }); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
}
let shot = false, sleighP = { v: -1 }, layer = 'room', upBy = 0, paperN = 0, tilt = { x: 0, y: 0, tx: 0, ty: 0 };
const rbox = $('#room .box'), cbox = $('#close .box'), rcv = $('#room canvas'), rx = rcv.getContext('2d');
function fit() {
  const W = innerWidth, H = innerHeight, k = shot || W > H * 0.9 ? 'd' : 'p'; if (k !== kind) { kind = k; useRoom().catch(() => {}); } const R = ROOM[kind], over = 1.04; let w = Math.max(W, H * R.ar) * over, h = w / R.ar;
  Object.assign(rbox.style, { width: w + 'px', height: h + 'px', left: (shot ? clamp(W / 2 - w * 0.505, W - w, 0) : (W - w) * (kind === 'p' ? 0.42 : 0.6)) + 14 + 'px', top: (H - h) * (kind === 'p' ? 0.6 : 0.5) + 14 + 'px' });
  rcv.width = Math.min(R.w, Math.round(w)); rcv.height = Math.round(rcv.width / R.ar);
  if (wide()) { w = Math.min(W * 0.56, H * 1.02); h = w * 16 / 9; Object.assign(cbox.style, { width: w + 'px', height: h + 'px', left: W * 0.97 - w + 14 + 'px', top: H * 0.56 - h * 0.665 + 14 + 'px' }); } else { w = Math.max(W, H * 9 / 16) * over; h = w * 16 / 9; Object.assign(cbox.style, { width: w + 'px', height: h + 'px', left: (W - w) * 0.5 + 14 + 'px', top: (H - h) * 0.5 - upBy * H + 14 + 'px' }); }
  $('#tag').style.fontSize = w * 0.068 + 'px';
}
async function useRoom() { const k = kind; await Promise.all([pic('room-' + k), pic('glass-' + k)]); if (k === kind) $('#room img').src = IM['room-' + k].src; }
async function usePaper(n, now) { paperN = n; const im = await Promise.all(['gift-', 'open-', 'lid-'].map((p) => pic(p + n))); if (n !== paperN) return; $('#close .shut').src = im[0].src; $('#close .open').src = im[1].src; $('#lid').src = im[2].src; $('#close .bg').style.backgroundImage = `url(${im[0].src})`; }
function lay(n, k) { layer = n; $$('.lay').forEach((e) => e.classList.toggle('on', e.id === n)); document.body.className = 'k-' + k; if (n === 'floor') pic('floor').catch(() => {}); }
function tagText(a, b) {
  const g = $('#tag'); g.innerHTML = `<span>${esc(L().forr)} ${esc(a)}</span><span>${esc(L().love)} ${esc(b)}</span>`; const W = g.clientWidth * 0.8;
  [[0, 0.96], [1, 0.62]].forEach(([i, m]) => { const e = g.children[i]; e.style.fontSize = '1em'; e.style.lineHeight = 1.08; e.style.fontSize = Math.min(m, W / Math.max(1, e.offsetWidth)) + 'em'; });
}
function giftShut() { gsap.killTweensOf(['#lid', '#close .open', '#close .glow', '#tag', cbox]); gsap.set('#close .open', { opacity: 0 }); gsap.set('#close .glow', { opacity: 0 }); gsap.set('#tag', { opacity: 1 }); gsap.set('#lid', { visibility: 'hidden', x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 }); gsap.set(cbox, { scale: 1, x: 0, y: 0 }); }
function giftOpen(done) {
  ribbon(); if (navigator.vibrate) navigator.vibrate([18, 40, 30]); const h = cbox.offsetHeight;
  if (RM) { gsap.set('#close .open', { opacity: 1 }); gsap.set('#tag', { opacity: 0 }); gsap.set('#close .glow', { opacity: 0.7 }); return done(); }
  [523, 659, 784, 1047, 1319].forEach((f, i) => bell(f, 0.55 + i * 0.09, 0.09, 3)); paper();
  gsap.timeline({ onComplete: done }).set('#lid', { visibility: 'visible' }).to('#tag', { opacity: 0, duration: 0.2 }, 0).to('#lid', { y: h * 0.006, scale: 1.012, duration: 0.16, ease: 'power2.out' }, 0)
    .to('#close .open', { opacity: 1, duration: 0.3 }, 0.12).to('#lid', { y: -h * 0.17, rotation: -5, duration: 0.7, ease: 'power2.out' }, 0.26).to('#lid', { y: -h * 0.62, x: h * 0.12, rotation: 14, scale: 1.12, duration: 0.8, ease: 'power2.in' }, 0.9).to('#lid', { opacity: 0, duration: 0.25 }, 1.45)
    .to('#close .glow', { opacity: 1, duration: 0.6, ease: 'power2.out' }, 0.3).to('#close .glow', { opacity: 0.55, duration: 1.2 }, 1).to(cbox, { scale: 1.05, duration: 1.8, ease: 'power2.inOut' }, 0.1);
}
function giftClose(done) {
  const h = cbox.offsetHeight; if (RM) { giftShut(); return done(); }
  gsap.set('#close .open', { opacity: 1 }); gsap.set('#tag', { opacity: 0 }); gsap.set('#lid', { visibility: 'visible', opacity: 1, y: -h * 0.5, rotation: 10, x: 0, scale: 1.05 });
  gsap.timeline({ onComplete: () => { giftShut(); done(); } }).to('#lid', { y: 0, rotation: 0, scale: 1, duration: 0.75, ease: 'power3.in' }).call(() => { puff(180, 0, 0.18, 0.5, 0.8); ribbon(); }).to('#close .open', { opacity: 0, duration: 0.18 }).to('#lid', { y: h * 0.005, duration: 0.09, yoyo: true, repeat: 1 }, '<').to('#tag', { opacity: 1, duration: 0.35 });
}
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { tilt.tx = (e.clientX / innerWidth - 0.5) * 2; tilt.ty = (e.clientY / innerHeight - 0.5) * 2; } });
addEventListener('deviceorientation', (e) => { if (e.gamma == null) return; tilt.tx = clamp(e.gamma / 25, -1, 1); tilt.ty = clamp((e.beta - 45) / 30, -1, 1); });
let filming = false, last = 0;
function tick(ms) {
  requestAnimationFrame(tick); if (filming || document.hidden || ms - last < 30) return; last = ms; const t = ms / 1000;
  tilt.x += (tilt.tx - tilt.x) * 0.06; tilt.y += (tilt.ty - tilt.y) * 0.06; const m = RM ? 0 : Math.min(12, innerWidth * 0.008);
  $$('.lay').forEach((e) => { if (e.id === layer) e.style.transform = `translate3d(${-tilt.x * m}px,${-tilt.y * m * 0.6}px,0)`; });
  if (layer === 'room') { const T0 = RM ? 3 : t; burn(T0); rx.clearRect(0, 0, rcv.width, rcv.height); roomFx(rx, rcv.width, rcv.height, kind, T0, sleighP.v); }
}

/* ---------------- one gift ---------------- */
const KINDS = ['letter', 'photo', 'voice', 'promise', 'link'];
const fresh = (to = '', fr = '') => ({ to, fr, w: 0, lock: false, items: {} });
let draft = fresh(), noel = null, seen = 'live', made = null, tag = true;
const list = (d) => KINDS.filter((k) => d.items[k]).map((k) => d.items[k]);
const DEMO = () => (lang === 'es'
  ? { g: 'es', to: 'Lucía', fr: 'Mateo', w: 0, items: [{ k: 'letter', t: 'Este año cargaste con más de lo que dejaste ver. Y aun así llamaste cada domingo, hasta desde aquel hotel horrible con una raya de cobertura.\n\nTe veo. Qué orgullo me das.\n\nDescansa de verdad en 2027.' }, { k: 'photo', url: '/img/room-d.webp', r: 0.92, c: 'En casa de la abuela, 2019' }, { k: 'promise', t: 'Una hora de escucharte. Cero consejos.' }] }
  : { g: 'en', to: 'Jack', fr: 'Ellie', w: 0, items: [{ k: 'letter', t: 'This year you carried more than you let on. You still rang every Sunday, even from that awful hotel in Leeds with one bar of signal.\n\nI see you. I’m so proud of you.\n\nPlease, actually rest in 2027.' }, { k: 'photo', url: '/img/room-d.webp', r: 0.92, c: 'Nana’s, 2019. You fell asleep before midnight.' }, { k: 'promise', t: 'One hour of listening. Zero advice.' }] });
/* links from the first version carried their words in the address. They still open. */
function oldLink() {
  const m = /[#&]n=([\w-]+)/.exec(location.hash); if (!m) return null;
  try {
    const a = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)))); if (a[0] !== 1) return null; const s = (v, n) => String(v || '').slice(0, n).trim(), g = a[1] === 'es' ? 'es' : 'en', items = [];
    if (s(a[5], 300)) items.push({ k: 'letter', t: s(a[5], 300) }); if (s(a[6], 90)) items.push({ k: 'note', h: 'mem', t: s(a[6], 90) + (/^\d{4}$/.test(a[7]) ? `, ${a[7]}` : '') }); if (s(a[4], 80)) items.push({ k: 'promise', t: s(a[4], 80) }); if (s(a[8], 40)) items.push({ k: 'note', h: 'wish', t: s(a[8], 40) });
    return a[2] && a[3] && items.length ? { g, to: s(a[2], 24), fr: s(a[3], 24), w: 0, items } : null;
  } catch (e) { return null; }
}
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }, safe = (u) => (/^https:\/\//i.test(u) ? u : '#'), mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const PEAKS = [16, 30, 50, 36, 66, 86, 56, 40, 73, 100, 63, 33, 23, 50, 76, 93, 60, 43, 70, 46, 26, 56, 36, 20];
function card(i, n, live) {
  const t = L(), a = esc(n.to), b = esc(n.fr);
  if (i.k === 'letter') return `<div class="card c-letter"${i.t.length > 260 ? ` style="font-size:${i.t.length > 430 ? 19 : 22}px"` : ''}>${esc(t.dear(n.to))}\n\n${esc(i.t)}<em>${b}</em></div>`;
  if (i.k === 'photo') return `<figure class="card c-photo"><div class="ph" style="aspect-ratio:${clamp(i.r || 1, 0.72, 1.5)}"><img src="${esc(i.url)}" alt="${esc(i.c || t.k.photo[0])}"${i.url === '/img/room-d.webp' ? ' style="object-position:97% 50%"' : ''}></div>${i.c ? `<figcaption>${esc(i.c)}</figcaption>` : ''}</figure>`;
  if (i.k === 'voice') { const p = i.p && i.p.length ? i.p : PEAKS; return `<div class="card c-voice"><div class="t">${esc(i.c || t.vdef(n.fr))}</div><div class="bars">${p.map((v) => `<i style="height:${Math.max(8, v)}%"></i>`).join('')}</div><div class="vp">${live ? `<button class="play" data-do="play" aria-label="${t.play}">${I.play}</button>` : `<span class="play">${I.play}</span>`}<span class="tm">0:00 ${t.of} ${mmss(i.s)}</span></div></div>`; }
  if (i.k === 'promise') return `<div class="card c-promise"><div>${esc(t.owes(n.fr, n.to))}</div><div class="t">${esc(i.t)}</div><div class="b"><em>${b}</em><span>${t.until}</span></div></div>`;
  if (i.k === 'link') return `<div class="card c-link"><div class="hd"><span>${I.link}</span><div><div class="t">${esc(i.t || host(i.u))}</div>${i.t ? `<small>${esc(host(i.u))}</small>` : ''}</div></div>${i.n ? `<p>${esc(i.n)}</p>` : '<p></p>'}${live ? `<a class="btn pine" href="${esc(safe(i.u))}" target="_blank" rel="noopener noreferrer">${t.open}</a>` : `<span class="btn pine">${t.open}</span>`}</div>`;
  return `<div class="card c-note"><div class="t">${t[i.h]}</div><p>${esc(i.t)}</p></div>`;
}

/* ---------------- screens ---------------- */
let cur = 'home', arg, vo = null;
const ui = $('#ui'), snd = () => `<button class="ib snd r" data-do="mute" aria-pressed="${!muted}" aria-label="${L().snd}">${muted ? I.off : I.on}</button>`;
const bar = (o = {}) => `<header class="bar">${o.back === false ? '<span class="logo">Noel</span>' : `<button class="ib" data-do="back" aria-label="${L().bk}">${I.back}</button>`}${o.step ? `<div class="steps" role="img" aria-label="${o.step}/4">${[1, 2, 3, 4].map((k) => `<i class="${k <= o.step ? 'on' : ''}"></i>`).join('')}</div>` : `${o.lang ? `<button class="lang" data-do="lang" aria-label="English / Español">${lang === 'en' ? '<b>EN</b> ES' : 'EN <b>ES</b>'}</button>` : ''}${snd()}`}</header>`;
const btn = (t, d, c = '', i = '') => `<button class="btn ${c}" data-do="${d}">${i}${t}</button>`, lnk = (t, d) => `<button class="lnk" data-do="${d}">${t}</button>`;
const page = (c, b, mid, foot) => `<section class="s ${c}">${b}<div class="mid">${mid}</div><div class="foot">${foot}</div></section>`;
const zeb = () => `<a class="zeb" href="https://zebraish.com" target="_blank" rel="noopener">${L().by}</a>`;
const S = {
  home() { lay('room', 'room'); return page('side', bar({ back: false, lang: 1 }), `<h1>${L().homeH}</h1>`, `<p>${L().homeS}</p>${btn(L().make, 'new')}${lnk(L().demo, 'demo')}`); },
  arrive() { lay('room', 'room'); ['room-d', 'glass-d', 'sleigh'].forEach((k) => pic(k).catch(() => {})); return page('side', bar({ back: false, lang: 1 }), `<h1>${esc(L().title(noel.to, noel.fr))}</h1>`, `<p>${L().arrS}</p>${btn(L().look, 'look')}`); },
  fly() { return `<button id="skip" data-do="skip"><span>${L().skip}</span></button>`; },
  gift() { upBy = 0; fit(); lay('close', 'gift'); giftShut(); usePaper(noel.w).catch(() => {}); tagText(noel.to, noel.fr); return page('side', bar({ back: false }), '', `<button class="pull" data-do="pull"><i></i><b>${L().pull}</b><span>${L().pullS}</span></button>`).replace('</section>', '<div class="grab" aria-hidden="true"></div></section>'); },
  open() { lay('close', 'gift'); return page('side', bar({ back: false }), '', `<p style="font-size:20px">${esc(L().packed(noel.fr, noel.items.length))}</p>${btn(noel.items.length > 1 ? L().first : L().only, 'item0')}`); },
  item(n) {
    lay('floor', 'floor'); const c = noel.items.length, end = n === c - 1, i = noel.items[n];
    return `<section class="s item">${bar()}<div class="stage"><div class="tilt">${card(i, noel, true)}</div></div><div class="foot"><div class="nav">${c > 1 ? `<div class="dots" role="img" aria-label="${n + 1} ${L().of} ${c}">${noel.items.map((_, k) => `<i class="${k === n ? 'on' : ''}"></i>`).join('')}</div>` : '<span></span>'}${btn(end ? (c > 1 ? L().all : L().next) : L().next, end ? (c > 1 ? 'all' : 'turn') : 'item' + (n + 1))}</div></div></section>`;
  },
  all() {
    lay('floor', 'floor'); const pv = seen === 'preview', acts = pv ? btn(L().toSend, 'share') : btn(esc(L().back(noel.fr)), 'reply');
    return `<section class="s all">${bar()}<div class="wrapd"><div class="txt"><h1 style="font-size:36px">${esc(L().allH(noel.to))}</h1>${wide() ? `<div class="mid">${acts}${pv ? '' : btn(L().other, 'new', 'dk')}${lnk(L().vid, 'story')}${zeb()}</div>` : ''}</div><div class="pile">${noel.items.map((i, k) => `<button data-do="item${k}">${card(i, noel, false)}</button>`).join('')}</div></div>${wide() ? '' : `<div class="foot" style="gap:4px">${acts}${pv ? '' : btn(L().other, 'new', 'dk').replace('class="btn', 'style="margin-top:8px" class="btn')}${lnk(L().vid, 'story')}${pv ? '' : zeb()}</div>`}</section>`;
  },
  turn() { lay('room', 'room'); const pv = seen === 'preview'; return page('side', bar(), `<h1>${L().turn}</h1>`, `${pv ? btn(L().toSend, 'share') : btn(esc(L().back(noel.fr)), 'reply')}${btn(L().other, 'new', 'dk')}${zeb()}`); },
  names() { lay('room', 'plain'); const d = draft; return page('side plain', bar({ step: 1 }), `<h1 style="font-size:36px">${L().whoH}</h1><p class="sub">${L().whoS}</p><div class="fld"><label for="to">${L().to}</label><input type="text" id="to" maxlength="24" autocomplete="off" autocapitalize="words" value="${esc(d.to)}"></div><div class="fld"><label for="fr">${L().fr}</label><input type="text" id="fr" maxlength="24" autocomplete="given-name" autocapitalize="words" value="${esc(d.fr)}"></div><div class="chips" style="align-items:center"><span class="sub" style="font-size:15px">${L().group}</span><button data-do="friends">${L().friends}</button></div><div class="mytag" aria-hidden="true"></div>`, `<p class="err" role="alert"></p>${btn(L().next, 'names2')}`); },
  things() {
    lay('room', 'plain'); const sub = (k) => { const i = draft.items[k]; return i ? { letter: i.t, photo: i.c, voice: i.c || mmss(i.s || 0), promise: i.t, link: i.t || host(i.u) }[k] || L().k[k][1] : L().k[k][1]; };
    return page('side plain', bar({ step: 2 }), `<h1 style="font-size:36px">${L().inH}</h1><p class="sub">${L().inS}</p><div class="rows">${KINDS.map((k) => `<button class="row ${draft.items[k] ? 'on' : ''}" data-do="edit-${k}">${I[k]}<span><b>${L().k[k][0]}</b><small>${esc(sub(k))}</small></span>${draft.items[k] ? '' : I.plus}</button>`).join('')}</div>`, `<p class="err" role="alert"></p>${btn(L().wrap, 'paper')}`);
  },
  edit(k) {
    lay('room', 'plain'); const i = draft.items[k] || {}, t = L(), chips = (a) => `<div class="chips">${a.map((s, n) => `<button data-do="idea" data-n="${n}">${esc(s.split('\n')[0])}</button>`).join('')}</div>`; let m = '';
    if (k === 'letter') m = `<h1 style="font-size:36px">${t.letH}</h1><textarea id="f" rows="8" maxlength="600" placeholder="${t.letP}" aria-label="${t.k.letter[0]}">${esc(i.t || '')}</textarea>${chips(t.letI)}`;
    if (k === 'promise') m = `<h1 style="font-size:36px">${t.proH}</h1><textarea id="f" rows="3" maxlength="80" placeholder="${t.proP}" aria-label="${t.k.promise[0]}">${esc(i.t || '')}</textarea>${chips(t.proI)}`;
    if (k === 'photo') m = `<h1 style="font-size:36px">${t.phoH}</h1><input class="file" type="file" id="f" accept="image/*"><label class="drop" for="f"></label><div class="fld"><label for="c">${t.phoC}</label><input type="text" id="c" maxlength="80" placeholder="${t.phoCP}" value="${esc(i.c || '')}"></div>`;
    if (k === 'voice') m = `<h1 style="font-size:36px">${t.voiH}</h1><p class="sub">${t.voiS}</p><div class="recbox" style="display:flex;flex-direction:column;gap:14px;padding:20px 0;align-items:center"></div><div class="fld"><label for="c">${t.voiC}</label><input type="text" id="c" maxlength="60" placeholder="${t.voiCP}" value="${esc(i.c || '')}"></div>`;
    if (k === 'link') m = `<h1 style="font-size:36px">${t.linH}</h1><div class="fld"><label for="f">${t.linU}</label><input type="url" id="f" inputmode="url" maxlength="600" placeholder="https://" value="${esc(i.u || '')}"></div><div class="fld"><label for="c">${t.linT}</label><input type="text" id="c" maxlength="40" placeholder="${t.linTP}" value="${esc(i.t || '')}"></div><div class="fld"><label for="n">${t.linN}</label><input type="text" id="n" maxlength="90" placeholder="${t.linNP}" value="${esc(i.n || '')}"></div>`;
    return page('side plain', bar(), m, `<p class="err" role="alert"></p>${btn(t.put, 'put')}${draft.items[k] ? lnk(t.out, 'out') : ''}`);
  },
  paper() { upBy = 0.085; fit(); lay('close', 'paper'); giftShut(); usePaper(draft.w).catch(() => {}); tagText(draft.to, draft.fr); const C = ['#9c1626', '#1f5140', '#e3d2b0', '#1f355c'], can = xmas() > Date.now(); if (!can) draft.lock = false; return page('side', bar({ step: 3 }), `<h1 style="font-size:36px">${L().papH}</h1>${can ? `<p class="sub">${L().papS}</p>` : ''}`, `<div class="sw">${C.map((c, k) => `<button data-do="col${k}" style="background-color:${c}" aria-label="${L().col[k]}" aria-pressed="${draft.w === k}"></button>`).join('')}</div>${can ? `<label class="chk">${L().lock}<input type="checkbox" id="lock"${draft.lock ? ' checked' : ''}></label>` : ''}<p class="err" role="alert"></p>${btn(L().tie, 'tie')}<p class="sub" style="font-size:14px;text-align:center">${L().keep}</p>`); },
  share() { upBy = 0.07; fit(); lay('close', 'paper'); giftShut(); usePaper(made.w).catch(() => {}); tagText(made.to, made.fr); return page('side', bar({ back: false }), `<h1>${esc(L().rdyH(made.to))}</h1><p>${made.open ? L().rdyL : L().rdyS}</p>`, `${btn(L().wa, 'wa', '', I.chat)}<div class="two">${btn(L().copy, 'copy', 'dk', I.link)}${navigator.share ? btn(L().share, 'native', 'dk', I.share) : btn(L().story, 'story', 'dk', I.video)}</div>${navigator.share ? btn(L().story, 'story', 'dk', I.video) : ''}${lnk(esc(L().see(made.to)), 'preview')}`); },
  story() { lay('room', 'plain'); return page('side plain', bar(), `<h1 style="font-size:36px">${L().stH}</h1><p class="sub">${L().stS}</p><canvas class="pv" width="540" height="960"></canvas>`, `<div class="prog" hidden><i></i></div><p class="err" role="alert"></p>${btn(L().mk, 'film', '', I.video)}${btn(L().pic, 'still', 'dk', I.photo)}`); },
  locked() { upBy = 0.035; fit(); lay('close', 'paper'); giftShut(); usePaper(noel.w).catch(() => {}); tagText(noel.to, noel.fr); return page('side', bar({ back: false, lang: 1 }), `<h1>${esc(L().lkH(noel.to))}</h1><p>${esc(L().lkS(noel.fr))}</p>`, `<div class="count" role="timer"><span class="ct">${I.lock}${L().lkT}</span><div class="cd">${L().lkU.map((u) => `<span><b>00</b><small>${u}</small></span>`).join('')}</div><span class="sub">${L().lkO(new Date(noel.until).toLocaleString(lang === 'es' ? 'es' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', hour12: lang !== 'es' }))}</span></div>${btn(L().wait, 'new')}`); },
  gone() { lay('room', 'room'); return page('side', bar({ back: false, lang: 1 }), `<h1>${L().exH}</h1><p>${L().exS}</p>`, btn(L().new, 'new')); },
  down() { lay('room', 'room'); return page('side', bar({ back: false, lang: 1 }), `<h1>${L().dnH}</h1><p>${L().dnS}</p>`, btn(L().retry, 'retry')); },
};
const xmas = () => new Date(2026, 11, 25, 7).getTime();
let cdT;
function draw(quietly) {
  if (vo) { vo.pause(); vo = null; duck(false); } stopRec(true); clearInterval(cdT); document.documentElement.lang = lang; ui.innerHTML = S[cur](arg); ui.scrollTop = 0; (AFTER[cur] || (() => {}))(arg);
  if (!quietly && !RM && cur !== 'fly') { const e = $$('.mid>*,.foot>*:not(.err)', ui).slice(0, 12); if (e.length) gsap.from(e, { opacity: 0, y: 14, duration: 0.6, stagger: 0.04, ease: 'power3.out', clearProps: 'opacity,transform' }); }
}
function go(n, a, rep) { cur = n; arg = a; const st = { n, a }; try { history[rep ? 'replaceState' : 'pushState'](st, ''); } catch (e) { /* sandboxed */ } draw(); const h = $('h1', ui); if (h) { h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }); } }
addEventListener('popstate', (e) => { const s = e.state; if (!s || !S[s.n]) return; resetRoom(); let n = s.n; if (n === 'fly') n = 'arrive'; if (['arrive', 'gift', 'open', 'item', 'all', 'turn', 'locked'].includes(n) && !noel) n = 'home'; if (n === 'share' && !made) n = 'home'; if ((n === 'paper' || n === 'things') && made && !list(draft).length) n = 'share'; cur = n; arg = s.a; if (n === 'open') { lay('close', 'gift'); } draw(); if (n === 'open') { gsap.set('#close .open', { opacity: 1 }); gsap.set('#tag', { opacity: 0 }); gsap.set('#close .glow', { opacity: 0.55 }); } });
const err = (t) => { const e = $('.err', ui); if (e) { e.textContent = ''; e.textContent = t; e.scrollIntoView({ block: 'nearest' }); } };

/* the pull */
function bindPull() {
  let y0 = null, d = 0, did = false; const g = $('.grab', ui), b = $('.pull', ui);
  const fire = () => { if (did || cur !== 'gift') return; did = true; audio(); ui.style.pointerEvents = 'none'; $('.foot', ui).style.opacity = 0; giftOpen(() => { ui.style.pointerEvents = ''; if (cur === 'gift') go('open'); }); };
  [g, b].forEach((e) => { e.addEventListener('pointerdown', (v) => { y0 = v.clientY; audio(); try { e.setPointerCapture(v.pointerId); } catch (x) { /* mouse */ } }); e.addEventListener('pointermove', (v) => { if (y0 === null || did) return; d = clamp(v.clientY - y0, 0, 140); gsap.set('#lid', { visibility: 'visible', y: d * 0.03, rotation: Math.sin(d * 0.35) * 0.5 }); gsap.set(cbox, { y: d * 0.08 }); if (d > 84) { gsap.to(cbox, { y: 0, duration: 0.5 }); fire(); } }); ['pointerup', 'pointercancel'].forEach((n) => e.addEventListener(n, () => { if (!did && y0 !== null) { gsap.to([cbox], { y: 0, duration: 0.3 }); gsap.set('#lid', { visibility: 'hidden', y: 0, rotation: 0 }); } y0 = null; })); });
  b.addEventListener('click', fire); S.pullNow = fire;
}
function pile() {
  const p = $('.pile', ui), n = noel.items.length, W = p.clientWidth, H = Math.max(p.clientHeight, 340), cols = n === 1 ? 1 : wide() && n > 3 ? 3 : 2, bs = $$('button', p);
  const place = (cw) => { const h = Array(cols).fill(0), out = []; bs.forEach((b, i) => { const c = h.indexOf(Math.min(...h)), s = cw / b.offsetWidth; out.push([c, h[c], s]); h[c] += b.offsetHeight * s + 14; }); return [Math.max(...h) - 14, out]; };
  bs.forEach((b) => { b.style.width = b.firstElementChild.offsetWidth + 'px'; }); let cw = Math.min((W - 16 * (cols - 1)) / cols, 320), [h, o] = place(cw); while (h > H - 16 && cw > 90) { cw *= 0.95; [h, o] = place(cw); }
  const x0 = (W - cw * cols - 16 * (cols - 1)) / 2, y0 = Math.max(6, (H - h) / 2);
  bs.forEach((b, i) => { const [c, y, s] = o[i], r = [-3, 2.5, 2, -2.5, 1.5][i % 5]; gsap.set(b, { x: x0 + c * (cw + 16), y: y0 + y, scale: s, rotation: r }); if (!RM) gsap.from(b, { y: y0 + y - 60, opacity: 0, rotation: r * 4, duration: 0.7, delay: 0.1 * i, ease: 'power3.out' }); });
}
const AFTER = {
  gift: bindPull,
  item() {
    const c = $('.stage .tilt', ui), k = noel.items[arg], r = [-1.4, 1.8, -1.6, 1.6, -1.2][arg % 5], st = $('.stage', ui); paper();
    const avail = innerHeight - 190, s = Math.min(1, avail / c.offsetHeight, (st.clientWidth) / (c.offsetWidth + 8)); if (s < 0.72 && k.k === 'letter') { st.style.alignItems = 'flex-start'; } const z = k.k === 'letter' ? Math.max(s, 0.72) : s; c.style.height = c.offsetHeight * z + 'px'; c.style.transformOrigin = '50% 0'; gsap.set(c, { scale: z, rotation: r });
    if (!RM) { gsap.from(c, { y: innerHeight * 0.5, rotation: r * 7, opacity: 0, duration: 0.95, ease: 'power3.out' }); const im = $('img', c); if (im) gsap.fromTo(im, { filter: 'brightness(.1) sepia(.8) blur(5px)' }, { filter: 'brightness(1) sepia(0) blur(0px)', duration: 2.4, delay: 0.7, ease: 'power1.inOut' }); if (k.k === 'promise') { gsap.from($('.b em', c), { scale: 2.2, opacity: 0, duration: 0.35, delay: 0.95, ease: 'power4.in' }); setTimeout(() => puff(140, 0, 0.14, 0.5, 0.8), 1250); } if (k.k === 'letter') gsap.from($('.card', c), { clipPath: 'inset(33% 0% 33% 0%)', duration: 0.8, delay: 0.55, ease: 'power2.inOut', clearProps: 'clipPath' }); }
  },
  all: () => { const im = $$('.pile img', ui); Promise.all(im.map((i) => (i.decode ? i.decode().catch(() => {}) : 0))).then(() => { if (cur === 'all') pile(); }); },
  names() { const up = () => { const a = $('#to', ui).value.trim(), b = $('#fr', ui).value.trim(); $('.mytag', ui).innerHTML = `<b${a.length > 9 ? ` style="font-size:${Math.max(20, 400 / (a.length + 1))}px"` : ''}>${esc(L().forr)} ${esc(a || '…')}</b><span${b.length > 9 ? ` style="font-size:${Math.max(17, 260 / b.length)}px"` : ''}>${esc(L().love)} ${esc(b || '…')}</span>`; draft.to = a; draft.fr = b; }; up(); $('#to', ui).oninput = $('#fr', ui).oninput = up; $$('input', ui).forEach((i, n) => i.addEventListener('keydown', (e) => { if (e.key === 'Enter') { if (n === 0) $('#fr', ui).focus(); else ACT.names2(); } })); },
  edit(k) { if (k === 'photo') { showPhoto(); $('#f', ui).onchange = takePhoto; } if (k === 'voice') { tmp = draft.items.voice ? { ...draft.items.voice } : null; showRec(); } },
  story() { storyPrep().then(() => { const c = $('.pv', ui); if (c) paintStory(c.getContext('2d'), 540, 960, storyOf(), 1.4, 4); }).catch(() => {}); film = null; },
  locked() { const f = () => { const s = Math.ceil((noel.until - Date.now()) / 1000); if (s <= 0) { clearInterval(cdT); return location.reload(); } [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].forEach((v, i) => { const b = $$('.cd b', ui)[i], n = String(v).padStart(2, '0'); if (b && b.textContent !== n) b.textContent = n; }); }; f(); cdT = setInterval(f, 250); },
};

/* ---------------- photo and voice ---------------- */
let tmp = null, rec = null;
const b64 = (blob) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = no; r.readAsDataURL(blob); });
const jpeg = (c, q) => new Promise((ok) => c.toBlob(ok, 'image/jpeg', q));
function showPhoto() { const i = tmp && tmp.k === 'photo' ? tmp : draft.items.photo; tmp = i || null; $('.drop', ui).innerHTML = i ? `<img src="${esc(i.url)}" alt="">` + `<span style="padding:0 0 14px">${L().change}</span>` : `${ic('<path d="M4 4.500h16v15H4z"/><path d="M4 16l5-5 4 4 2.500-2.500L20 17"/><circle cx="15.500" cy="8.500" r="1.300"/>', 34)}<span>${L().phoB}</span>`; }
async function takePhoto(e) {
  const f = e.target.files[0]; if (!f) return; err(''); const u = URL.createObjectURL(f);
  try { const im = new Image(); im.src = u; await im.decode(); const s = Math.min(1, 1400 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); const b = await jpeg(c, 0.82); if (!b) throw new Error('blob'); tmp = { k: 'photo', blob: b, url: URL.createObjectURL(b), r: c.width / c.height }; if (cur === 'edit' && arg === 'photo') showPhoto(); } catch (x) { err(L().phoE); } finally { URL.revokeObjectURL(u); }
}
function showRec() { const b = $('.recbox', ui); if (!b) return; const has = tmp && tmp.blob; b.innerHTML = rec ? `<button class="rec on" data-do="rec" aria-label="${L().stop}">${I.stop}</button><b class="rt">0:00</b>` : `<button class="rec" data-do="rec" aria-label="${has ? L().redo : L().rec}">${I.mic}</button><b>${has ? L().redo : L().rec}</b>${has ? `<audio controls src="${tmp.url}" style="width:100%"></audio>` : ''}`; }
async function startRec() {
  err(''); if (!navigator.mediaDevices || !window.MediaRecorder) return err(L().voiN); let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { return err(L().voiE); }
  if (cur !== 'edit' || arg !== 'voice') return st.getTracks().forEach((t) => t.stop()); audio(); duck(true); if (master) master.gain.value = 0;
  const type = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find((t) => MediaRecorder.isTypeSupported(t)), mr = new MediaRecorder(st, { ...(type ? { mimeType: type } : {}), audioBitsPerSecond: 64000 }), parts = [], peaks = [], t0 = Date.now(); let an, buf;
  if (ac) { an = ac.createAnalyser(); an.fftSize = 512; ac.createMediaStreamSource(st).connect(an); buf = new Uint8Array(512); }
  const iv = setInterval(() => { const s = (Date.now() - t0) / 1000, e = $('.rt', ui); if (e) e.textContent = mmss(s); if (an) { an.getByteTimeDomainData(buf); let m = 0; buf.forEach((v) => { m = Math.max(m, Math.abs(v - 128)); }); peaks.push(m); } if (s >= 60) stopRec(); }, 80);
  mr.ondataavailable = (e) => e.data.size && parts.push(e.data);
  mr.onstop = () => { clearInterval(iv); st.getTracks().forEach((t) => t.stop()); if (master) master.gain.value = muted ? 0 : 0.8; duck(false); const drop = rec && rec.drop; rec = null; if (drop) return; const s = (Date.now() - t0) / 1000, b = new Blob(parts, { type: (mr.mimeType || 'audio/mp4').split(';')[0] }), mx = Math.max(12, ...peaks), n = 24, p = peaks.length ? Array.from({ length: n }, (_, i) => Math.round(100 * Math.max(...peaks.slice(Math.floor(i * peaks.length / n), Math.floor(i * peaks.length / n) + Math.max(1, Math.ceil(peaks.length / n)))) / mx)) : PEAKS; if (b.size > 200) tmp = { k: 'voice', blob: b, url: URL.createObjectURL(b), s: Math.max(1, Math.min(60, Math.round(s))), p }; showRec(); };
  rec = { mr }; mr.start(500); showRec();
}
function stopRec(drop) { if (!rec) return; rec.drop = !!drop; if (rec.mr.state !== 'inactive') rec.mr.stop(); }

/* ---------------- pictures and film for sharing ---------------- */
function wrapText(x, s, w) { const out = []; String(s).split('\n').forEach((p) => { let l = ''; p.split(' ').forEach((q) => { while (x.measureText(q).width > w && q.length > 1) { let n = q.length; while (n > 1 && x.measureText(q.slice(0, n)).width > w) n--; if (l) { out.push(l); l = ''; } out.push(q.slice(0, n)); q = q.slice(n); } const t = l ? l + ' ' + q : q; if (x.measureText(t).width > w && l) { out.push(l); l = q; } else l = t; }); out.push(l); }); return out; }
function text(x, s, X, Y, w, size, lh, font, col, al = 'left') { x.font = `${size}px ${font}`; x.fillStyle = col; x.textAlign = al; x.textBaseline = 'alphabetic'; const l = wrapText(x, s, w); l.forEach((q, i) => x.fillText(q, X, Y + size * 0.82 + i * lh)); return l.length * lh; }
const FD = 'Gloock,serif', FH = 'Aurore,cursive', FU = 'Figtree,sans-serif', cover = (x, im, X, Y, W, H, px = 0.5, py = 0.5, z = 1) => { const s = Math.max(W / im.width, H / im.height) * z, w = im.width * s, h = im.height * s; x.drawImage(im, X + (W - w) * px, Y + (H - h) * py, w, h); return [X + (W - w) * px, Y + (H - h) * py, w, h]; };
const grad = (x, y0, y1, a, b, W, H) => { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); };
const fonts = () => Promise.all([`40px ${FD}`, `40px ${FH}`, `600 40px ${FU}`].map((f) => document.fonts.load(f, 'aé')));
const storyOf = () => (made ? { ...made, full: false } : { ...noel, full: true });
async function storyPrep() { const n = storyOf(); await Promise.all([fonts(), pic('room-p'), pic('glass-p'), pic('floor'), pic('sleigh'), ...['gift-', 'open-', 'lid-'].map((p) => pic(p + n.w))]); const ph = n.full && n.items.find((i) => i.k === 'photo'); if (ph && !ph.im) { try { const im = new Image(); im.crossOrigin = 'anonymous'; im.src = ph.url + (ph.url.includes('?') ? '&c=1' : ''); await im.decode(); ph.im = im; } catch (e) { ph.im = null; } } }
function cardOn(x, i, n, W, H, p) {
  const t = L(), k = W / 540, e = 1 - Math.pow(1 - clamp(p / 0.5), 3); x.save(); x.translate(W / 2, H * 0.47 + (1 - e) * H * 0.6); x.rotate((-0.03 + (1 - e) * 0.2) * (i.k === 'photo' ? -1 : 1)); x.scale(k, k); const w = 430, pad = 38; x.shadowColor = 'rgba(12,5,0,.55)'; x.shadowBlur = 40 * k; x.shadowOffsetY = 22 * k;
  const sheet = (h, c) => { x.fillStyle = c; x.fillRect(-w / 2, -h / 2, w, h); x.shadowColor = 'transparent'; }, X = -w / 2 + pad, iw = w - pad * 2;
  if (i.k === 'letter') { let s = 34, h; const body = `${t.dear(n.to)}\n\n${i.t}`; for (;; s -= 1) { x.font = `${s}px ${FH}`; h = wrapText(x, body, iw).length * s * 1.22 + s * 2 + 76; if (h < 700 || s < 16) break; } sheet(Math.max(h, 480), '#f7f0e1'); const H2 = Math.max(h, 480); const u = text(x, body, X, -H2 / 2 + 40, iw, s, s * 1.22, FH, '#1c2a4a'); text(x, n.fr, X, -H2 / 2 + 50 + u, iw, s * 1.35, s * 1.5, FH, '#1c2a4a'); }
  else if (i.k === 'photo') { const r = clamp(i.r || 1, 0.72, 1.5), pw = w - 40, ph = pw / r, ch = i.c ? 90 : 26, h = ph + 20 + ch; sheet(h, '#fbf8f0'); x.save(); x.beginPath(); x.rect(-pw / 2, -h / 2 + 20, pw, ph); x.clip(); x.fillStyle = '#20140c'; x.fill(); if (i.im) cover(x, i.im, -pw / 2, -h / 2 + 20, pw, ph, i.url === '/img/room-d.webp' ? 0.97 : 0.5); x.restore(); if (i.c) text(x, i.c, 0, -h / 2 + ph + 34, pw, i.c.length > 34 ? 25 : 32, i.c.length > 34 ? 28 : 36, FH, '#1d2420', 'center'); }
  else if (i.k === 'promise') { x.font = `46px ${FD}`; const l = wrapText(x, i.t, iw).length, h = 250 + l * 51; sheet(h, '#8c1522'); text(x, t.owes(n.fr, n.to), X, -h / 2 + 40, iw, 22, 26, FU, '#ffe9d2'); text(x, i.t, X, -h / 2 + 88, iw, 46, 51, FD, '#fff4e2'); x.strokeStyle = 'rgba(255,233,210,.55)'; x.lineWidth = 2; x.setLineDash([7, 6]); x.beginPath(); x.moveTo(X, h / 2 - 110); x.lineTo(-X, h / 2 - 110); x.stroke(); x.setLineDash([]); text(x, n.fr, X, h / 2 - 84, iw / 2, 40, 44, FH, '#fff4e2'); text(x, t.until.replace('<br>', '\n'), -X, h / 2 - 86, iw / 1.6, 18, 24, FU, '#ffe9d2', 'right'); }
  else { const ti = i.k === 'voice' ? i.c || t.vdef(n.fr) : i.k === 'link' ? i.t || host(i.u) : t[i.h], su = i.k === 'link' ? i.n || host(i.u) : i.k === 'note' ? i.t : ''; x.font = `38px ${FD}`; const l = wrapText(x, ti, iw).length; x.font = `34px ${FH}`; const m = su ? wrapText(x, su, iw).length : 0, h = 80 + l * 44 + (m ? m * 40 + 18 : 0) + (i.k === 'voice' ? 110 : 0); sheet(h, '#f7f0e1'); text(x, ti, X, -h / 2 + 40, iw, 38, 44, FD, '#1d2420'); if (su) text(x, su, X, -h / 2 + 58 + l * 44, iw, 34, 40, FH, '#1c2a4a'); if (i.k === 'voice') { const q = i.p && i.p.length ? i.p : PEAKS, s = iw / q.length; q.forEach((v, j) => { x.fillStyle = j / q.length < p / 2 ? '#8c1522' : '#b9a98a'; const g = Math.max(6, v * 0.8); x.fillRect(X + j * s, h / 2 - 80 - g / 2, s * 0.62, g); }); } }
  x.restore();
}
const LEN = (n) => (n.full ? 5.6 + n.items.length * 2.3 + 2.8 : 9);
/* one frame of the story film: the room, the ribbon, then either what was inside or an invitation */
function paintStory(x, W, H, n, t, clock) {
  const k = W / 540, tx = (s, y, sz, f = FD, c = '#f6ecd9') => text(x, s, 36 * k, y * k, W - 72 * k, sz * k, sz * 1.1 * k, f, c), foot = (s) => { text(x, s, W / 2, 846 * k, W - 60 * k, 24 * k, 30 * k, `${FU}`, '#f6ecd9', 'center'); };
  x.globalAlpha = 1; x.fillStyle = '#0e1c17'; x.fillRect(0, 0, W, H); const head = n.full ? L().title(n.to, n.fr) : L().title(n.to, n.fr);
  const room = (z, sl) => { burn(clock); const w = Math.round(W * z), h = Math.round(H * z); x.save(); x.translate(-(w - W) * 0.3, -(h - H) * 0.7); x.drawImage(IM['room-p'], 0, 0, w, h); roomFx(x, w, h, 'p', clock, sl); x.restore(); grad(x, 0, H * 0.42, 'rgba(8,18,14,.85)', 'rgba(8,18,14,0)', W, H); grad(x, H, H * 0.72, 'rgba(10,14,11,.88)', 'rgba(10,14,11,0)', W, H); };
  const gift = (o) => { const z = 1.03 + o * 0.04, a = clamp((o - 0.08) / 0.2), L1 = clamp((o - 0.1) / 0.9), im = (q, al = 1) => { x.globalAlpha = al; cover(x, q, 0, 0, W, H, 0.5, 0.5, z); x.globalAlpha = 1; }; im(IM['gift-' + n.w]); if (a < 1) { x.save(); x.globalAlpha = 1 - a; x.translate(W * (0.5 + (0.536 - 0.5) * z), H * (0.5 + (0.704 - 0.5) * z)); x.rotate(0.14); const s1 = Math.min(37, 330 / (n.to.length + 5)) * k, s2 = Math.min(25, 260 / (n.fr.length + L().love.length)) * k; text(x, `${L().forr} ${n.to}`, 0, -s1 * 0.95, 400 * k, s1, s1, FH, '#2a241d', 'center'); text(x, `${L().love} ${n.fr}`, 0, s1 * 0.2, 400 * k, s2, s2, FH, '#2a241d', 'center'); x.restore(); } if (a > 0) { im(IM['open-' + n.w], a); const g = x.createRadialGradient(W * 0.53, H * 0.58, 0, W * 0.53, H * 0.58, W * 0.6); g.addColorStop(0, `rgba(255,190,96,${0.5 * a})`); g.addColorStop(1, 'rgba(255,150,50,0)'); x.globalCompositeOperation = 'screen'; x.fillStyle = g; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over'; if (L1 < 1) { x.save(); const e = L1 * L1 * (2 - L1); x.globalAlpha = clamp((1 - L1) * 4); x.translate(W / 2 + e * H * 0.08, H * 0.6 - e * H * 0.6); x.rotate(e * 0.2); x.translate(-W / 2, -H * 0.6); cover(x, IM['lid-' + n.w], 0, 0, W, H, 0.5, 0.5, z); x.restore(); } } grad(x, 0, H * 0.25, 'rgba(8,18,14,.75)', 'rgba(8,18,14,0)', W, H); grad(x, H, H * 0.78, 'rgba(10,14,11,.88)', 'rgba(10,14,11,0)', W, H); };
  const end = (s) => { room(1.02, -1); tx(s, 120, 52); foot(location.host); };
  if (t < 3) { room(1.02 + t * 0.03, t / 3); x.globalAlpha = clamp(t / 0.6); tx(head, 120, 52); x.globalAlpha = 1; foot(location.host); }
  else if (t < 5.6) gift(clamp((t - 4) / 1.3)); else if (n.full && t < 5.6 + n.items.length * 2.3) { const q = (t - 5.6) / 2.3, i = Math.floor(q); cover(x, IM.floor, 0, 0, W, H); const v = x.createRadialGradient(W / 2, H / 2, W * 0.3, W / 2, H / 2, H * 0.7); v.addColorStop(0, 'rgba(8,4,2,0)'); v.addColorStop(1, 'rgba(8,4,2,.6)'); x.fillStyle = v; x.fillRect(0, 0, W, H); if (i > 0 && q - i < 0.22) cardOn(x, n.items[i - 1], n, W, H, 2.3); cardOn(x, n.items[i], n, W, H, (q - i) * 2.3); }
  else end(n.full ? L().ends : head);
  const f = t < 3 ? clamp((t - 2.75) / 0.25) : t < 5.6 ? Math.max(1 - clamp((t - 3) / 0.3), clamp((t - 5.35) / 0.25)) : 1 - clamp((t - 5.6) / 0.3); if (f > 0) { x.fillStyle = `rgba(10,18,14,${f})`; x.fillRect(0, 0, W, H); }
}
async function preview1200(n) { await Promise.all([fonts(), pic('room-d'), pic('glass-d')]); const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 1200; c.height = 630; x.save(); x.translate(0, -22); x.drawImage(IM['room-d'], 0, 0, 1200, 675); burn(4); roomFx(x, 1200, 675, 'd', 4); x.restore(); const g = x.createLinearGradient(0, 0, 520, 0); g.addColorStop(0, 'rgba(8,18,14,.55)'); g.addColorStop(1, 'rgba(8,18,14,0)'); x.fillStyle = g; x.fillRect(0, 0, 1200, 630); let s = 54, l; const h = n.title || L().title(n.to, n.fr); for (;; s -= 2) { x.font = `${s}px ${FD}`; l = wrapText(x, h, 316).length; if (l * s * 1.08 < 380 || s < 26) break; } const y = 292 - l * s * 0.54; const u = text(x, h, 56, y, 316, s, s * 1.08, FD, '#f6ecd9'); text(x, 'Noel', 56, y + u + 22, 300, 28, 32, FD, '#f2b661'); return c; }
let film = null;
async function save(blob, name) { const f = new File([blob], name, { type: blob.type }); if (navigator.canShare && navigator.canShare({ files: [f] }) && /Android|iPhone|iPad|Macintosh.*Mobile/i.test(navigator.userAgent)) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } } const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
async function shoot() {
  const c = $('.pv', ui), type = window.MediaRecorder && c.captureStream && ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find((t) => MediaRecorder.isTypeSupported(t)); if (!type) return err(L().noV);
  err(''); audio(); const b = $('[data-do=film]', ui), n = storyOf(), D = LEN(n); b.disabled = true; b.textContent = L().mking; await storyPrep(); if (!c.isConnected) return; c.width = 1080; c.height = 1920; const x = c.getContext('2d'), P = $('.prog', ui); P.hidden = false; filming = true;
  const st = c.captureStream(30); let tap; if (ac) { tap = ac.createMediaStreamDestination(); master.connect(tap); st.addTrack(tap.stream.getAudioTracks()[0]); } const mr = new MediaRecorder(st, { mimeType: type, videoBitsPerSecond: 7e6 }), parts = []; mr.ondataavailable = (e) => e.data.size && parts.push(e.data);
  const done = new Promise((ok) => { mr.onstop = ok; }); quiet(); paintStory(x, 1080, 1920, n, 0, 4); mr.start(500); music(); jingles(16); const t0 = performance.now(); let rung = false;
  await new Promise((ok) => { const f = () => { const t = (performance.now() - t0) / 1000; if (!c.isConnected || t >= D) return ok(); paintStory(x, 1080, 1920, n, t, t + 4); if (t > 4.05 && !rung) { rung = true; ribbon(); [523, 659, 784, 1047, 1319].forEach((q, i) => bell(q, 0.2 + i * 0.09, 0.09, 3)); } $('i', P).style.width = (t / D) * 100 + '%'; requestAnimationFrame(f); }; f(); });
  mr.stop(); await done; if (tap) master.disconnect(tap); filming = false; if (!c.isConnected) return; const vb = new Blob(parts, { type: type.split(';')[0] }); film = vb; const v = document.createElement('video'); Object.assign(v, { src: URL.createObjectURL(vb), className: 'pv', muted: true, loop: true, autoplay: true, playsInline: true, controls: true }); quiet(); c.replaceWith(v); P.hidden = true; b.disabled = false; b.dataset.do = 'savefilm'; b.innerHTML = I.video + L().sv; $('.sub', ui).textContent = L().stR;
}

/* ---------------- what the buttons do ---------------- */
let busy = false;
async function tie() {
  if (busy) return; busy = true; err(''); const b = $('[data-do=tie]', ui); b.disabled = true; b.textContent = L().tying; audio(); const d = draft, its = list(d), fail = (m) => { busy = false; b.disabled = false; b.textContent = L().tie; err(m); };
  const anim = new Promise((ok) => giftClose(ok));
  try {
    const items = await Promise.all(its.map(async (i) => (i.blob ? { ...i, blob: undefined, url: undefined, im: undefined, b: await b64(i.blob) } : { ...i }))); let og; try { og = await b64(await jpeg(await preview1200(d), 0.84)); } catch (e) { console.error(e); }
    const open = d.lock ? xmas() : 0, r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ g: lang, to: d.to, fr: d.fr, w: d.w, open: open || undefined, og, items }) }), j = await r.json().catch(() => ({})); await anim;
    if (!r.ok || !j.id) return fail({ slow: L().e.slow, big: L().e.big, photo: L().e.big, voice: L().e.big }[j.error] || L().e.x);
    busy = false; made = { g: lang, to: d.to, fr: d.fr, w: d.w, open, items: its, url: `${location.origin}/g/${j.id}` }; noel = null; seen = 'live'; [784, 1047, 1319].forEach((f, i) => bell(f, i * 0.12, 0.1)); draft = fresh('', d.fr); if (cur === 'paper') go('share');
  } catch (e) { console.error(e); await anim; fail(L().e.net); }
}
const copy = async (t) => { try { await navigator.clipboard.writeText(t); } catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); } };
function fly() {
  audio(); music(); go('fly'); if (RM) return land(); jingles(26); const dim = $('#room .dim'), tall = kind === 'p', at = tall ? 0.45 : 0; sleighP.v = -1;
  const cut = () => { if (cur !== 'fly') return; shot = tall; fit(); gsap.set(rbox, { transformOrigin: '50.5% 38%', scale: 1 }); };
  S.tl = gsap.timeline({ onComplete: land }); if (tall) S.tl.to(rbox, { scale: 1.12, transformOrigin: '20% 50%', duration: at, ease: 'power2.in' }, 0).to(dim, { opacity: 1, duration: at }, 0).call(cut, null, at).to(dim, { opacity: 0, duration: 0.6 }, at + 0.15); else cut();
  S.tl.to(rbox, { scale: 1.16, duration: 3.6, ease: 'sine.inOut' }, at + 0.1).fromTo(sleighP, { v: 0 }, { v: 1, duration: 3.5, ease: 'none', immediateRender: false }, at + 0.3).to(dim, { opacity: 0.82, duration: 0.16 }, at + 3.7).to(dim, { opacity: 0.35, duration: 0.08 }, at + 3.95).to(dim, { opacity: 0.9, duration: 0.08 }, at + 4.07).call(() => puff(120, 0, 0.3, 0.6, 0.7), null, at + 4.2)
    .to(rbox, { scale: 1.6, x: () => (tall ? -innerWidth * 0.5 : 0), y: () => -innerHeight * 0.3, duration: 1, ease: 'power2.in' }, at + 4.2).to(dim, { opacity: 0.4, duration: 0.5 }, at + 4.4);
}
function resetRoom() { gsap.killTweensOf([rbox, sleighP]); if (S.tl) { S.tl.kill(); S.tl = null; } sleighP.v = -1; shot = false; gsap.set(rbox, { scale: 1, x: 0, y: 0 }); gsap.set('#room .dim', { opacity: 0 }); fit(); }
function land() { if (S.tl) S.tl.kill(); if (cur !== 'fly') return; bell(1047, 0, 0.1); bell(1568, 0.12, 0.08); go('gift', undefined, true); setTimeout(() => { if (cur !== 'fly') resetRoom(); }, 950); }
const ACT = {
  mute: () => mute(!muted), back: () => history.back(), lang: () => { lang = lang === 'en' ? 'es' : 'en'; store('noel-lang', lang); if (seen === 'demo') noel = DEMO(); draw(true); },
  new: () => { draft = fresh('', draft.fr || (made && made.fr) || (seen === 'live' && noel ? noel.to : '')); go('names'); }, reply: () => { draft = seen === 'demo' ? fresh() : fresh(noel.fr, noel.to); go(seen === 'demo' ? 'names' : 'things'); },
  demo: () => { made = null; noel = DEMO(); seen = 'demo'; usePaper(0).catch(() => {}); go('arrive'); }, look: fly, skip: land, all: () => go('all'), turn: () => go('turn'), share: () => { seen = 'live'; noel = null; go('share'); }, story: () => go('story'),
  friends: () => { $('#to', ui).value = L().friends; $('#to', ui).oninput(); }, names2: () => (draft.to && draft.fr ? go('things') : err(L().needN)), paper: () => (list(draft).length ? go('paper') : err(L().needOne)),
  idea: (b) => { const k = arg === 'letter' ? L().letI : L().proI; $('#f', ui).value = k[+b.dataset.n]; },
  put() {
    const v = (s) => (($(s, ui) || {}).value || '').trim(), k = arg; if (rec) { stopRec(); return; }
    if (k === 'letter' || k === 'promise') { const t = v('#f'); if (!t) return $('#f', ui).focus(); draft.items[k] = { k, t }; }
    if (k === 'photo') { if (!tmp || tmp.k !== 'photo') return $('#f', ui).click(); draft.items.photo = { ...tmp, c: v('#c') }; }
    if (k === 'voice') { if (!tmp || tmp.k !== 'voice') return startRec(); draft.items.voice = { ...tmp, c: v('#c') }; }
    if (k === 'link') { let u = v('#f'); u = /(https?:\/\/\S+)/i.test(u) ? /(https?:\/\/\S+)/i.exec(u)[1] : 'https://' + u; try { const q = new URL(u.replace(/^http:/i, 'https:')); if (!/\.[a-z]{2,}$/i.test(q.hostname) || q.username) throw new Error(); u = q.href; } catch (e) { return err(L().linE); } draft.items.link = { k, u, t: v('#c'), n: v('#n') }; }
    tmp = null; paper(); history.back();
  },
  out() { delete draft.items[arg]; tmp = null; history.back(); }, rec: () => (rec ? stopRec() : startRec()), tie,
  wa: () => window.open(`https://wa.me/?text=${encodeURIComponent(L().msg(made.to) + '\n' + made.url)}`, '_blank', 'noopener'),
  copy: async (b) => { await copy(made.url); b.innerHTML = I.link + L().copied; setTimeout(() => { b.innerHTML = I.link + L().copy; }, 2200); }, native: () => navigator.share({ text: L().msg(made.to), url: made.url }).catch(() => {}),
  preview: () => { noel = { ...made }; seen = 'preview'; go('arrive'); }, film: shoot, savefilm: () => film && save(film, `noel.${film.type.includes('mp4') ? 'mp4' : 'webm'}`),
  still: async () => { await storyPrep(); const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; paintStory(c.getContext('2d'), 1080, 1920, storyOf(), 1.4, 4); save(await jpeg(c, 0.92), 'noel.jpg'); },
  retry: () => location.reload(), pull() {},
  play(b) {
    const i = noel.items[arg], br = $$('.bars i', ui), tm = $('.tm', ui); audio();
    if (!vo) { vo = i.au || new Audio(i.url); vo.currentTime = 0; vo.ontimeupdate = () => { if (!vo) return; const D = i.s, p = clamp(vo.currentTime / D); br.forEach((e, n) => e.classList.toggle('on', n / br.length < p)); tm.textContent = `${mmss(vo.currentTime)} ${L().of} ${mmss(D)}`; }; vo.onended = vo.onpause = () => { b.innerHTML = I.play; b.setAttribute('aria-label', L().play); duck(false); }; }
    if (vo.paused) { duck(true); b.innerHTML = I.pause; b.setAttribute('aria-label', L().pause); vo.play().catch(() => { b.innerHTML = I.play; duck(false); }); } else vo.pause();
  },
};
ui.addEventListener('click', (e) => { const b = e.target.closest('[data-do]'); if (!b || b.disabled) return; const d = b.dataset.do; let m; if ((m = /^item(\d)$/.exec(d))) return go('item', +m[1]); if ((m = /^edit-(\w+)$/.exec(d))) { tmp = null; return go('edit', m[1]); } if ((m = /^col(\d)$/.exec(d))) { draft.w = +m[1]; $$('.sw button', ui).forEach((q, n) => q.setAttribute('aria-pressed', String(n === draft.w))); paper(); return usePaper(draft.w).catch(() => {}); } if (ACT[d]) ACT[d](b); });
ui.addEventListener('input', () => { const e = $('.err', ui); if (e) e.textContent = ''; });
ui.addEventListener('change', (e) => { if (e.target.id === 'lock') draft.lock = e.target.checked; });
let rz; addEventListener('resize', () => { fit(); clearTimeout(rz); rz = setTimeout(() => { if (cur === 'all' || (cur === 'item' && !vo)) draw(true); }, 200); });

/* ---------------- start ---------------- */
(async function start() {
  const P = $('#load .prog i'), id = (/^\/g\/([A-Za-z0-9]{12})\/?$/.exec(location.pathname) || [])[1]; let n = 0, first = 'home'; const step = (p) => p.then((v) => { P.style.width = ++n * 25 + '%'; return v; });
  $('#load span').textContent = L().load; fit();
  const got = id ? fetch(`${API}?id=${id}`).then(async (r) => (r.status === 404 ? 'gone' : r.ok ? r.json() : 'down')).catch(() => 'down') : Promise.resolve(oldLink());
  try { await Promise.all([step(useRoom()), step(fetch('/img/lights.json').then((r) => r.json()).then((j) => { LIGHTS = j; })), step(fonts().catch(() => {})), step(got)]); } catch (e) { console.error(e); }
  const g = await got; if (location.pathname.startsWith('/g/') && !id) first = 'gone';
  if (g === 'gone' || g === 'down') first = g; else if (g) { noel = g; lang = g.g; first = g.open ? 'locked' : 'arrive'; if (g.open) noel.until = Date.now() + (new Date(g.open) - new Date(g.now)); usePaper(g.w).catch(() => {}); (g.items || []).forEach((i) => { if (i.k === 'photo' && i.url) new Image().src = i.url; if (i.k === 'voice' && i.url) { i.au = new Audio(); i.au.preload = 'auto'; i.au.src = i.url; } }); }
  fit(); go(first, undefined, true); requestAnimationFrame(tick); $('#load').classList.add('off');
  setTimeout(() => { ['sleigh', 'floor'].forEach((k) => pic(k).catch(() => {})); if (!noel) usePaper(0).catch(() => {}); }, 1200);
}());
