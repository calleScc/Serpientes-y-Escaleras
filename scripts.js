/* ═══════════════════════════════════════════════════════════════
   SERPIENTES Y ESCALERAS SONORO — scripts.js
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ── Board data: 50-cell board (5 rows × 10 cols)
   Adapted serpents & ladders scaled to 1-50
─────────────────────────────────────────────────────────────── */
const SNAKES = {
  22: 5,   // serpiente
  30: 11,  // serpiente
  36: 19,  // serpiente
  44: 28,  // serpiente
  49: 35   // serpiente
};
const LADDERS = {
  3: 18,   // escalera
  8: 24,   // escalera
  15: 32,  // escalera
  21: 42,  // escalera
  38: 47   // escalera
};
const TOTAL = 50;
const COLS  = 10;  // 10 columns → 5 rows of 10

/* ── Conversión de número a Braille (signo numérico + letras a-j) ── */
const BRAILLE_DIGITS = {
  1: '⠁', 2: '⠃', 3: '⠉', 4: '⠙', 5: '⠑',
  6: '⠋', 7: '⠛', 8: '⠓', 9: '⠊', 0: '⠚'
};
function numberToBraille(num) {
  return '⠼' + String(num).split('').map(d => BRAILLE_DIGITS[d]).join('');
}

/* Contenido interno de una casilla normal: número + su braille */
function normalCellHTML(num) {
  return `<span class="cell-num">${num}</span><span class="cell-braille" aria-hidden="true">${numberToBraille(num)}</span>`;
}

/* ── Build Board Grid (50 casillas, 10×5, zigzag desde abajo) ── */
function buildBoard() {
  const grid = document.getElementById('boardGrid');
  if (!grid) return;

  // Rows: 5 rows of 10 cells
  // Row 1 (bottom visual) = cells 1-10  (L→R)
  // Row 2               = cells 11-20 (R→L)
  // Row 3               = cells 21-30 (L→R)
  // Row 4               = cells 31-40 (R→L)
  // Row 5 (top visual)  = cells 41-50 (L→R)
  const ROWS = TOTAL / COLS; // 5

  const cellOrder = [];
  for (let row = ROWS; row >= 1; row--) {
    const start = (row - 1) * COLS + 1;
    const nums  = [];
    for (let n = start; n < start + COLS; n++) nums.push(n);
    // Odd rows go L→R, even rows go R→L
    if (row % 2 === 0) nums.reverse();
    cellOrder.push(...nums);
  }

  // Set grid columns dynamically
  grid.style.gridTemplateColumns = `repeat(${COLS}, 1fr)`;

  cellOrder.forEach((num, i) => {
    const cell = document.createElement('div');
    let cls = 'board-cell';
    let inner = '';

    // Patrón tipo tablero de ajedrez (alterna dos tonos de madera)
    const rowIdx = Math.floor(i / COLS);
    const colIdx = i % COLS;
    if ((rowIdx + colIdx) % 2 === 0) cls += ' cell-alt';

    if (SNAKES[num]) {
      cls += ' cell-snake';
      // ph-arrow-fat-lines-down looks like a snake going down
      inner = `<i class="ph-fill ph-arrow-fat-down" title="Serpiente: ${num}→${SNAKES[num]}"></i>`;
    } else if (LADDERS[num]) {
      cls += ' cell-ladder';
      // ph-arrow-fat-lines-up looks like a ladder going up
      inner = `<i class="ph-fill ph-arrow-fat-up" title="Escalera: ${num}→${LADDERS[num]}"></i>`;
    } else {
      inner = normalCellHTML(num);
    }

    cell.className = cls;
    cell.dataset.num = num;
    cell.innerHTML = inner;
    cell.setAttribute('aria-label', `Casilla ${num}, en braille ${numberToBraille(num)}`);
    grid.appendChild(cell);
  });

  animatePlayer(grid);
}

function animatePlayer(grid) {
  const cells = Array.from(grid.querySelectorAll('.board-cell'));
  let currentNum = 1;
  let activeCell = null;

  function findCell(num) {
    return cells.find(c => parseInt(c.dataset.num) === num);
  }

  function setActive(num) {
    if (activeCell) {
      activeCell.classList.remove('cell-active');
      const n = parseInt(activeCell.dataset.num);
      if (SNAKES[n])  activeCell.innerHTML = `<i class="ph-fill ph-arrow-fat-down"></i>`;
      else if (LADDERS[n]) activeCell.innerHTML = `<i class="ph-fill ph-arrow-fat-up"></i>`;
      else activeCell.innerHTML = normalCellHTML(n);
    }
    activeCell = findCell(num);
    if (activeCell) {
      activeCell.classList.add('cell-active');
      activeCell.innerHTML = `<i class="ph-fill ph-user-circle"></i>`;
    }
  }

  setActive(currentNum);

  setInterval(() => {
    const roll = Math.floor(Math.random() * 6) + 1;
    let next = currentNum + roll;
    if (next > TOTAL) next = currentNum;
    if (LADDERS[next]) next = LADDERS[next];
    else if (SNAKES[next]) next = SNAKES[next];
    if (next > TOTAL) next = 1;
    currentNum = next;
    setActive(currentNum);
  }, 1600);
}

/* ── Build Flow Diagram ───────────────────────────────────────── */
function buildFlow() {
  const container = document.getElementById('flowDiagram');
  if (!container) return;

  const steps = [
    {
      icon: 'ph-hand-tap',
      num: '01',
      title: 'Botón central',
      desc: 'El jugador presiona el botón 30mm para lanzar el dado virtual'
    },
    {
      icon: 'ph-dice-five',
      num: '02',
      title: 'Cálculo ESP32',
      desc: 'random(1,7) genera el dado · calcula posición nueva'
    },
    {
      icon: 'ph-git-diff',
      num: '03',
      title: 'Detección evento',
      desc: 'Busca la casilla en el mapa hash: serpiente, escalera o normal'
    },
    {
      icon: 'ph-speaker-high',
      num: '04',
      title: 'Audio narrado',
      desc: 'DFPlayer Mini reproduce la pista MP3 correspondiente (&lt;1s)'
    },
    {
      icon: 'ph-hand-pointing',
      num: '05',
      title: 'Jugador avanza',
      desc: 'Mueve la ficha en el tablero táctil según la narración'
    }
  ];

  steps.forEach((step, i) => {
    const el = document.createElement('div');
    el.className = 'flow-step';
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'listitem');
    el.setAttribute('aria-label', `Paso ${i+1}: ${step.title}`);
    el.innerHTML = `
      <span class="flow-step-num">${step.num}</span>
      <div class="flow-icon"><i class="ph ${step.icon}"></i></div>
      <h4>${step.title}</h4>
      <p>${step.desc}</p>
    `;
    container.appendChild(el);
  });

  container.setAttribute('role', 'list');
  container.setAttribute('aria-label', 'Pasos del flujo del sistema');
}

/* ── Scroll Reveal ────────────────────────────────────────────── */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal, .stagger').forEach(el => observer.observe(el));
}

/* ── Navbar scroll behavior ───────────────────────────────────── */
function initNavbar() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

/* ── Mobile menu ──────────────────────────────────────────────── */
function initMobileMenu() {
  const btn     = document.getElementById('hamburger');
  const menu    = document.getElementById('mobileMenu');
  const closeBtn = document.getElementById('closeMenu');

  function openMenu() {
    menu.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  btn?.addEventListener('click', openMenu);
  closeBtn?.addEventListener('click', closeMenu);

  // close on link click
  menu.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) closeMenu();
  });
}

/* ── Smooth anchor scroll with offset for fixed nav ─────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const offset = 72; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ── Keyboard accessibility for cards ────────────────────────── */
function initCardKeyboard() {
  document.querySelectorAll('[tabindex="0"][role="article"], [tabindex="0"][role="listitem"]')
    .forEach(card => {
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });
    });
}

/* ── Init ─────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  buildBoard();
  buildFlow();
  initReveal();
  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initCardKeyboard();
});