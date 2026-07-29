/* ═══════════════════════════════════════════════════════════════
   SERPIENTES Y ESCALERAS SONORO — accessibility.js
   Accesibilidad completa para personas con discapacidad visual.
   No modifica estilos ni estructura HTML existente.
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── Estado global ─────────────────────────────────────────────── */
const A11Y = {
  muteInteractionSounds : false,
  voiceLang             : 'es',
  lastFocusedElement    : null,
};

/* ══════════════════════════════════════════════════════════════════
   SÍNTESIS DE VOZ — utilidades base
   ══════════════════════════════════════════════════════════════════ */

/** Devuelve la mejor voz en español disponible. */
function getSpanishVoice() {
  const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
  return (
    voices.find(v => v.lang === 'es-419') ||
    voices.find(v => v.lang === 'es-EC')  ||
    voices.find(v => v.lang.startsWith('es')) ||
    null
  );
}

/**
 * Cancela la voz en curso y pronuncia el texto dado.
 * @param {string}  text      - Texto a leer.
 * @param {boolean} interrupt - Cancelar lectura actual (default true).
 * @returns {SpeechSynthesisUtterance|null}
 */
function speak(text, interrupt = true) {
  if (!window.speechSynthesis) return null;
  if (interrupt) window.speechSynthesis.cancel();

  const u   = new SpeechSynthesisUtterance(text);
  u.lang    = 'es-ES';
  u.rate    = 0.95;
  u.pitch   = 1;
  const v   = getSpanishVoice();
  if (v) u.voice = v;

  window.speechSynthesis.speak(u);
  return u;
}

/**
 * Voz corta que no interrumpe la lectura de página activa.
 * Para anuncios de foco y menú.
 */
function speakQuick(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  speak(text);
}

/* ══════════════════════════════════════════════════════════════════
   1. MENSAJE DE BIENVENIDA
   ══════════════════════════════════════════════════════════════════ */

function initWelcomeMessage() {
  const TEXT =
    'Bienvenido al proyecto Serpiente Sonora. ' +
    'Esta página presenta un juego educativo diseñado para personas con discapacidad visual. ' +
    'Puedes navegar utilizando el teclado o el mouse.';

  if (sessionStorage.getItem('ses_welcomed')) return;

  function tryPlay() {
    sessionStorage.setItem('ses_welcomed', '1');
    setTimeout(() => speak(TEXT), 700);
  }

  if (speechSynthesis.getVoices().length) {
    tryPlay();
  } else {
    speechSynthesis.addEventListener('voiceschanged', tryPlay, { once: true });
  }

  // Fallback: primera interacción del usuario si autoplay fue bloqueado
  const events = ['click', 'keydown', 'touchstart'];
  function onFirst() {
    if (!sessionStorage.getItem('ses_welcomed')) tryPlay();
    events.forEach(ev => document.removeEventListener(ev, onFirst));
  }
  events.forEach(ev => document.addEventListener(ev, onFirst, { once: true }));
}

/* ══════════════════════════════════════════════════════════════════
   2. CADA ELEMENTO INTERACTIVO HABLA — con contenido completo
   ══════════════════════════════════════════════════════════════════ */

/**
 * Construye el texto completo que debe leer la voz al enfocar
 * un elemento. Para secciones ricas (ODS, Proyecto, etc.) lee
 * el contenido relevante de la sección destino.
 */
function buildAnnouncement(el) {
  const tag  = el.tagName.toLowerCase();
  const role = el.getAttribute('role') || '';

  /* ── Enlace de nav que apunta a una sección ── */
  if (tag === 'a' && el.getAttribute('href') && el.getAttribute('href').startsWith('#')) {
    const targetId = el.getAttribute('href').slice(1);
    const section  = document.getElementById(targetId);

    if (section) {
      const title = section.querySelector('.section-title, h2');
      const sub   = section.querySelector('.section-sub, p');

      /* Sección #about: leer título + descripción + feature rows */
      if (targetId === 'about' && title) {
        const features = [];
        section.querySelectorAll('.feature-body').forEach(fb => {
          const h3 = fb.querySelector('h3');
          const p  = fb.querySelector('p');
          if (h3) features.push(h3.innerText.trim() + ': ' + (p ? p.innerText.trim() : ''));
        });
        return [
          'Enlace ' + (el.innerText.trim() || 'Proyecto') + '.',
          title ? title.innerText.trim().replace(/\n/g, ' ') : '',
          sub   ? sub.innerText.trim() : '',
          ...features,
        ].filter(Boolean).join('. ');
      }

      /* Cualquier otra sección: título + subtítulo */
      const parts = ['Enlace ' + (el.innerText.trim() || targetId) + '.'];
      if (title) parts.push(title.innerText.trim().replace(/\n/g, ' '));
      if (sub)   parts.push(sub.innerText.trim());
      return parts.join('. ');
    }

    return 'Enlace ' + (el.innerText.trim() || el.getAttribute('aria-label') || targetId);
  }

  /* ── ODS card ── */
  if (el.classList.contains('ods-card')) {
    const num  = el.querySelector('.ods-num');
    const h3   = el.querySelector('h3');
    const p    = el.querySelector('p');
    return [
      'ODS ' + (num ? num.innerText.trim() : ''),
      h3 ? h3.innerText.trim() : '',
      p  ? p.innerText.trim()  : '',
    ].filter(Boolean).join('. ');
  }

  /* ── Tech card ── */
  if (el.classList.contains('tech-card')) {
    const h3 = el.querySelector('h3');
    const p  = el.querySelector('p');
    const tg = el.querySelector('.tech-tag');
    return [
      'Tarjeta ' + (h3 ? h3.innerText.trim() : ''),
      p  ? p.innerText.trim()  : '',
      tg ? 'Categoría: ' + tg.innerText.trim() : '',
    ].filter(Boolean).join('. ');
  }

  /* ── Mode card ── */
  if (el.classList.contains('mode-card')) {
    const h3    = el.querySelector('h3');
    const p     = el.querySelector('p');
    const items = [];
    el.querySelectorAll('.mode-list li').forEach(li => items.push(li.innerText.trim()));
    return [
      'Modo de juego ' + (h3 ? h3.innerText.trim() : ''),
      p ? p.innerText.trim() : '',
      items.length ? 'Características: ' + items.join(', ') : '',
    ].filter(Boolean).join('. ');
  }

  /* ── Impact card ── */
  if (el.classList.contains('impact-card')) {
    const h3 = el.querySelector('h3');
    const p  = el.querySelector('p');
    return [(h3 ? h3.innerText.trim() : ''), (p ? p.innerText.trim() : '')]
      .filter(Boolean).join('. ');
  }

  /* ── Gallery item ── */
  if (el.classList.contains('gallery-item')) {
    const cap = el.querySelector('.gallery-cap');
    const ph  = el.querySelector('.gallery-ph span');
    return (cap ? cap.innerText.trim() : '') || (ph ? ph.innerText.trim() : '') || 'Imagen del proyecto';
  }

  /* ── Team card ── */
  if (el.classList.contains('team-card')) {
    const h3   = el.querySelector('h3');
    const role2 = el.querySelector('.team-role');
    return [
      h3    ? h3.innerText.trim().replace(/\s+/g, ' ')  : '',
      role2 ? role2.innerText.trim() : '',
    ].filter(Boolean).join(', ');
  }

  /* ── Botón genérico ── */
  if (tag === 'button' || role === 'button') {
    const label = el.getAttribute('aria-label') || getCleanText(el);
    return 'Botón ' + label + '.';
  }

  /* ── Enlace genérico ── */
  if (tag === 'a') {
    const label = el.getAttribute('aria-label') || getCleanText(el);
    return 'Enlace ' + label + '.';
  }

  /* ── Fallback ── */
  const label = el.getAttribute('aria-label') || getCleanText(el);
  return label ? 'Elemento ' + label + '.' : null;
}

/** Devuelve el texto visible de un elemento sin íconos. */
function getCleanText(el) {
  const clone = el.cloneNode(true);
  clone.querySelectorAll('[aria-hidden="true"], i, svg').forEach(n => n.remove());
  return clone.innerText.trim().replace(/\s+/g, ' ');
}

function initElementAnnouncements() {
  const selector = 'button, a[href], [tabindex="0"], [role="button"]';

  document.querySelectorAll(selector).forEach(el => {
    /* Foco con TAB */
    el.addEventListener('focus', () => {
      if (A11Y.lastFocusedElement === el) return;
      A11Y.lastFocusedElement = el;
      const text = buildAnnouncement(el);
      if (text) speakQuick(text);
    });

    /* Clic */
    el.addEventListener('click', () => {
      const text = buildAnnouncement(el);
      if (text) speakQuick(text);
    });

    /* Enter en no-botones */
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const text = buildAnnouncement(el);
        if (text) speakQuick(text);
      }
    });
  });
}

/* ══════════════════════════════════════════════════════════════════
   4. GUÍA DE TECLADO
   Panel flotante que explica los atajos disponibles.
   ══════════════════════════════════════════════════════════════════ */

function buildKeyboardGuide() {
  /* Botón de ayuda: reutiliza el botón ♿ que ya existe en el HTML,
     en vez de crear uno nuevo (evita un botón duplicado/muerto). */
  const helpBtn = document.getElementById('accessibilityBtn');
  if (!helpBtn) return;
  helpBtn.setAttribute('aria-expanded', 'false');
  helpBtn.setAttribute('aria-controls', 'kbGuidePanel');

  /* Panel */
  const panel = document.createElement('div');
  panel.id        = 'kbGuidePanel';
  panel.className = 'kb-guide-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'false');
  panel.setAttribute('aria-label', 'Guía de atajos de teclado');
  panel.setAttribute('hidden', '');

  panel.innerHTML = `
    <div class="kb-guide-inner">
      <div class="kb-guide-header">
        <h3><span aria-hidden="true"></span> Guía de teclado</h3>
        <button class="kb-guide-close" aria-label="Cerrar guía" id="kbGuideClose">✕</button>
      </div>
      <div class="kb-guide-body">
        <div class="kb-section">
          <h4>Navegación general</h4>
          <ul>
            <li><kbd>Tab</kbd> Ir al siguiente elemento</li>
            <li><kbd>Shift</kbd> + <kbd>Tab</kbd> Ir al elemento anterior</li>
            <li><kbd>Enter</kbd> Activar botón o enlace</li>
            <li><kbd>Espacio</kbd> Activar botón seleccionado</li>
            <li><kbd>Esc</kbd> Cerrar menú móvil o este panel</li>
          </ul>
        </div>
        <div class="kb-section">
          <h4>Funciones de voz</h4>
          <ul>
            <li><kbd>Alt</kbd> + <kbd>K</kbd> Abrir / cerrar esta guía</li>
            <li><kbd>Alt</kbd> + <kbd>S</kbd> Detener la voz</li>
          </ul>
        </div>
        <div class="kb-section">
          <h4>Juego Sonoro</h4>
          <ul>
            <li><kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd> Elegir dirección</li>
            <li>Las flechas solo funcionan cuando el juego está activo</li>
          </ul>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(panel);

  /* Toggle */
  function openGuide() {
    panel.removeAttribute('hidden');
    helpBtn.setAttribute('aria-expanded', 'true');
    panel.querySelector('#kbGuideClose').focus();
    speakQuick('Guía de teclado abierta. Presiona Escape para cerrar.');
  }
  function closeGuide() {
    panel.setAttribute('hidden', '');
    helpBtn.setAttribute('aria-expanded', 'false');
    helpBtn.focus();
  }

  helpBtn.addEventListener('click', () => {
    panel.hasAttribute('hidden') ? openGuide() : closeGuide();
  });

  document.getElementById('kbGuideClose').addEventListener('click', closeGuide);

  /* Atajos globales */
  document.addEventListener('keydown', e => {
    if (e.altKey && e.key.toLowerCase() === 'k') { e.preventDefault(); panel.hasAttribute('hidden') ? openGuide() : closeGuide(); }
    if (e.altKey && e.key.toLowerCase() === 's') { e.preventDefault(); if (window.speechSynthesis) window.speechSynthesis.cancel(); }
    if (e.key === 'Escape' && !panel.hasAttribute('hidden')) closeGuide();
  });
}

/* ══════════════════════════════════════════════════════════════════
   5. NAVEGACIÓN POR TECLADO — mejoras ARIA
   ══════════════════════════════════════════════════════════════════ */

function initKeyboardNavigation() {
  // tabindex en logo
  const logo = document.querySelector('.nav-logo');
  if (logo) logo.setAttribute('tabindex', '0');

  // Botón accesibilidad existente
  const a11yBtn = document.getElementById('accessibilityBtn');
  if (a11yBtn) {
    a11yBtn.setAttribute('aria-label', 'Ver atajos de teclado y accesibilidad');
    a11yBtn.setAttribute('tabindex', '0');
  }

  // Enter/Espacio en todos los [tabindex="0"] no-nativos
  document.querySelectorAll('[tabindex="0"]:not(button):not(a)').forEach(el => {
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
    });
  });
}

/* ══════════════════════════════════════════════════════════════════
   6. MINI JUEGO SONORO
   ══════════════════════════════════════════════════════════════════ */

const DIRECTIONS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
const DIR_NAMES  = { ArrowUp: 'arriba', ArrowDown: 'abajo', ArrowLeft: 'izquierda', ArrowRight: 'derecha' };
const DIR_EMOJI  = { ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→' };

const gameState = { active: false, target: null, score: { hits: 0, misses: 0, total: 0 } };

function initSoundGame() {
  // La sección #juego-sonoro ya existe en el HTML (entre Galería y Equipo),
  // aquí solo conectamos los botones y el teclado.
  const startBtn = document.getElementById('sgameStart');
  const resetBtn = document.getElementById('sgameReset');
  if (!startBtn || !resetBtn) return;

  startBtn.addEventListener('click', startSoundGame);
  resetBtn.addEventListener('click', resetSoundGame);
  document.addEventListener('keydown', handleGameKey);
}

function startSoundGame() {
  gameState.active = true;

  const randomKey  = DIRECTIONS[Math.floor(Math.random() * DIRECTIONS.length)];
  gameState.target = randomKey;
  const dirName    = DIR_NAMES[randomKey];

  document.getElementById('sgameStatus').textContent = 'Dirección: ' + dirName;
  highlightArrow(randomKey);

  const isFirst = gameState.score.total === 0;
  const intro   = isFirst ? 'Encuentra la dirección correcta utilizando las flechas del teclado. ' : '';
  speak(intro + 'La dirección correcta es ' + dirName + '.');

  const startBtn = document.getElementById('sgameStart');
  if (startBtn) startBtn.disabled = true;
}

function handleGameKey(e) {
  if (!gameState.active) return;
  if (!DIRECTIONS.includes(e.key)) return;
  e.preventDefault();

  gameState.score.total++;

  if (e.key === gameState.target) {
    gameState.score.hits++;
    Sounds.play('correct');
    updateCounters();
    highlightArrow(e.key, 'correct');
    setTimeout(() => { speak('Correcto.'); setTimeout(startSoundGame, 1400); }, 200);
  } else {
    gameState.score.misses++;
    Sounds.play('error');
    updateCounters();
    highlightArrow(e.key, 'wrong');
    setTimeout(() => {
      speak('Incorrecto. Inténtalo nuevamente.');
      setTimeout(() => speak('La dirección correcta es ' + DIR_NAMES[gameState.target] + '.'), 1900);
    }, 200);
  }
}

function updateCounters() {
  document.getElementById('sgameHits').textContent   = gameState.score.hits;
  document.getElementById('sgameMisses').textContent = gameState.score.misses;
  document.getElementById('sgameTotal').textContent  = gameState.score.total;
}

function highlightArrow(key, state = null) {
  document.querySelectorAll('.sarrow').forEach(el => {
    el.classList.remove('sarrow--active', 'sarrow--correct', 'sarrow--wrong');
  });
  const arrow = document.querySelector(`.sarrow[data-dir="${key}"]`);
  if (!arrow) return;
  arrow.classList.add('sarrow--active');
  if (state) arrow.classList.add('sarrow--' + state);
}

function resetSoundGame() {
  gameState.active = false;
  gameState.target = null;
  gameState.score  = { hits: 0, misses: 0, total: 0 };
  updateCounters();
  document.querySelectorAll('.sarrow').forEach(el =>
    el.classList.remove('sarrow--active', 'sarrow--correct', 'sarrow--wrong')
  );
  document.getElementById('sgameStatus').textContent = 'Presiona "Iniciar juego" para comenzar';
  const startBtn = document.getElementById('sgameStart');
  if (startBtn) startBtn.disabled = false;
  speak('Juego reiniciado.');
}

/* ══════════════════════════════════════════════════════════════════
   INIT
   ══════════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  if (window.speechSynthesis) {
    if (speechSynthesis.getVoices().length) {
      initWelcomeMessage();
    } else {
      speechSynthesis.addEventListener('voiceschanged', initWelcomeMessage, { once: true });
    }
  }

  initKeyboardNavigation();
  initElementAnnouncements();
  buildKeyboardGuide();
  initSoundGame();
});