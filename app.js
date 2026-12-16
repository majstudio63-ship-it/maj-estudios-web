// Cuando Matteo tenga su enlace de donación (PayPal, Ko-fi, Mercado Pago...), ponlo aquí y el botón Donar aparece solo.
const ENLACE_DE_DONACION = '';
// Contacto público de MAJ Estudios (el mismo de los textos legales del casino).
const CORREO_DE_CONTACTO = 'majstudio63@gmail.com';

const quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- Avance de cada sala (0 a 1) en la variable --p ---------- */
function initRecorrido() {
  const salas = $$('.recorrido');
  if (!salas.length) return;
  let pendiente = false;
  const medir = () => {
    pendiente = false;
    salas.forEach((el) => {
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? -r.top / total : 1;
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
    });
  };
  const pedir = () => {
    if (!pendiente) {
      pendiente = true;
      requestAnimationFrame(medir);
    }
  };
  window.addEventListener('scroll', pedir, { passive: true });
  window.addEventListener('resize', pedir);
  medir();
}

/* ---------- Luz que sigue al cursor o al dedo ---------- */
function initLuz() {
  $$('.luz-cursor').forEach((el) => {
    const mover = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    el.addEventListener('pointermove', mover);
    el.addEventListener('pointerdown', mover);
  });
}

/* ---------- Música: apagada hasta que la pidan; sigue al cambiar de página ---------- */
function initSonido() {
  const boton = $('.sonido');
  const audio = $('#ambiente');
  if (!boton || !audio) return;
  audio.volume = 0.35;
  const guardar = (clave, valor) => { try { sessionStorage.setItem(clave, valor); } catch {} };
  const leer = (clave) => { try { return sessionStorage.getItem(clave); } catch { return null; } };
  const seguir = () => {
    if (leer('musica') !== '1') return;
    audio.addEventListener('loadedmetadata', () => { audio.currentTime = Number(leer('segundo')) || 0; }, { once: true });
    audio.play().catch(() => {}); // si el navegador no deja, el botón queda apagado
  };
  boton.addEventListener('click', () => {
    if (audio.paused) {
      guardar('musica', '1');
      audio.play().catch(() => {});
    } else {
      guardar('musica', '0');
      audio.pause();
    }
  });
  audio.addEventListener('play', () => boton.setAttribute('aria-pressed', 'true'));
  audio.addEventListener('pause', () => boton.setAttribute('aria-pressed', 'false'));
  window.addEventListener('pagehide', () => {
    if (audio.currentTime) guardar('segundo', String(audio.currentTime));
  });
  window.addEventListener('pageshow', (e) => { if (e.persisted) seguir(); });
  // El navegador puede preparar la página antes de entrar: la música espera a que se vea.
  if (document.prerendering) document.addEventListener('prerenderingchange', seguir, { once: true });
  else seguir();
}

/* ---------- Visor de videos ---------- */
function initCartas() {
  const cartas = $$('.carta[data-video]');
  if (!cartas.length) return;
  const visor = document.createElement('dialog');
  visor.className = 'visor';
  visor.innerHTML = '<p></p><video controls playsinline></video><button type="button" class="boton boton-claro">Cerrar</button>';
  document.body.append(visor);
  const video = $('video', visor);
  cartas.forEach((c) =>
    c.addEventListener('click', () => {
      $('#ambiente')?.pause();
      $('p', visor).textContent = c.dataset.titulo;
      video.src = c.dataset.video;
      visor.showModal();
      video.play().catch(() => {});
    }),
  );
  $('button', visor).addEventListener('click', () => visor.close());
  visor.addEventListener('click', (e) => {
    if (e.target === visor) visor.close();
  });
  visor.addEventListener('close', () => video.pause());
}

/* ---------- Fotos del juego ---------- */
function initFotos() {
  const grande = $('#fotoGrande');
  if (!grande) return;
  const botones = $$('.miniaturas button');
  botones.forEach((b) =>
    b.addEventListener('click', () => {
      grande.src = b.dataset.src;
      grande.alt = b.dataset.texto;
      $('#fotoTexto').textContent = b.dataset.texto;
      botones.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    }),
  );
}

/* ---------- Camerino: el personaje bajo el reflector ---------- */
function initCamerino() {
  const grande = $('#caraGrande');
  if (!grande) return;
  const caras = $$('.ficha-cara');
  caras.forEach((b) =>
    b.addEventListener('click', () => {
      const n = Number(b.dataset.n);
      grande.src = `assets/personajes/a${n}.webp`;
      grande.alt = `Personaje ${n + 1}`;
      $('#caraNumero').textContent = `Personaje ${n + 1} de ${caras.length}`;
      caras.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
      if (!quieto.matches) {
        grande.animate([{ scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 350, easing: 'cubic-bezier(.2,.9,.3,1.3)' });
      }
      if (window.matchMedia('(max-width: 860px)').matches) grande.scrollIntoView({ block: 'center' });
    }),
  );
}

/* ---------- Notas: se arrastran, se lanzan y al tocarlas empiezan la idea ---------- */
function initNotas() {
  $$('.nota').forEach((nota) => {
    const s = { x: 0, y: 0, vx: 0, vy: 0, lx: 0, ly: 0, recorrido: 0, raf: 0 };
    const tablero = nota.parentElement;
    const pintar = () => {
      nota.style.transform = `translate(${s.x}px, ${s.y}px) rotate(${s.vx * 0.6}deg)`;
    };
    const limitar = () => {
      const t = tablero.getBoundingClientRect();
      const n = nota.getBoundingClientRect();
      if (n.left < t.left) { s.x += t.left - n.left; s.vx = Math.abs(s.vx) * 0.6; }
      if (n.right > t.right) { s.x -= n.right - t.right; s.vx = -Math.abs(s.vx) * 0.6; }
      if (n.top < t.top) { s.y += t.top - n.top; s.vy = Math.abs(s.vy) * 0.6; }
      if (n.bottom > t.bottom) { s.y -= n.bottom - t.bottom; s.vy = -Math.abs(s.vy) * 0.6; }
    };
    nota.addEventListener('pointerdown', (e) => {
      cancelAnimationFrame(s.raf);
      nota.setPointerCapture(e.pointerId);
      Object.assign(s, { lx: e.clientX, ly: e.clientY, vx: 0, vy: 0, recorrido: 0 });
    });
    nota.addEventListener('pointermove', (e) => {
      if (!nota.hasPointerCapture(e.pointerId)) return;
      s.vx = e.clientX - s.lx;
      s.vy = e.clientY - s.ly;
      s.recorrido += Math.abs(s.vx) + Math.abs(s.vy);
      s.x += s.vx;
      s.y += s.vy;
      s.lx = e.clientX;
      s.ly = e.clientY;
      pintar();
      limitar();
      pintar();
    });
    const soltar = () => {
      if (quieto.matches) return;
      const paso = () => {
        s.vx *= 0.94;
        s.vy *= 0.94;
        s.x += s.vx;
        s.y += s.vy;
        pintar();
        limitar();
        pintar();
        if (Math.abs(s.vx) + Math.abs(s.vy) > 0.3) s.raf = requestAnimationFrame(paso);
      };
      s.raf = requestAnimationFrame(paso);
    };
    nota.addEventListener('pointerup', soltar);
    nota.addEventListener('pointercancel', soltar);
    nota.addEventListener('click', () => {
      const texto = $('#textoIdea');
      if (!texto || s.recorrido > 8) return; // si la arrastraron, no escribe
      if (!texto.value.includes(nota.dataset.inicio)) texto.value = `${texto.value ? `${texto.value.trimEnd()}\n` : ''}${nota.dataset.inicio}`;
      texto.focus();
    });
  });
}

/* ---------- La luz del estudio ---------- */
function initLampara() {
  $$('.lampara').forEach((boton) => {
    boton.addEventListener('click', () => {
      const prendida = boton.closest('.apoyo').classList.toggle('prendida');
      boton.setAttribute('aria-pressed', String(prendida));
      boton.setAttribute('aria-label', prendida ? 'Apagar la luz' : 'Encender la luz');
    });
  });
}

/* ---------- Ideas: la nota se vuelve correo ---------- */
function initIdeas() {
  const form = $('#formIdea');
  if (!form) return;
  const juego = new URLSearchParams(window.location.search).get('game');
  const asunto = juego ? `Idea para ${juego} — MAJ Estudios` : 'Idea para MAJ Estudios';
  const texto = $('#textoIdea');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!texto.value.trim()) {
      $('#avisoIdea').textContent = 'Escribe tu idea en la nota antes de lanzarla.';
      texto.focus();
      return;
    }
    window.location.href = `mailto:${CORREO_DE_CONTACTO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(texto.value.trim())}`;
    form.classList.remove('lanzada');
    void form.offsetWidth;
    form.classList.add('lanzada');
    $('#avisoIdea').textContent = 'Se abrió tu correo con la idea. Envíalo desde ahí para que nos llegue.';
  });
}

/* ---------- Donaciones ---------- */
function initDonaciones() {
  const boton = $('#donateLinkBtn');
  if (!boton || !ENLACE_DE_DONACION) return; // sin enlace se queda el aviso "abren muy pronto"
  boton.href = ENLACE_DE_DONACION;
  boton.hidden = false;
  $('#donateSoon')?.remove();
}

/* En pantallas angostas el menú se desliza: que se vea en qué página estás. */
const actual = $('.cabeza nav a[aria-current]');
if (actual) actual.parentElement.scrollLeft = actual.offsetLeft - actual.parentElement.offsetWidth / 2 + actual.offsetWidth / 2;

[initRecorrido, initLuz, initSonido, initCartas, initFotos, initCamerino, initNotas, initLampara, initIdeas, initDonaciones].forEach((f) => f());
