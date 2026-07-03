/* ═══════════════════════════════════════════════════════════════
   SERPIENTES Y ESCALERAS SONORO — sounds.js
   Efectos de sonido generados con Web Audio API.
   No usa librerías externas ni archivos de audio externos.
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/**
 * Módulo de sonidos de interacción.
 * Todos los sonidos son generados por síntesis; no se necesitan
 * archivos MP3 ni dependencias externas.
 *
 * Para silenciar todos los sonidos desde otro script:
 *   Sounds.muted = true;
 */
const Sounds = (() => {

  /* ── Configuración ────────────────────────────────────────── */
  let muted         = false;   // silenciador global
  let audioCtx      = null;    // AudioContext compartido (se crea en el primer uso)
  let lastSoundTime = 0;       // evita superposición de sonidos idénticos

  /** Obtiene (o crea) el AudioContext. */
  function getCtx() {
    if (!audioCtx) {
      try {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      } catch {
        return null;
      }
    }
    // Reanudar si el navegador lo suspendió por política de autoplay
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  /**
   * Genera y reproduce un tono mediante un oscilador.
   * @param {object} options
   * @param {number}   options.frequency  - Frecuencia inicial en Hz.
   * @param {number}   [options.freqEnd]  - Frecuencia final (sweep). Default = frequency.
   * @param {string}   [options.type]     - Tipo de onda: 'sine'|'square'|'triangle'|'sawtooth'.
   * @param {number}   [options.duration] - Duración en segundos.
   * @param {number}   [options.volume]   - Ganancia 0–1.
   * @param {number}   [options.attack]   - Tiempo de ataque en segundos.
   * @param {number}   [options.decay]    - Tiempo de decay en segundos.
   */
  function playTone({ frequency, freqEnd, type = 'sine', duration = 0.15, volume = 0.18, attack = 0.005, decay = 0.08 }) {
    const ctx = getCtx();
    if (!ctx) return;

    const now  = ctx.currentTime;
    const end  = now + duration;

    // Oscilador
    const osc  = ctx.createOscillator();
    osc.type   = type;
    osc.frequency.setValueAtTime(frequency, now);
    if (freqEnd !== undefined) {
      osc.frequency.linearRampToValueAtTime(freqEnd, end);
    }

    // Ganancia (envelope suave)
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(volume, now + attack);
    gain.gain.setValueAtTime(volume, end - decay);
    gain.gain.linearRampToValueAtTime(0, end);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(end);
  }

  /* ── Definición de sonidos ─────────────────────────────────── */

  /**
   * Sonido de clic — tono corto y neutro.
   * Evita superposición si se llama muy seguido (<80ms).
   */
  function click() {
    if (muted) return;
    const now = performance.now();
    if (now - lastSoundTime < 80) return;
    lastSoundTime = now;

    playTone({ frequency: 600, freqEnd: 500, type: 'sine', duration: 0.10, volume: 0.12 });
  }

  /**
   * Sonido de navegación con TAB — tono suave diferente al clic.
   */
  function tab() {
    if (muted) return;
    const now = performance.now();
    if (now - lastSoundTime < 80) return;
    lastSoundTime = now;

    playTone({ frequency: 800, freqEnd: 900, type: 'triangle', duration: 0.12, volume: 0.10 });
  }

  /**
   * Sonido positivo — acorde ascendente.
   */
  function correct() {
    if (muted) return;
    const ctx = getCtx();
    if (!ctx) return;

    // Dos tonos en secuencia rápida para sensación de "éxito"
    playTone({ frequency: 523, duration: 0.12, volume: 0.15, type: 'sine' });
    setTimeout(() => playTone({ frequency: 784, duration: 0.18, volume: 0.18, type: 'sine' }), 100);
  }

  /**
   * Sonido de error — tono descendente con ligera disonancia.
   */
  function error() {
    if (muted) return;
    playTone({ frequency: 300, freqEnd: 180, type: 'sine', duration: 0.25, volume: 0.15 });
  }

  /* ── Registro de eventos globales ──────────────────────────── */

  /**
   * Vincula los sonidos de clic y TAB a todos los elementos
   * interactivos de la página.
   */
  function init() {
    // Clic en cualquier elemento interactivo
    document.addEventListener('click', (e) => {
      const el = e.target.closest('button, a, [tabindex="0"]');
      if (el) click();
    }, { capture: true });

    // Navegación con TAB (keydown con key === 'Tab')
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') tab();
    });
  }

  /* ── API pública ────────────────────────────────────────────── */
  return {
    init,
    play(name) {
      const map = { click, tab, correct, error };
      if (map[name]) map[name]();
    },
    get muted()      { return muted; },
    set muted(value) { muted = !!value; },
  };

})();

// Inicializar al cargar el DOM
document.addEventListener('DOMContentLoaded', () => Sounds.init());