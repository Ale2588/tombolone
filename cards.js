/* Tombolone BIP Red — generatore di cartelle condiviso tra banco e giocatori.
   Una cartella è 3 righe x 9 colonne, 15 numeri, 5 per riga.
   Colonna 1: 1–9, colonna 2: 10–19, … colonna 9: 80–90.
   Ogni cartella nasce da un codice di 5 caratteri: stesso codice, stessa cartella ovunque. */
(function (g) {
  const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // niente 0/O/1/I per non confondersi

  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, r) {
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
    return arr;
  }
  function colRange(c) { return c === 0 ? [1, 9] : c === 8 ? [80, 90] : [c * 10, c * 10 + 9]; }

  function normalize(code) {
    return String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  }
  function isValid(code) {
    const c = normalize(code);
    return c.length === 5 && [...c].every(ch => ALPHA.includes(ch));
  }
  function newCode() {
    const a = new Uint32Array(5);
    (g.crypto || window.crypto).getRandomValues(a);
    return [...a].map(x => ALPHA[x % ALPHA.length]).join('');
  }

  // Restituisce una griglia 3x9: numero oppure null
  function cardFromCode(code) {
    const r = rng(hash('tombolone:' + normalize(code)));
    let rows;
    for (let tries = 0; tries < 500; tries++) {
      rows = [0, 1, 2].map(() => shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8], r).slice(0, 5).sort((a, b) => a - b));
      const used = new Set(rows.flat());
      if (used.size === 9) break;
    }
    const grid = [0, 1, 2].map(() => Array(9).fill(null));
    for (let c = 0; c < 9; c++) {
      const rowsWith = [0, 1, 2].filter(i => rows[i].includes(c));
      if (!rowsWith.length) continue;
      const [lo, hi] = colRange(c);
      const pool = [];
      for (let n = lo; n <= hi; n++) pool.push(n);
      const picked = shuffle(pool, r).slice(0, rowsWith.length).sort((a, b) => a - b);
      rowsWith.forEach((ri, k) => { grid[ri][c] = picked[k]; });
    }
    return grid;
  }

  const LEVELS = [
    { k: 'ambo', label: 'Ambo', need: 2 },
    { k: 'terno', label: 'Terno', need: 3 },
    { k: 'quaterna', label: 'Quaterna', need: 4 },
    { k: 'cinquina', label: 'Cinquina', need: 5 }
  ];

  // Dato l'insieme dei numeri segnati/estratti, cosa ha fatto la cartella
  function evaluate(grid, hitSet) {
    const perRow = grid.map(row => row.filter(n => n != null && hitSet.has(n)).length);
    const best = Math.max(...perRow);
    const total = perRow.reduce((a, b) => a + b, 0);
    const reached = LEVELS.filter(l => best >= l.need).map(l => ({ ...l, row: perRow.findIndex(x => x >= l.need) + 1 }));
    if (total === 15) reached.push({ k: 'tombola', label: 'Tombola', need: 15, row: 0 });
    return { perRow, best, total, reached };
  }

  g.Tombolone = { ALPHA, normalize, isValid, newCode, cardFromCode, evaluate, LEVELS };
})(window);
