// Enlace oficial donde vive la Cuenta MAJ Estudios (Bets & Friends).
const MAJ_ACCOUNT_URL = 'https://chill-bets-casino.onrender.com/';

// Contacto público de MAJ Estudios (el mismo de los textos legales del casino) y enlace de donación:
const CORREO_DE_CONTACTO = 'majstudio63@gmail.com';
// Cuando Matteo tenga su enlace (PayPal, Ko-fi, Mercado Pago...), ponlo aquí y el botón Donar aparece solo.
const ENLACE_DE_DONACION = '';

const conceptArtSvg = (title, subtitle, kind) => {
  let shapes = '';
  if (kind === 'horizon') {
    shapes = `
      <circle cx="560" cy="190" r="110" fill="rgba(255,255,255,0.12)" />
      <path d="M0 330 Q 180 245 360 315 T 760 285 L 760 440 L 0 440 Z" fill="rgba(255,255,255,0.12)" />
      <path d="M0 370 Q 220 295 430 355 T 760 340 L 760 440 L 0 440 Z" fill="rgba(255,255,255,0.18)" />
    `;
  } else if (kind === 'bata') {
    shapes = `
      <rect x="275" y="96" width="210" height="220" rx="22" fill="rgba(255,255,255,0.09)" stroke="rgba(255,255,255,0.34)" stroke-width="2" />
      <path d="M342 96 L380 158 L418 96" fill="none" stroke="rgba(255,255,255,0.58)" stroke-width="2.5" />
      <path d="M180 210 L290 210 L315 170 L345 245 L380 145 L412 230 L435 210 L580 210" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    `;
  } else {
    shapes = `
      <rect x="230" y="120" width="130" height="190" rx="18" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.38)" stroke-width="2" transform="rotate(-10 295 215)" />
      <rect x="360" y="110" width="130" height="190" rx="18" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.55)" stroke-width="2" transform="rotate(8 425 205)" />
      <circle cx="305" cy="180" r="14" fill="rgba(255,255,255,0.65)" />
      <circle cx="435" cy="235" r="14" fill="rgba(255,255,255,0.8)" />
    `;
  }

  return `
    <svg viewBox="0 0 760 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}">
      <defs>
        <linearGradient id="bg-${kind}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#111318" />
          <stop offset="55%" stop-color="#252a34" />
          <stop offset="100%" stop-color="#3c424f" />
        </linearGradient>
      </defs>
      <rect width="760" height="440" fill="url(#bg-${kind})" />
      ${shapes}
      <text x="44" y="72" fill="rgba(255,255,255,0.58)" font-family="Inter, sans-serif" font-size="14" font-weight="700" letter-spacing="3">MAJ ESTUDIOS · ARTE CONCEPTUAL</text>
      <text x="44" y="370" fill="#ffffff" font-family="Plus Jakarta Sans, Inter, sans-serif" font-size="34" font-weight="800">${title}</text>
      <text x="44" y="400" fill="rgba(255,255,255,0.74)" font-family="Inter, sans-serif" font-size="16" font-weight="500">${subtitle}</text>
    </svg>
  `;
};

const GAMES = [
  {
    id: 'bets-and-friends',
    title: 'Bets & Friends',
    category: 'disponible',
    statusLabel: 'Disponible',
    platforms: 'Web · computadora y celular',
    subtitle: 'Casino entre amigos con fichas virtuales · Web · computadora y celular',
    shortDesc: 'Casino entre amigos con fichas virtuales',
    audienceNote: 'Solo mayores de 18',
    canPlay: true,
    playUrl: MAJ_ACCOUNT_URL,
    description:
      'Bets & Friends es la experiencia principal de MAJ Estudios: un casino social 3D para jugar entre amigos usando únicamente fichas virtuales sin valor real. Personaliza entre 21 personajes, adopta una de las 29 mascotas 3D, visita el bar Shamma y juega Blackjack, Ruleta, Póker o Slots desde el navegador de tu computadora o tu celular.',
    highlights: ['Solo mayores de 18', 'Fichas virtuales sin valor real', '21 personajes y 29 mascotas 3D', 'Web · computadora y celular'],
    photos: [
      { kind: 'img', src: 'assets/bets-lobby.webp', caption: 'Salón 3D principal y mesas iluminadas' },
      { kind: 'img', src: 'assets/bets-mobile.webp', caption: 'Vista vertical adaptada para celular' },
      { kind: 'img', src: 'assets/bets-icon.png', caption: 'Emblema oficial de Bets & Friends' },
    ],
    actions: [
      { label: 'Jugar', href: MAJ_ACCOUNT_URL, primary: true, external: true },
    ],
    // Videos promocionales (grabados del juego real, música original de MAJ Estudios).
    videos: [
      { file: '01-bets-and-friends-salon', title: 'El salón Chill Palace' },
      { file: '02-bets-and-friends-blackjack', title: 'Blackjack' },
      { file: '03-bets-and-friends-ruleta', title: 'Ruleta 0 y 00' },
      { file: '04-bets-and-friends-poker', title: "Póker Texas Hold'em" },
      { file: '05-bets-and-friends-maquinitas', title: 'Maquinitas' },
      { file: '06-bets-and-friends-bar-shamma', title: 'Bar Shamma' },
      { file: '07-bets-and-friends-personajes', title: 'Personajes y mascotas' },
    ],
  },
  {
    id: 'bata-blanca',
    title: 'Bata Blanca',
    category: 'desarrollo',
    statusLabel: 'En desarrollo',
    platforms: 'Simulador · Muy pronto con tu Cuenta MAJ',
    subtitle: 'Simulador · Muy pronto con tu misma Cuenta MAJ',
    // PARA CAMBIAR LA DESCRIPCIÓN DESPUÉS: edita `shortDesc` y `description` justo aquí abajo.
    shortDesc: 'Simulador',
    audienceNote: 'Muy pronto con tu misma Cuenta MAJ',
    canPlay: false,
    description: 'Simulador en desarrollo de MAJ Estudios. Pronto más detalles y conexión con tu misma Cuenta MAJ.',
    highlights: ['Simulador', 'Muy pronto con tu misma Cuenta MAJ', 'MAJ Estudios'],
    // PARA CAMBIAR LA IMAGEN DESPUÉS: reemplaza `{ kind: 'svg', ... }` por `{ kind: 'img', src: 'assets/tu-imagen.webp', caption: '...' }`.
    photos: [
      {
        kind: 'svg',
        svg: conceptArtSvg('Bata Blanca', 'Simulador · Muy pronto con tu Cuenta MAJ', 'bata'),
        caption: 'Imagen temporal de Bata Blanca (próximamente capturas del juego)',
      },
    ],
    actions: [
      { label: 'Enviar una idea para Bata Blanca', href: 'peticiones.html?game=Bata%20Blanca', primary: false, external: false },
    ],
  },
];

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildGameCardHtml(g) {
  const cover = g.photos[0];
  const mediaHtml =
    cover.kind === 'img'
      ? `<img src="${cover.src}" alt="${escapeHtml(g.title)}" loading="lazy" />`
      : cover.svg;

  const playAction = g.canPlay
    ? `<a href="${g.playUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-dark btn-card">Jugar</a>`
    : '';

  return `
    <article class="game-card">
      <a href="juego.html?id=${encodeURIComponent(g.id)}" class="game-card-media" aria-label="Ver fotos y ficha de ${escapeHtml(g.title)}">
        ${mediaHtml}
        <span class="game-status-pill ${g.category === 'desarrollo' ? 'dev' : ''}">${escapeHtml(g.statusLabel)}</span>
      </a>
      <div class="game-card-body">
        <div class="game-card-top">
          <h3><a href="juego.html?id=${encodeURIComponent(g.id)}">${escapeHtml(g.title)}</a></h3>
          <span class="rating-tag">${escapeHtml(g.audienceNote)}</span>
        </div>
        <p class="game-card-platforms">${escapeHtml(g.platforms)}</p>
        <p class="game-card-desc">${escapeHtml(g.shortDesc)}</p>

        <div class="game-card-actions">
          ${playAction}
          <a href="juego.html?id=${encodeURIComponent(g.id)}" class="btn btn-outline btn-card">Ver fotos y detalle</a>
        </div>

        <div class="card-reviews-block">
          <div class="card-reviews-top">
            <p class="card-reviews-label">Califica y deja tu reseña con tu Cuenta MAJ</p>
            <a href="${MAJ_ACCOUNT_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm-review">Ver reseñas</a>
          </div>
          <div class="reviews-placeholder-box">Pronto verás aquí las reseñas</div>
        </div>
      </div>
    </article>
  `;
}

/* ---------------- Comportamiento global (transiciones entre páginas y scroll) ---------------- */
function initSharedChrome() {
  const siteHeader = document.getElementById('siteHeader');
  if (siteHeader) {
    window.addEventListener(
      'scroll',
      () => siteHeader.classList.toggle('scrolled', window.scrollY > 18),
      { passive: true },
    );
  }

  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    },
    { threshold: 0.1 },
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  // Transición suave al navegar entre páginas internas (.html)
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    if (link.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const href = link.getAttribute('href');
    if (
      !href ||
      href.startsWith('http') ||
      href.startsWith('mailto:') ||
      href.startsWith('#') ||
      (ENLACE_DE_DONACION && href === ENLACE_DE_DONACION)
    ) {
      return;
    }
    e.preventDefault();
    document.body.classList.add('page-leaving');
    setTimeout(() => {
      window.location.href = href;
    }, 210);
  });

  window.addEventListener('pageshow', () => {
    document.body.classList.remove('page-leaving');
  });
}

/* ---------------- Página: Inicio (index.html) ---------------- */
function initHomePage() {
  const homeGrid = document.getElementById('homeGamesGrid');
  if (!homeGrid) return;
  const mainGames = GAMES.filter((g) => g.id === 'bets-and-friends' || g.id === 'bata-blanca');
  homeGrid.innerHTML = mainGames.map(buildGameCardHtml).join('');
}

/* ---------------- Página: Catálogo de Juegos (juegos.html) ---------------- */
function initGamesPage() {
  const gamesGrid = document.getElementById('gamesGrid');
  if (!gamesGrid) return;
  let currentFilter = 'all';

  const render = () => {
    const items = GAMES.filter((g) => currentFilter === 'all' || g.category === currentFilter);
    gamesGrid.innerHTML = items.map(buildGameCardHtml).join('');
  };

  document.querySelectorAll('.filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      render();
    });
  });

  render();
}

/* ---------------- Página: Detalle de Juego (juego.html?id=...) ---------------- */
function initGameDetailPage() {
  const params = new URLSearchParams(window.location.search);
  const gameId = params.get('id') || GAMES[0].id;
  const game = GAMES.find((g) => g.id === gameId) || GAMES[0];

  document.title = `${game.title} — MAJ Estudios`;
  document.getElementById('gameBreadcrumbName').textContent = game.title;
  document.getElementById('gameStatus').textContent = game.statusLabel;
  document.getElementById('gameTitle').textContent = game.title;
  document.getElementById('gameSubtitle').textContent = game.subtitle;
  document.getElementById('gameAudienceNote').textContent = game.audienceNote;
  document.getElementById('gameDescription').textContent = game.description;

  document.getElementById('gameHighlights').innerHTML = game.highlights
    .map((h) => `<span class="highlight-chip">${escapeHtml(h)}</span>`)
    .join('');

  const stage = document.getElementById('gameStage');
  const thumbs = document.getElementById('gameThumbs');

  const setPhoto = (idx) => {
    const photo = game.photos[idx] || game.photos[0];
    const inner = photo.kind === 'img' ? `<img src="${photo.src}" alt="${escapeHtml(photo.caption)}" />` : photo.svg;
    stage.innerHTML = `${inner}<div class="stage-caption">${escapeHtml(photo.caption)}</div>`;
    thumbs.querySelectorAll('.thumb-btn').forEach((btn, i) => btn.classList.toggle('active', i === idx));
  };

  thumbs.innerHTML = game.photos
    .map((p, idx) => {
      const thumbInner = p.kind === 'img' ? `<img src="${p.src}" alt="${escapeHtml(p.caption)}" />` : p.svg;
      return `<button type="button" class="thumb-btn ${idx === 0 ? 'active' : ''}" data-photo-idx="${idx}" aria-label="${escapeHtml(p.caption)}">${thumbInner}</button>`;
    })
    .join('');

  setPhoto(0);
  thumbs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-photo-idx]');
    if (btn) setPhoto(Number(btn.dataset.photoIdx));
  });

  const videosWrap = document.getElementById('gameVideos');
  if (videosWrap && game.videos && game.videos.length) {
    videosWrap.hidden = false;
    document.getElementById('gameVideosGrid').innerHTML = game.videos
      .map(
        (v) => `
        <figure class="video-card">
          <video controls playsinline preload="none" poster="assets/videos/${v.file}.jpg">
            <source src="assets/videos/${v.file}.mp4" type="video/mp4" />
          </video>
          <figcaption>${escapeHtml(v.title)}</figcaption>
        </figure>`
      )
      .join('');
    // Solo un video suena a la vez.
    videosWrap.addEventListener('play', (e) => {
      videosWrap.querySelectorAll('video').forEach((v) => { if (v !== e.target) v.pause(); });
    }, true);
  }

  const actionsWrap = document.getElementById('gameActions');
  const actionNotice = document.getElementById('gameActionNotice');
  actionsWrap.innerHTML = game.actions
    .map((a) => {
      if (a.href && a.external) {
        return `<a href="${a.href}" target="_blank" rel="noopener noreferrer" class="btn ${a.primary ? 'btn-dark' : 'btn-outline'}">${escapeHtml(a.label)}</a>`;
      }
      if (a.href) {
        return `<a href="${a.href}" class="btn ${a.primary ? 'btn-dark' : 'btn-outline'}">${escapeHtml(a.label)}</a>`;
      }
      return `<button type="button" class="btn ${a.primary ? 'btn-dark' : 'btn-outline'}" data-notice="${escapeHtml(a.notice || '')}">${escapeHtml(a.label)}</button>`;
    })
    .join('');

  actionsWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-notice]');
    if (btn) actionNotice.textContent = btn.dataset.notice;
  });
}

/* ---------------- Página: Peticiones (peticiones.html) ---------------- */
function initRequestsPage() {
  const sendIdeaBtn = document.getElementById('sendIdeaBtn');
  if (!sendIdeaBtn) return;
  const game = new URLSearchParams(window.location.search).get('game');
  const subject = game ? `Idea para ${game} — MAJ Estudios` : 'Idea para MAJ Estudios';
  sendIdeaBtn.setAttribute('href', `mailto:${CORREO_DE_CONTACTO}?subject=${encodeURIComponent(subject)}`);
}

/* ---------------- Página: Donaciones (donaciones.html) ---------------- */
function initDonationsPage() {
  const donateLinkBtn = document.getElementById('donateLinkBtn');
  if (!donateLinkBtn) return;
  if (!ENLACE_DE_DONACION) return; // sin enlace: se queda el aviso "abren muy pronto"
  donateLinkBtn.setAttribute('href', ENLACE_DE_DONACION);
  donateLinkBtn.hidden = false;
  document.getElementById('donateSoon')?.remove();
}

/* ---------------- Arranque según página actual ---------------- */
initSharedChrome();
const currentPage = document.body.dataset.page;
if (currentPage === 'home') initHomePage();
else if (currentPage === 'games') initGamesPage();
else if (currentPage === 'game') initGameDetailPage();
else if (currentPage === 'requests') initRequestsPage();
else if (currentPage === 'donations') initDonationsPage();
