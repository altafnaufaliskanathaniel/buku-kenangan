const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const W = 400, HH = 600;
const uid = () => Math.random().toString(36).slice(2, 9);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const FONTS = {
  brush: { n: 'Kuas', css: "'Caveat Brush','Segoe Script',cursive" },
  script: { n: 'Skrip', css: "'Great Vibes','Brush Script MT',cursive" },
  serif: { n: 'Serif', css: "'Playfair Display',Georgia,serif" },
  type: { n: 'Mesin tik', css: "'Special Elite','Courier New',monospace" },
  body: { n: 'Lora', css: "'Lora',Georgia,serif" },
  ui: { n: 'Modern', css: "'Inter',system-ui,sans-serif" }
};

const SVG = {
  heart: '<path d="M50 90C20 68 6 50 6 32 6 17 17 8 30 8c8 0 15 4 20 11 5-7 12-11 20-11 13 0 24 9 24 24 0 18-14 36-44 58z"/>',
  star: '<path d="M50 5l13.5 29 31.5 3.7-23.4 21.6 6.3 31.2L50 75.4 22.1 90.5l6.3-31.2L5 37.7 36.5 34z"/>',
  sparkle: '<path d="M50 2C53 33 67 47 98 50 67 53 53 67 50 98 47 67 33 53 2 50 33 47 47 33 50 2z"/>',
  flower: '<g><ellipse cx="50" cy="26" rx="15" ry="22"/><ellipse cx="50" cy="26" rx="15" ry="22" transform="rotate(72 50 50)"/><ellipse cx="50" cy="26" rx="15" ry="22" transform="rotate(144 50 50)"/><ellipse cx="50" cy="26" rx="15" ry="22" transform="rotate(216 50 50)"/><ellipse cx="50" cy="26" rx="15" ry="22" transform="rotate(288 50 50)"/></g><circle cx="50" cy="50" r="11" fill="#f2c25c"/>',
  bow: '<path d="M50 52C34 22 6 24 6 46c0 24 30 18 44 6zM50 52C66 22 94 24 94 46c0 24-30 18-44 6z"/><path d="M44 56L28 94l16-9 6 10 4-38zM56 56l16 38-16-9-6 10-4-38z" opacity=".85"/><circle cx="50" cy="52" r="10"/>',
  leaf: '<path d="M50 3C84 24 92 58 50 97 8 58 16 24 50 3z"/><path d="M50 20V90M50 45L32 32M50 60L70 44" stroke="rgba(0,0,0,.28)" stroke-width="2.5" fill="none"/>',
  strawberry: '<path d="M50 94C22 78 10 54 16 36c4-11 20-13 34-6 14-7 30-5 34 6 6 18-6 42-34 58z"/><path d="M26 30l24-18 24 18-24 6z" fill="#5d8f3c"/><g fill="#ffe7a3"><ellipse cx="36" cy="52" rx="2.5" ry="4"/><ellipse cx="54" cy="48" rx="2.5" ry="4"/><ellipse cx="68" cy="58" rx="2.5" ry="4"/><ellipse cx="46" cy="68" rx="2.5" ry="4"/><ellipse cx="60" cy="76" rx="2.5" ry="4"/></g>',
  camera: '<rect x="6" y="28" width="88" height="60" rx="10"/><rect x="28" y="16" width="26" height="16" rx="4"/><circle cx="50" cy="58" r="21" fill="#fff" opacity=".92"/><circle cx="50" cy="58" r="13" fill="#2b2b30"/><circle cx="80" cy="40" r="4" fill="#fff" opacity=".8"/>',
  tulip: '<path d="M50 96V54" stroke="#4f7a38" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M50 98c14-12 24-16 36-14-6-14-20-22-36-14z" fill="#4f7a38"/><path d="M50 56C26 56 22 26 28 6c9 6 16 12 22 20 6-8 13-14 22-20 6 20 2 50-22 50z"/>'
};

const STICKERS = { heart: 'Hati', star: 'Bintang', sparkle: 'Kilau', flower: 'Bunga', bow: 'Pita', leaf: 'Daun', strawberry: 'Stroberi', camera: 'Kamera', tulip: 'Tulip' };
const SHAPES = { rect: 'Kotak', circle: 'Lingkaran', stamp: 'Kertas perangko', tape: 'Selotip', torn: 'Kertas sobek', film: 'Film', notebook: 'Buku catatan', wave: 'Gelombang', string: 'Tali', arcs: 'Lengkung', calendar: 'Kalender', maze: 'Labirin' };
const SZ = { rect: [160, 100], circle: [120, 120], stamp: [220, 280], tape: [110, 28], torn: [200, 140], film: [90, 280], notebook: [300, 200], wave: [400, 130], string: [360, 50], arcs: [140, 140], calendar: [320, 280], maze: [297, 432] };

const noise = "<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='2' seed='4' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .14 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>";
const PATS = {
  none: ['none', 'auto'],
  plaid: ['repeating-linear-gradient(0deg,rgba(255,255,255,.07) 0 18px,transparent 18px 36px),repeating-linear-gradient(90deg,rgba(0,0,0,.12) 0 18px,transparent 18px 36px)', 'auto'],
  dots: ['radial-gradient(rgba(255,255,255,.14) 1.6px,transparent 2.2px)', '18px 18px'],
  paper: ['url("data:image/svg+xml,' + encodeURIComponent(noise).replace(/%2523/g, '%23') + '")', '180px 180px']
};
const PATNAMES = { none: 'Polos', plaid: 'Kotak-kotak', dots: 'Titik', paper: 'Kertas kusut' };
const BGS = ['#4a0b13', '#2d060b', '#6b2d36', '#8a1a24', '#f7e3d0', '#ecc9bd', '#d8c2a6', '#ffffff'];
const COLORS = ['#f7e8d6', '#ffffff', '#1a0a0c', '#4a0b13', '#b3131f', '#ff9db6', '#e3b4a8', '#ffb3c7'];

const TILE_PALETTES = [
  'linear-gradient(145deg, #f3a6b8, #c74762)',
  'linear-gradient(145deg, #f7d9d0, #d89b92)',
  'linear-gradient(145deg, #d65a70, #8a1a24)',
  'linear-gradient(145deg, #fcebd9, #dfb495)',
  'linear-gradient(145deg, #e89ab0, #9c2b43)'
];

const T = (x, y, w, text, o = {}) => ({ id: uid(), type: 'text', x, y, w, text, font: 'serif', size: 16, color: '#f7e8d6', align: 'center', rot: 0, ...o });
const P = (x, y, w, h, frame, o = {}) => ({ id: uid(), type: 'photo', x, y, w, h, frame, rot: 0, ...o });
const ST = (kind, x, y, w, o = {}) => ({ id: uid(), type: 'sticker', kind, x, y, w, h: w, rot: 0, color: '#f7e8d6', ...o });
const SH = (kind, x, y, w, h, o = {}) => ({ id: uid(), type: 'shape', kind, x, y, w, h, rot: 0, color: '#f7e8d6', ...o });
const CAL = (x, y, w, o = {}) => ({ id: uid(), type: 'calendar', x, y, w, h: 280, rot: 0, color: '#f7e8d6', y2: 2026, m: 10, mark: '2026-10-15', ...o });
const MZ = (x, y, o = {}) => ({ id: uid(), type: 'maze', x, y, w: 297, h: 432, rot: 0, color: '#ffb3c7', seed: 7, cols: 11, rows: 16, ...o });
const pg = (bg, pat, els) => ({ bg, pat, els });
const WINE = '#4a0b13', CREAM = '#f7e8d6';

function cloneDefaults() {
  return JSON.parse(JSON.stringify(window.BOOK_DEFAULT_SHEETS));
}
function cloneDefaultImgs() {
  return JSON.parse(JSON.stringify(window.BOOK_DEFAULT_IMGS));
}

/* State */
let BK = { sheets: cloneDefaults(), imgs: cloneDefaultImgs(), pos: 0 };
let mode = 'read', curId = null, active = { i: 0, side: 'front' };
let viewMode = window.innerWidth < 680 ? 'single' : 'spread';
let singleIdx = 0; // 0 .. 2*N()-1 when in single-page mode
let undoStack = [], redoStack = [], scale = 1, saveT = null, toastT = null;
let autoPlayTimer = null;
let flipTimers = [];

const book = $('#book'), stage = $('#stage'), shift = $('#shift'), viewport = $('#viewport');
const N = () => BK.sheets.length;
const AUTOH = ['text', 'calendar'];

/* Persistence (IndexedDB + localStorage prefs) */
const idb = () => new Promise((res, rej) => {
  const r = indexedDB.open('buku-kenangan-v2', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('kv');
  r.onsuccess = () => res(r.result);
  r.onerror = () => rej(r.error);
});

async function idbGet(key) {
  try {
    const db = await idb();
    return await new Promise(res => {
      const q = db.transaction('kv').objectStore('kv').get(key);
      q.onsuccess = () => res(q.result || null);
      q.onerror = () => res(null);
    });
  } catch (e) { return null; }
}

async function idbPut(key, val) {
  try {
    const db = await idb();
    await new Promise((res, rej) => {
      const tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').put(val, key);
      tx.oncomplete = res;
      tx.onerror = () => rej(tx.error);
    });
    return true;
  } catch (e) { return false; }
}

async function idbDel(key) {
  try {
    const db = await idb();
    await new Promise(res => {
      const tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').delete(key);
      tx.oncomplete = res;
      tx.onerror = () => res();
    });
  } catch (e) {}
}

function savePref(k, v) {
  try { localStorage.setItem('bk_' + k, JSON.stringify(v)); } catch (e) {}
}
function loadPref(k, fallback) {
  try {
    const v = localStorage.getItem('bk_' + k);
    return v === null ? fallback : JSON.parse(v);
  } catch (e) { return fallback; }
}

async function persist() {
  const used = {};
  BK.sheets.forEach(s => ['front', 'back'].forEach(k => s[k].els.forEach(e => {
    if (e.img && BK.imgs[e.img]) used[e.img] = BK.imgs[e.img];
  })));
  const ok = await idbPut('state', { v: 2, sheets: BK.sheets, imgs: used });
  if (!ok) toast('Perubahan belum bisa disimpan di browser ini');
}
function save() { clearTimeout(saveT); saveT = setTimeout(persist, 450); }
function toast(m) {
  const t = $('#toast');
  t.textContent = m;
  t.hidden = false;
  clearTimeout(toastT);
  toastT = setTimeout(() => { t.hidden = true; }, 2700);
}

/* Audio Engine (Built-in Music Box + Custom Uploaded Audio + Auto-Save) */
const AudioEngine = (() => {
  let ctx = null, playing = false, timer = null, step = 0;
  let audioEl = null, objectUrl = null;
  let customTrack = null; // { name, dataUrl } or { name, blob }
  let volume = loadPref('music_vol', 0.75);
  let loop = loadPref('music_loop', true);

  const notes = [
    523.25, 659.25, 783.99, 987.77, 783.99, 659.25,
    440.00, 523.25, 659.25, 783.99, 659.25, 523.25,
    349.23, 440.00, 523.25, 659.25, 523.25, 440.00,
    392.00, 493.88, 587.33, 659.25, 587.33, 493.88
  ];

  function ensureCtx() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
  }

  function pluck(freq, dur = 1.4, volScale = 0.06) {
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    const v = Math.max(0.0001, volScale * volume);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(v, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.05);
  }

  function playFlip() {
    try {
      ensureCtx();
      const now = ctx.currentTime;
      const len = Math.floor(ctx.sampleRate * 0.14);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const flt = ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(1400, now);
      flt.Q.value = 1.1;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.07, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      src.connect(flt);
      flt.connect(g);
      g.connect(ctx.destination);
      src.start(now);
    } catch (e) {}
  }

  function playChime() {
    try {
      ensureCtx();
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        setTimeout(() => pluck(f, 0.9, 0.06), idx * 75);
      });
    } catch (e) {}
  }

  function ensureAudioEl() {
    if (!audioEl) {
      audioEl = new Audio();
      audioEl.addEventListener('ended', () => {
        if (!loop) {
          playing = false;
          updateUI();
        }
      });
    }
    audioEl.volume = volume;
    audioEl.loop = loop;
    return audioEl;
  }

  function updateUI() {
    $('#btnMusic').classList.toggle('on', playing);
    $('#mPlay').textContent = playing ? '⏸ Jeda' : '▶ Putar';
    $('#mTitle').textContent = customTrack ? customTrack.name : 'Melodi Kotak Musik (Bawaan)';
    $('#mStatus').textContent = playing
      ? (customTrack ? 'Sedang memutar lagu pilihanmu ♪' : 'Sedang memutar melodi kotak musik ♪')
      : (customTrack ? 'Lagu tersimpan otomatis • Siap diputar' : 'Siap diputar • Bisa tambah lagu MP3 sendiri');
    $('#mVol').value = Math.round(volume * 100);
    $('#mLoop').classList.toggle('on', loop);
    $('#mReset').hidden = !customTrack;
  }

  function stopPlayback() {
    playing = false;
    clearInterval(timer);
    timer = null;
    if (audioEl) {
      audioEl.pause();
    }
    updateUI();
  }

  function startPlayback() {
    stopPlayback();
    playing = true;
    if (customTrack && objectUrl) {
      const a = ensureAudioEl();
      if (a.src !== objectUrl) a.src = objectUrl;
      a.play().catch(() => {
        playing = false;
        updateUI();
        toast('Klik ▶ Putar untuk memulai audio');
      });
    } else {
      ensureCtx();
      step = 0;
      pluck(notes[0]);
      timer = setInterval(() => {
        step = (step + 1) % notes.length;
        if (step === 0 && !loop) {
          stopPlayback();
          return;
        }
        pluck(notes[step]);
      }, 480);
    }
    updateUI();
  }

  function togglePlay() {
    if (playing) stopPlayback();
    else startPlayback();
  }

  function setVolume(v) {
    volume = clamp(v, 0, 1);
    savePref('music_vol', volume);
    if (audioEl) audioEl.volume = volume;
    updateUI();
  }

  function toggleLoop() {
    loop = !loop;
    savePref('music_loop', loop);
    if (audioEl) audioEl.loop = loop;
    updateUI();
    toast(loop ? 'Pengulangan lagu aktif 🔁' : 'Pengulangan lagu dimatikan');
  }

  async function setCustomFile(file) {
    if (!file) return;
    try {
      const buf = await file.arrayBuffer();
      const blob = new Blob([buf], { type: file.type || 'audio/mpeg' });
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      objectUrl = URL.createObjectURL(blob);
      customTrack = { name: file.name, type: blob.type, blob };
      await idbPut('custom_music', customTrack);
      startPlayback();
      toast(`Lagu "${file.name}" ditambahkan & tersimpan otomatis ♪`);
    } catch (e) {
      toast('File audio tidak dapat dibaca. Coba MP3/WAV/M4A lain.');
    }
  }

  async function resetToDefault() {
    stopPlayback();
    if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; }
    if (audioEl) { audioEl.removeAttribute('src'); audioEl.load(); }
    customTrack = null;
    await idbDel('custom_music');
    updateUI();
    toast('Kembali ke melodi kotak musik bawaan');
  }

  async function init() {
    const saved = window.__SAVED_MUSIC || await idbGet('custom_music');
    if (saved && saved.name) {
      if (saved.blob) {
        objectUrl = URL.createObjectURL(saved.blob);
        customTrack = saved;
      } else if (saved.dataUrl) {
        objectUrl = saved.dataUrl;
        customTrack = saved;
      }
    }
    updateUI();
  }

  async function exportData() {
    if (!customTrack) return null;
    if (customTrack.dataUrl) return customTrack;
    if (customTrack.blob && customTrack.blob.size <= 6 * 1024 * 1024) {
      const dataUrl = await new Promise(res => {
        const fr = new FileReader();
        fr.onload = () => res(fr.result);
        fr.onerror = () => res(null);
        fr.readAsDataURL(customTrack.blob);
      });
      if (dataUrl) return { name: customTrack.name, dataUrl };
    }
    return null;
  }

  return {
    init,
    togglePlay,
    playFlip,
    playChime,
    setVolume,
    toggleLoop,
    setCustomFile,
    resetToDefault,
    exportData,
    updateUI,
    isPlaying: () => playing
  };
})();

/* Particle & Confetti Engine */
const FXEngine = (() => {
  const cvs = $('#fxCanvas');
  const c = cvs.getContext('2d');
  let Wc = 0, Hc = 0, particles = [], ambients = [];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    Wc = cvs.width = window.innerWidth;
    Hc = cvs.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  for (let i = 0; i < 18; i++) {
    ambients.push({
      x: Math.random() * (Wc || 1200),
      y: Math.random() * (Hc || 800),
      r: 1.5 + Math.random() * 2.5,
      vy: -0.15 - Math.random() * 0.25,
      vx: (Math.random() - 0.5) * 0.2,
      a: 0.15 + Math.random() * 0.35
    });
  }

  function burst(x, y, count = 24) {
    const colors = ['#ff9db6', '#e5304a', '#f7e8d6', '#ffd166', '#b3131f'];
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2 + Math.random() * 5.5;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2.5,
        g: 0.12,
        size: 6 + Math.random() * 7,
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 8,
        color: colors[i % colors.length],
        life: 1,
        heart: Math.random() > 0.3
      });
    }
  }

  function drawHeart(ctx, x, y, s, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((rot * Math.PI) / 180);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    const k = s * 0.5;
    ctx.moveTo(0, k * 0.6);
    ctx.bezierCurveTo(-k, -k * 0.4, -k * 1.1, -k * 1.2, 0, -k * 0.5);
    ctx.bezierCurveTo(k * 1.1, -k * 1.2, k, -k * 0.4, 0, k * 0.6);
    ctx.fill();
    ctx.restore();
  }

  function loop() {
    c.clearRect(0, 0, Wc, Hc);
    if (!reduced) {
      ambients.forEach(m => {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -10) { m.y = Hc + 10; m.x = Math.random() * Wc; }
        if (m.x < -10) m.x = Wc + 10;
        if (m.x > Wc + 10) m.x = -10;
        c.fillStyle = `rgba(255, 224, 198, ${m.a})`;
        c.beginPath();
        c.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        c.fill();
      });
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.g;
      p.rot += p.vrot;
      p.life -= 0.014;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      if (p.heart) {
        drawHeart(c, p.x, p.y, p.size, p.rot, p.color, p.life);
      } else {
        c.save();
        c.translate(p.x, p.y);
        c.rotate((p.rot * Math.PI) / 180);
        c.globalAlpha = p.life;
        c.fillStyle = p.color;
        c.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        c.restore();
      }
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
  return { burst };
})();

/* Helpers */
const h = (tag, props = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'html') e.innerHTML = v;
    else e.setAttribute(k, v);
  }
  e.append(...kids.filter(x => x != null));
  return e;
};
const lum = c => {
  const n = parseInt(c.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
};
const hue = id => {
  let s = 0;
  for (const ch of id) s += ch.charCodeAt(0);
  return (345 + (s % 45)) % 360;
};
function findEl(id) {
  for (let i = 0; i < BK.sheets.length; i++) {
    for (const side of ['front', 'back']) {
      const page = BK.sheets[i][side];
      const el = page.els.find(e => e.id === id);
      if (el) return { el, page, i, side };
    }
  }
  return null;
}
const nodeOf = id => book.querySelector('.el[data-id="' + id + '"]');
const faceOf = (i, side) => book.querySelector('.leaf[data-i="' + i + '"] .face.' + side);
const pageOf = () => BK.sheets[active.i] && BK.sheets[active.i][active.side];

function pushUndo() {
  undoStack.push(JSON.stringify(BK.sheets));
  if (undoStack.length > 60) undoStack.shift();
  redoStack = [];
  undoBtns();
}
function undoBtns() {
  $('#undo').disabled = !undoStack.length;
  $('#redo').disabled = !redoStack.length;
}
function restore(json) {
  BK.sheets = JSON.parse(json);
  BK.pos = clamp(BK.pos, 0, N());
  singleIdx = clamp(singleIdx, 0, 2 * N() - 1);
  curId = null;
  renderBook(true);
  if (!pageOf()) defaultActive();
  markActive();
  renderCtx();
  undoBtns();
  save();
}
function undo() { if (!undoStack.length) return; redoStack.push(JSON.stringify(BK.sheets)); restore(undoStack.pop()); toast('Perubahan diurungkan'); }
function redo() { if (!redoStack.length) return; undoStack.push(JSON.stringify(BK.sheets)); restore(redoStack.pop()); toast('Perubahan diulangi'); }

/* Rendering */
function styleFace(f, p) {
  f.style.backgroundColor = p.bg;
  const pt = PATS[p.pat] || PATS.none;
  f.style.backgroundImage = pt[0];
  f.style.backgroundSize = pt[1];
}
function faceNode(page, i, side) {
  const f = h('div', { class: 'face ' + side });
  f.dataset.i = i;
  f.dataset.side = side;
  styleFace(f, page);
  page.els.forEach(e => f.append(nodeFor(e)));
  f.append(h('div', { class: 'corner-peel' }));
  return f;
}
function renderFaceEls(i, side) {
  const f = faceOf(i, side);
  f.querySelectorAll('.el').forEach(n => n.remove());
  BK.sheets[i][side].els.forEach(e => f.append(nodeFor(e)));
  if (curId) select(curId, true);
}
function renderBook(instant) {
  if (instant) stage.classList.add('noanim');
  book.innerHTML = '';
  book.append(h('div', { class: 'stack-edge left' }), h('div', { class: 'stack-edge right' }));
  BK.sheets.forEach((s, i) => {
    const l = h('div', { class: 'leaf' });
    l.dataset.i = i;
    l.append(faceNode(s.front, i, 'front'), faceNode(s.back, i, 'back'));
    book.append(l);
  });
  applyPos();
  markActive();
  dotsUI();
  if (instant) { void stage.offsetWidth; stage.classList.remove('noanim'); }
}

function updateShiftTransform() {
  const n = N();
  book.classList.toggle('open-left', BK.pos > 0);
  book.classList.toggle('open-right', BK.pos < n);
  shift.classList.toggle('closed-start', BK.pos === 0);
  shift.classList.toggle('closed-end', BK.pos === n);
  if (viewMode === 'single') {
    const isFront = singleIdx % 2 === 0;
    shift.style.transform = isFront ? 'translateX(-400px)' : 'translateX(0px)';
  } else {
    shift.style.transform = BK.pos === 0 ? 'translateX(-200px)' : BK.pos === n ? 'translateX(200px)' : 'none';
  }
}

function applyPos() {
  const n = N();
  book.querySelectorAll('.leaf').forEach((l, i) => {
    const flipped = i < BK.pos;
    l.classList.toggle('flipped', flipped);
    l.style.zIndex = flipped ? i + 2 : n - i + 2;
    const buried = flipped ? i < BK.pos - 1 : i > BK.pos;
    l.classList.toggle('is-buried', buried);
  });
  updateShiftTransform();
}

function markActive() {
  book.querySelectorAll('.face').forEach(f => {
    const isAct = +f.dataset.i === active.i && f.dataset.side === active.side;
    f.classList.toggle('active', isAct);
    f.classList.toggle('single-dim', viewMode === 'single' && !isAct);
  });
}
function defaultActive() {
  if (viewMode === 'single') {
    active = { i: Math.floor(singleIdx / 2), side: singleIdx % 2 === 0 ? 'front' : 'back' };
  } else {
    active = BK.pos < N() ? { i: BK.pos, side: 'front' } : { i: N() - 1, side: 'back' };
  }
  markActive();
}
function place(n, el) {
  n.style.left = el.x + 'px';
  n.style.top = el.y + 'px';
  n.style.width = el.w + 'px';
  if (!AUTOH.includes(el.type)) n.style.height = el.h + 'px';
  n.style.transform = 'rotate(' + (el.rot || 0) + 'deg)';
}
function styleText(t, el) {
  t.style.fontFamily = (FONTS[el.font] || FONTS.serif).css;
  t.style.fontSize = el.size + 'px';
  t.style.color = el.color;
  t.style.textAlign = el.align || 'center';
  t.style.fontStyle = el.it ? 'italic' : 'normal';
  t.style.fontWeight = el.bold ? '700' : '400';
  t.style.lineHeight = el.lh || 1.25;
  if (el.glow) {
    const g = el.glow;
    t.style.textShadow = [[2, 0], [-2, 0], [0, 2], [0, -2], [2, 2], [-2, -2], [2, -2], [-2, 2]].map(p => p[0] + 'px ' + p[1] + 'px 0 ' + g).join(',');
  } else t.style.textShadow = 'none';
  if (el.bg) {
    t.style.background = el.bg;
    t.style.padding = '4px 12px';
    t.style.borderRadius = '999px';
  } else {
    t.style.background = 'none';
    t.style.padding = '0';
  }
}
function nodeFor(el) {
  const n = h('div', { class: 'el t-' + el.type });
  n.dataset.id = el.id;
  place(n, el);
  if (el.type === 'text') {
    if (el.bg) n.classList.add('is-pill');
    const t = h('div', { class: 't' });
    t.textContent = el.text;
    styleText(t, el);
    n.append(t);
  } else if (el.type === 'photo') {
    photoNode(n, el);
  } else if (el.type === 'sticker') {
    n.classList.add('st-' + el.kind);
    n.style.color = el.color;
    n.innerHTML = '<svg viewBox="0 0 100 100" fill="currentColor" style="width:100%;height:100%;display:block;overflow:visible">' + SVG[el.kind] + '</svg>';
    n.style.filter = el.blur ? 'blur(' + el.blur + 'px)' : 'drop-shadow(0 2px 3px rgba(0,0,0,.28))';
  } else if (el.type === 'shape') {
    shapeNode(n, el);
  } else if (el.type === 'calendar') {
    n.classList.add('cal');
    n.style.color = el.color;
    n.style.fontSize = (el.w / 22) + 'px';
    drawCal(n, el);
  } else if (el.type === 'maze') {
    n.classList.add('maze');
    drawMaze(n, el);
  }
  return n;
}

function photoNode(n, el) {
  n.classList.add('f-' + el.frame);
  const f = h('div', { class: 'fr fr-' + el.frame });
  const im = h('div', { class: 'pimg' });
  const url = BK.imgs[el.img];
  if (url) {
    n.classList.add('has-real');
    im.style.backgroundImage = 'url("' + url + '")';
    im.append(h('div', { class: 'photo-zoom-hint', title: 'Perbesar foto' }, '⤢'));
  } else {
    im.classList.add('empty');
    im.style.setProperty('--hue', hue(el.id));
    const artKey = el.art || 'polaroid';
    const preset = (window.ART_PRESETS && window.ART_PRESETS[artKey]) || {
      bg: '', cap: '', svg: '<circle cx="50" cy="36" r="17" fill="#fff"/><path d="M14 94c2-26 18-38 36-38s34 12 36 38z" fill="#fff"/>'
    };
    if (artKey === 'tile') {
      im.classList.add('tile-art');
      let sum = 0;
      for (const c of el.id) sum += c.charCodeAt(0);
      im.style.background = TILE_PALETTES[sum % TILE_PALETTES.length];
      const icons = [SVG.heart, SVG.sparkle, SVG.star];
      const ico = icons[sum % icons.length];
      im.innerHTML = `<div class="art-wrap"><svg viewBox="0 0 100 100" fill="#fff7f2" opacity=".88">${ico}</svg></div>`;
    } else {
      if (preset.bg) im.style.background = preset.bg;
      im.innerHTML = `<div class="art-wrap"><svg viewBox="0 0 100 100">${preset.svg}</svg>${preset.cap ? `<span class="art-cap">${preset.cap}</span>` : ''}</div>`;
    }
    im.append(h('span', { class: 'edit-photo-badge' }, '+ Foto'));
  }
  f.append(im);
  n.append(f);

  n.addEventListener('dragover', ev => {
    if (mode !== 'edit') return;
    ev.preventDefault();
    n.classList.add('drag-over');
  });
  n.addEventListener('dragleave', () => n.classList.remove('drag-over'));
  n.addEventListener('drop', async ev => {
    n.classList.remove('drag-over');
    if (mode !== 'edit') return;
    ev.preventDefault();
    const file = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      try {
        const dataUrl = await shrink(file);
        pushUndo();
        const key = 'i' + uid();
        BK.imgs[key] = dataUrl;
        findEl(el.id).el.img = key;
        refreshEl(el.id);
        save();
        toast('Foto berhasil ditambahkan!');
      } catch (err) { toast('Foto tidak bisa dibuka.'); }
    }
  });
}

function shapeNode(n, el) {
  n.classList.add('sh-' + el.kind);
  const c = el.color;
  const svg = (inner, extra = '') => '<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="width:100%;height:100%;display:block;' + extra + '">' + inner + '</svg>';
  switch (el.kind) {
    case 'rect': n.style.backgroundColor = c; n.style.borderRadius = (el.r || 4) + 'px'; break;
    case 'circle': n.style.backgroundColor = c; n.style.borderRadius = '50%'; break;
    case 'stamp': case 'film': case 'notebook': n.style.backgroundColor = c; break;
    case 'tape': n.style.backgroundColor = c; n.style.opacity = 0.82; n.style.clipPath = 'polygon(0 0,100% 0,98% 25%,100% 50%,98% 75%,100% 100%,0 100%,2% 75%,0 50%,2% 25%)'; break;
    case 'torn': n.style.backgroundColor = c; n.style.clipPath = 'polygon(0 6%,8% 0,20% 5%,35% 0,50% 4%,65% 0,80% 5%,92% 0,100% 6%,100% 94%,90% 100%,75% 95%,60% 100%,45% 96%,30% 100%,15% 95%,5% 100%,0 94%)'; break;
    case 'wave': n.style.color = c; n.innerHTML = svg('<path d="M0 0H100V62C86 48 74 82 58 66S28 40 0 72Z" fill="currentColor"/>', el.flipY ? 'transform:scaleY(-1)' : ''); break;
    case 'string': n.style.color = c; n.innerHTML = svg('<path d="M0 12Q50 92 100 12" stroke="currentColor" stroke-width="2" fill="none" vector-effect="non-scaling-stroke"/>'); break;
    case 'arcs': n.style.color = c; n.innerHTML = svg('<g fill="none" stroke="currentColor" stroke-width="1.2" opacity=".75"><circle cx="70" cy="30" r="12"/><circle cx="70" cy="30" r="22"/><circle cx="70" cy="30" r="32"/><circle cx="70" cy="30" r="42"/><circle cx="70" cy="30" r="52"/></g>'); break;
  }
}

/* Calendar */
function drawCal(n, el) {
  const first = new Date(el.y2, el.m, 1).getDay();
  const days = new Date(el.y2, el.m + 1, 0).getDate();
  const name = new Date(el.y2, el.m, 1).toLocaleString('en-US', { month: 'long' });
  let s = '<div class="ch"><button class="cb" type="button" data-cal="-1" aria-label="Bulan sebelumnya">‹</button><div><span class="cm">' + name + '</span><span class="cy">' + el.y2 + '</span></div><button class="cb" type="button" data-cal="1" aria-label="Bulan berikutnya">›</button></div>'
    + '<div class="cg cw">' + ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => '<i>' + d + '</i>').join('') + '</div><div class="cg">';
  for (let i = 0; i < first; i++) s += '<i></i>';
  for (let d = 1; d <= days; d++) {
    s += '<b data-d="' + d + '"' + (el.mark === el.y2 + '-' + el.m + '-' + d ? ' class="on"' : '') + '>' + d + '</b>';
  }
  s += '</div>';
  if (el.mark) {
    const [yy, mm, dd] = el.mark.split('-').map(Number);
    const target = new Date(yy, mm, dd);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diff = Math.round((today - target) / 86400000);
    const mName = target.toLocaleString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    const tag = diff === 0 ? 'Hari ini spesial! ♥' : diff > 0 ? `${diff} hari kenangan indah ♥` : `${Math.abs(diff)} hari menuju momen spesial`;
    s += `<div class="cal-foot"><span class="cal-badge">${mName} • ${tag}</span></div>`;
  }
  n.innerHTML = s;
}

viewport.addEventListener('click', e => {
  if (mode !== 'read') return;
  const nd = e.target.closest('.cal');
  if (nd) {
    const f = findEl(nd.dataset.id);
    if (!f) return;
    const el = f.el;
    const b = e.target.closest('[data-cal]'), d = e.target.closest('[data-d]');
    if (b) {
      let m = el.m + +b.dataset.cal, y = el.y2;
      if (m < 0) { m = 11; y--; }
      if (m > 11) { m = 0; y++; }
      el.m = m; el.y2 = y;
      drawCal(nd, el);
      save();
    } else if (d) {
      const k = el.y2 + '-' + el.m + '-' + d.dataset.d;
      el.mark = el.mark === k ? null : k;
      drawCal(nd, el);
      if (el.mark) {
        const r = d.getBoundingClientRect();
        FXEngine.burst(r.left + r.width / 2, r.top + r.height / 2, 16);
        AudioEngine.playChime();
        toast('Tanggal spesial ditandai ♥');
      }
      save();
    }
    return;
  }

  const pill = e.target.closest('.el.is-pill');
  if (pill) {
    const txt = pill.textContent.trim();
    const note = (window.BADGE_NOTES && window.BADGE_NOTES[txt]) || `"${txt}" — bagian favoritku tentang kamu ♥`;
    const r = pill.getBoundingClientRect();
    FXEngine.burst(r.left + r.width / 2, r.top + r.height / 2, 18);
    toast(note);
    return;
  }

  const ph = e.target.closest('.el.t-photo');
  if (ph) {
    if (ph.classList.contains('has-real')) {
      openLightbox(ph.dataset.id);
    } else {
      toast('Bingkai kenangan • Masuk mode Edit untuk memasang fotomu sendiri 📸');
    }
  }
});

/* Maze */
function mulberry(a) {
  return () => {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function genMaze(cols, rows, seed) {
  const r = mulberry(seed);
  const R = Array.from({ length: rows }, () => Array(cols).fill(true));
  const D = Array.from({ length: rows }, () => Array(cols).fill(true));
  const vis = Array.from({ length: rows }, () => Array(cols).fill(false));
  const st = [[0, 0]];
  vis[0][0] = true;
  while (st.length) {
    const [x, y] = st[st.length - 1], nb = [];
    if (x < cols - 1 && !vis[y][x + 1]) nb.push([x + 1, y]);
    if (x > 0 && !vis[y][x - 1]) nb.push([x - 1, y]);
    if (y < rows - 1 && !vis[y + 1][x]) nb.push([x, y + 1]);
    if (y > 0 && !vis[y - 1][x]) nb.push([x, y - 1]);
    if (!nb.length) { st.pop(); continue; }
    const [nx, ny] = nb[Math.floor(r() * nb.length)];
    if (nx > x) R[y][x] = false;
    else if (nx < x) R[y][nx] = false;
    else if (ny > y) D[y][x] = false;
    else D[ny][x] = false;
    vis[ny][nx] = true;
    st.push([nx, ny]);
  }
  return { R, D };
}
function drawMaze(n, el) {
  const { cols, rows } = el, g = genMaze(cols, rows, el.seed);
  const m = n._mz = { cols, rows, R: g.R, D: g.D, x: 0, y: 0, trail: [[0, 0]], drag: false };
  let d = 'M1 0H' + cols + 'M0 ' + rows + 'H' + (cols - 1) + 'M0 0V' + rows + 'M' + cols + ' 0V' + rows;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (g.R[y][x] && x < cols - 1) d += 'M' + (x + 1) + ' ' + y + 'V' + (y + 1);
      if (g.D[y][x] && y < rows - 1) d += 'M' + x + ' ' + (y + 1) + 'H' + (x + 1);
    }
  }
  n.innerHTML = '<svg viewBox="0 0 ' + cols + ' ' + rows + '" preserveAspectRatio="none"><polyline class="tr" fill="none" stroke="rgba(255,255,255,.42)" stroke-width=".34" stroke-linecap="round" stroke-linejoin="round" points=""/><path d="' + d + '" fill="none" stroke="' + el.color + '" stroke-width=".16" stroke-linecap="round"/></svg>'
    + '<div class="mg" style="left:' + ((cols - 1) / cols * 100) + '%;top:' + ((rows - 1) / rows * 100) + '%;width:' + (100 / cols) + '%;height:' + (100 / rows) + '%;color:#e5304a"><svg viewBox="0 0 100 100" fill="currentColor" style="width:100%;height:100%">' + SVG.strawberry + '</svg></div>'
    + '<div class="mp"><svg viewBox="0 0 100 100" fill="currentColor" style="width:100%;height:100%">' + SVG.heart + '</svg></div>';
  mazeDraw(n);
  n.addEventListener('pointerdown', e => { if (mode !== 'read') return; m.drag = true; n.setPointerCapture(e.pointerId); mazeMove(n, e); });
  n.addEventListener('pointermove', e => { if (m.drag && mode === 'read') mazeMove(n, e); });
  n.addEventListener('pointerup', () => { m.drag = false; });
  n.addEventListener('pointercancel', () => { m.drag = false; });
}
function mazeDraw(n) {
  const m = n._mz, p = n.querySelector('.mp');
  p.style.width = (80 / m.cols) + '%';
  p.style.height = (80 / m.rows) + '%';
  p.style.left = ((m.x + 0.1) / m.cols * 100) + '%';
  p.style.top = ((m.y + 0.1) / m.rows * 100) + '%';
  n.querySelector('.tr').setAttribute('points', m.trail.map(c => (c[0] + 0.5) + ',' + (c[1] + 0.5)).join(' '));
}
function mazeWin(n) {
  const m = n._mz;
  if (m.x === m.cols - 1 && m.y === m.rows - 1 && !n.classList.contains('won')) {
    n.classList.add('won');
    m.drag = false;
    const r = n.getBoundingClientRect();
    FXEngine.burst(r.left + r.width * 0.85, r.top + r.height * 0.88, 45);
    AudioEngine.playChime();
    $('#mazeModal').hidden = false;
    setTimeout(() => {
      n.classList.remove('won');
      m.x = 0; m.y = 0; m.trail = [[0, 0]];
      mazeDraw(n);
    }, 1500);
  }
}
function mazeMove(n, e) {
  const m = n._mz, r = n.getBoundingClientRect();
  const tx = clamp(Math.floor((e.clientX - r.left) / r.width * m.cols), 0, m.cols - 1);
  const ty = clamp(Math.floor((e.clientY - r.top) / r.height * m.rows), 0, m.rows - 1);
  let g = 80;
  while ((m.x !== tx || m.y !== ty) && g--) {
    const c = [];
    if (m.x < tx && !m.R[m.y][m.x]) c.push([1, 0, tx - m.x]);
    if (m.x > tx && !m.R[m.y][m.x - 1]) c.push([-1, 0, m.x - tx]);
    if (m.y < ty && !m.D[m.y][m.x]) c.push([0, 1, ty - m.y]);
    if (m.y > ty && !m.D[m.y - 1][m.x]) c.push([0, -1, m.y - ty]);
    if (!c.length) break;
    c.sort((a, b) => b[2] - a[2]);
    m.x += c[0][0]; m.y += c[0][1];
    const pv = m.trail[m.trail.length - 2];
    if (pv && pv[0] === m.x && pv[1] === m.y) m.trail.pop();
    else m.trail.push([m.x, m.y]);
  }
  mazeDraw(n);
  mazeWin(n);
}

/* Lightbox */
let lbList = [], lbIdx = 0;
function collectPhotos() {
  const list = [];
  BK.sheets.forEach((s, si) => ['front', 'back'].forEach(side => s[side].els.forEach(el => {
    if (el.type === 'photo' && BK.imgs[el.img]) {
      list.push({ id: el.id, url: BK.imgs[el.img], cap: (window.PHOTO_CAPTIONS && window.PHOTO_CAPTIONS[el.id]) || `Kenangan • Lembar ${si + 1}` });
    }
  })));
  return list;
}
function openLightbox(id) {
  lbList = collectPhotos();
  if (!lbList.length) return;
  lbIdx = Math.max(0, lbList.findIndex(x => x.id === id));
  showLightboxItem();
  $('#lightbox').hidden = false;
}
function showLightboxItem() {
  const item = lbList[lbIdx];
  if (!item) return;
  $('#lbImg').src = item.url;
  $('#lbCap').textContent = `${item.cap} (${lbIdx + 1}/${lbList.length})`;
  $('#lbPrev').disabled = lbList.length <= 1;
  $('#lbNext').disabled = lbList.length <= 1;
}
$('#lbPrev').onclick = () => { lbIdx = (lbIdx - 1 + lbList.length) % lbList.length; showLightboxItem(); };
$('#lbNext').onclick = () => { lbIdx = (lbIdx + 1) % lbList.length; showLightboxItem(); };
$('#lbClose').onclick = () => { $('#lightbox').hidden = true; };
$('#lightbox').onclick = e => { if (e.target === $('#lightbox')) $('#lightbox').hidden = true; };
$('#mazeClose').onclick = () => { $('#mazeModal').hidden = true; };
$('#mazeModal').onclick = e => { if (e.target === $('#mazeModal')) $('#mazeModal').hidden = true; };

/* Navigation, Overlap-Free 3D Flip & Chapters */
const SINGLE_PAGE_NAMES = [
  'Sampul', 'Kalender', 'Surat Cinta', 'Tentang Kamu',
  'Catatan Manis', 'Kamera', 'Labirin Stroberi', 'Buku Catatan',
  'Bunga Untukmu', 'Mosaik Hati', 'Prangko Kenangan', 'Penutup'
];

function renderChapters() {
  const bar = $('#chaptersBar');
  bar.innerHTML = '';
  const chaps = window.BOOK_CHAPTERS || [];
  if (viewMode === 'single') {
    for (let p = 0; p < 2 * N(); p++) {
      const lbl = SINGLE_PAGE_NAMES[p] || `Hal ${p + 1}`;
      bar.append(h('button', {
        type: 'button',
        class: 'chap-btn' + (p === singleIdx ? ' on' : ''),
        onclick: () => goSingle(p)
      }, `${p + 1}. ${lbl}`));
    }
  } else {
    for (let i = 0; i <= N(); i++) {
      const meta = chaps[i] || { label: `Halaman ${i + 1}`, icon: '📄' };
      bar.append(h('button', {
        type: 'button',
        class: 'chap-btn' + (i === BK.pos ? ' on' : ''),
        onclick: () => go(i)
      }, `${meta.icon} ${meta.label}`));
    }
  }
}

function dotsUI() {
  const d = $('#dots');
  d.innerHTML = '';
  if (viewMode === 'single') {
    for (let p = 0; p < 2 * N(); p++) {
      d.append(h('button', { type: 'button', 'aria-label': 'Halaman ' + (p + 1), class: p === singleIdx ? 'on' : '', onclick: () => goSingle(p) }));
    }
    $('#prev').disabled = singleIdx === 0;
    $('#next').disabled = singleIdx === 2 * N() - 1;
    $('#pageLabel').textContent = `${singleIdx + 1}/${2 * N()} • ${SINGLE_PAGE_NAMES[singleIdx] || 'Halaman'}`;
  } else {
    for (let i = 0; i <= N(); i++) {
      d.append(h('button', { type: 'button', 'aria-label': 'Tampilan ' + (i + 1), class: i === BK.pos ? 'on' : '', onclick: () => go(i) }));
    }
    $('#prev').disabled = BK.pos === 0;
    $('#next').disabled = BK.pos === N();
    const ch = (window.BOOK_CHAPTERS || [])[BK.pos];
    $('#pageLabel').textContent = ch ? `${ch.icon} ${ch.label}` : `Halaman ${BK.pos + 1}/${N() + 1}`;
  }
  renderChapters();
}

function clearFlipTimers() {
  flipTimers.forEach(t => clearTimeout(t));
  flipTimers = [];
}

function flipToSpread(n) {
  n = clamp(n, 0, N());
  clearFlipTimers();
  const old = BK.pos;
  BK.pos = n;
  const leaves = [...book.querySelectorAll('.leaf')];
  const total = N();

  if (old !== n) {
    AudioEngine.playFlip();
    const lo = Math.min(old, n), hi = Math.max(old, n), order = [];
    for (let i = lo; i < hi; i++) order.push(i);
    if (n < old) order.reverse();

    leaves.forEach(l => l.classList.remove('is-buried'));

    order.forEach((i, j) => {
      const delay = j * 85;
      const forward = n > old;
      const tStart = setTimeout(() => {
        // Keep departure stack order strictly preserved before 90 deg midpoint
        leaves[i].style.zIndex = forward ? (200 + (total - i)) : (200 + i);
        leaves[i].classList.toggle('flipped', forward);
      }, delay);
      const tMid = setTimeout(() => {
        // Switch zIndex at 90 deg midpoint so arriving leaf always lands cleanly on top
        leaves[i].style.zIndex = forward ? (200 + i) : (200 + (total - i));
      }, delay + 360);
      flipTimers.push(tStart, tMid);
    });

    const tDone = setTimeout(applyPos, order.length * 85 + 900);
    flipTimers.push(tDone);
  }
  updateShiftTransform();
}

function go(n, fromAuto = false) {
  n = clamp(n, 0, N());
  if (n === BK.pos && viewMode === 'spread') return;
  if (!fromAuto && autoPlayTimer) stopAutoPlay();
  endEditing();
  select(null);
  singleIdx = clamp(n === N() ? 2 * N() - 1 : n * 2, 0, 2 * N() - 1);
  flipToSpread(n);
  defaultActive();
  dotsUI();
  renderCtx();
  try { history.replaceState(null, '', '#p=' + BK.pos); } catch (e) {}
}

function goSingle(p, fromAuto = false) {
  p = clamp(p, 0, 2 * N() - 1);
  if (p === singleIdx && viewMode === 'single') return;
  if (!fromAuto && autoPlayTimer) stopAutoPlay();
  endEditing();
  select(null);
  singleIdx = p;
  const targetSpread = Math.ceil(p / 2);
  if (targetSpread !== BK.pos) {
    flipToSpread(targetSpread);
  } else {
    AudioEngine.playFlip();
    updateShiftTransform();
  }
  defaultActive();
  dotsUI();
  renderCtx();
}

$('#prev').onclick = () => viewMode === 'single' ? goSingle(singleIdx - 1) : go(BK.pos - 1);
$('#next').onclick = () => viewMode === 'single' ? goSingle(singleIdx + 1) : go(BK.pos + 1);

/* View Mode (1-Page vs 2-Page) */
function applyViewMode(saveChoice = true) {
  const single = viewMode === 'single';
  document.body.classList.toggle('view-single', single);
  $('#btnView').textContent = single ? '🕮 1 Hal' : '🕮 2 Hal';
  $('#btnView').classList.toggle('on', single);
  if (single) {
    singleIdx = clamp(BK.pos === N() ? 2 * N() - 1 : BK.pos * 2, 0, 2 * N() - 1);
  }
  if (saveChoice) savePref('view_mode', viewMode);
  applyPos();
  defaultActive();
  dotsUI();
  renderCtx();
  fit();
}

$('#btnView').onclick = () => {
  viewMode = viewMode === 'single' ? 'spread' : 'single';
  applyViewMode(true);
  toast(viewMode === 'single' ? 'Mode Fokus 1 Halaman (lebih besar & jelas)' : 'Mode 2 Halaman Terbuka');
};

/* Top Bar Actions */
$('#btnChapters').onclick = () => {
  const bar = $('#chaptersBar');
  const show = bar.hidden;
  bar.hidden = !show;
  $('#btnChapters').classList.toggle('on', show);
  setTimeout(fit, 20);
};

$('#btnMusic').onclick = () => {
  const bar = $('#musicBar');
  if (bar.hidden) {
    bar.hidden = false;
    if (!AudioEngine.isPlaying()) AudioEngine.togglePlay();
  } else {
    bar.hidden = true;
  }
  setTimeout(fit, 20);
};
$('#mPlay').onclick = () => AudioEngine.togglePlay();
$('#mVol').oninput = e => AudioEngine.setVolume(e.target.value / 100);
$('#mLoop').onclick = () => AudioEngine.toggleLoop();
$('#mAdd').onclick = () => { $('#musicFile').value = ''; $('#musicFile').click(); };
$('#musicFile').onchange = async () => {
  const f = $('#musicFile').files[0];
  if (f) await AudioEngine.setCustomFile(f);
};
$('#mReset').onclick = () => AudioEngine.resetToDefault();
$('#mClose').onclick = () => { $('#musicBar').hidden = true; setTimeout(fit, 20); };

function stopAutoPlay() {
  clearInterval(autoPlayTimer);
  autoPlayTimer = null;
  $('#btnAuto').classList.remove('on');
  $('#btnAuto').textContent = '▶ Putar';
}
$('#btnAuto').onclick = () => {
  if (autoPlayTimer) {
    stopAutoPlay();
  } else {
    $('#btnAuto').classList.add('on');
    $('#btnAuto').textContent = '⏸ Jeda';
    toast('Mode Putar Otomatis aktif');
    autoPlayTimer = setInterval(() => {
      if (viewMode === 'single') {
        goSingle(singleIdx >= 2 * N() - 1 ? 0 : singleIdx + 1, true);
      } else {
        go(BK.pos >= N() ? 0 : BK.pos + 1, true);
      }
    }, 4800);
  }
};
$('#btnLove').onclick = e => {
  const r = e.currentTarget.getBoundingClientRect();
  FXEngine.burst(r.left + r.width / 2, r.bottom + 20, 32);
  FXEngine.burst(window.innerWidth / 2, window.innerHeight * 0.45, 24);
  AudioEngine.playChime();
  toast('Penuh cinta untuk dinda ♥');
};
$('#btnTheme').onclick = () => {
  const night = document.body.classList.toggle('theme-night');
  $('#btnTheme').textContent = night ? '☀' : '🌙';
  savePref('theme_night', night);
  toast(night ? 'Suasana meja malam hari' : 'Suasana meja terang');
};

/* Read-mode tap + swipe */
let sw0 = null;
viewport.addEventListener('pointerdown', e => {
  if (mode !== 'read') return;
  sw0 = { x: e.clientX, y: e.clientY, live: !!e.target.closest('.maze,.cal,.el.is-pill,.el.t-photo') };
});
window.addEventListener('pointerup', e => {
  if (!sw0) return;
  const s = sw0;
  sw0 = null;
  if (mode !== 'read' || s.live) return;
  const dx = e.clientX - s.x, dy = e.clientY - s.y;
  if (Math.abs(dx) > 45 && Math.abs(dy) < 90) {
    if (viewMode === 'single') goSingle(singleIdx + (dx < 0 ? 1 : -1));
    else go(BK.pos + (dx < 0 ? 1 : -1));
    return;
  }
  if (Math.hypot(dx, dy) < 8) {
    const r = viewport.getBoundingClientRect(), mid = r.left + r.width / 2;
    if (viewMode === 'single') {
      goSingle(singleIdx === 0 ? 1 : singleIdx + (e.clientX > mid ? 1 : -1));
    } else {
      const br = book.getBoundingClientRect(), bmid = br.left + br.width / 2;
      go(BK.pos === 0 ? 1 : BK.pos === N() ? N() - 1 : BK.pos + (e.clientX > bmid ? 1 : -1));
    }
  }
});

/* Layout scale */
function fit() {
  const r = viewport.getBoundingClientRect();
  const availW = Math.max(200, Math.min(r.width, window.innerWidth - 16));
  const availH = Math.max(200, r.height);
  const baseW = viewMode === 'single' ? 464 : 855;
  const baseH = viewMode === 'single' ? 660 : 645;
  scale = Math.max(0.2, Math.min(availW / baseW, availH / baseH));
  stage.style.transform = 'scale(' + scale + ')';
  stage.style.setProperty('--inv', 1 / scale);
}
new ResizeObserver(fit).observe(viewport);

/* Selection + Dragging (Edit mode) */
function select(id, keep) {
  if ((curId && curId !== id) || !id) {
    const o = curId && nodeOf(curId);
    if (o) { o.classList.remove('sel'); o.querySelectorAll('.h').forEach(x => x.remove()); }
  }
  curId = id;
  if (id) {
    const n = nodeOf(id);
    if (n && !n.classList.contains('sel')) {
      n.classList.add('sel');
      n.append(h('div', { class: 'h rot', 'data-h': 'rotate' }), h('div', { class: 'h br', 'data-h': 'resize' }));
    }
  }
  if (!keep) renderCtx();
}
function refreshEl(id) {
  const f = findEl(id), old = nodeOf(id);
  if (!f || !old) return;
  const nn = nodeFor(f.el);
  old.replaceWith(nn);
  if (curId === id) { curId = null; select(id, true); }
}
book.addEventListener('pointerdown', e => {
  if (mode !== 'edit') return;
  const face = e.target.closest('.face');
  if (!face) return;
  active = { i: +face.dataset.i, side: face.dataset.side };
  markActive();
  const n = e.target.closest('.el');
  if (!n) { endEditing(); select(null); return; }
  if (e.target.closest('.t.ed')) return;
  endEditing();
  const id = n.dataset.id, was = curId === id;
  select(id);
  const hd = e.target.closest('.h');
  startDrag(e, findEl(id).el, nodeOf(id), hd ? hd.dataset.h : 'move', was);
});
function startDrag(e, el, n, kind, was) {
  e.preventDefault();
  const sx = e.clientX, sy = e.clientY, o = { x: el.x, y: el.y, w: el.w, h: el.h || n.offsetHeight, rot: el.rot || 0 };
  const r = n.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  let moved = false;
  const mv = ev => {
    const dx = (ev.clientX - sx) / scale, dy = (ev.clientY - sy) / scale;
    if (!moved) { if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 4) return; moved = true; pushUndo(); }
    if (kind === 'move') { el.x = o.x + dx; el.y = o.y + dy; }
    else if (kind === 'resize') {
      const a = o.rot * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), lx = dx * c + dy * s, ly = -dx * s + dy * c;
      const nw = Math.max(24, o.w + lx), auto = AUTOH.includes(el.type), nh = auto ? o.h : Math.max(24, o.h + ly);
      const dw = nw - o.w, dh = nh - o.h, ncx = o.x + o.w / 2 + (dw / 2) * c - (dh / 2) * s, ncy = o.y + o.h / 2 + (dw / 2) * s + (dh / 2) * c;
      el.w = nw; if (!auto) el.h = nh; el.x = ncx - nw / 2; el.y = ncy - (auto ? o.h : nh) / 2;
      if (el.type === 'calendar') n.style.fontSize = (el.w / 22) + 'px';
    } else {
      let g = Math.atan2(ev.clientY - cy, ev.clientX - cx) * 180 / Math.PI + 90;
      g = Math.round(g);
      if (Math.abs(g % 15) < 4) g = Math.round(g / 15) * 15;
      el.rot = ((g + 180) % 360 + 360) % 360 - 180;
    }
    place(n, el);
  };
  const up = () => {
    window.removeEventListener('pointermove', mv);
    window.removeEventListener('pointerup', up);
    window.removeEventListener('pointercancel', up);
    if (moved) save();
    else if (was && kind === 'move') {
      if (el.type === 'text') startEdit(el.id);
      else if (el.type === 'photo') pickPhoto(el.id);
    }
  };
  window.addEventListener('pointermove', mv);
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', up);
}

/* Text editing */
let editing = null;
function startEdit(id) {
  const n = nodeOf(id), t = n && n.querySelector('.t');
  if (!t) return;
  const f = findEl(id), before = f.el.text;
  pushUndo();
  t.contentEditable = 'true';
  t.classList.add('ed');
  t.focus();
  const rg = document.createRange();
  rg.selectNodeContents(t);
  const s = getSelection();
  s.removeAllRanges();
  s.addRange(rg);
  const paste = ev => {
    ev.preventDefault();
    document.execCommand('insertText', false, (ev.clipboardData || window.clipboardData).getData('text/plain'));
  };
  const done = () => {
    t.removeEventListener('paste', paste);
    t.contentEditable = 'false';
    t.classList.remove('ed');
    f.el.text = t.innerText.replace(/\n$/, '');
    editing = null;
    if (f.el.text === before) undoStack.pop();
    else save();
    undoBtns();
  };
  t.addEventListener('paste', paste);
  t.addEventListener('blur', done, { once: true });
  editing = () => t.blur();
}
function endEditing() { if (editing) editing(); }

/* Photos */
const fileIn = $('#file');
let pickFor = null;
function pickPhoto(id) { pickFor = id; fileIn.value = ''; fileIn.click(); }
function shrink(file) {
  return new Promise((res, rej) => {
    const u = URL.createObjectURL(file), im = new Image();
    im.onload = () => {
      const r = Math.min(1, 1100 / Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = Math.round(im.width * r);
      c.height = Math.round(im.height * r);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u);
      res(file.type === 'image/png' ? c.toDataURL('image/webp', 0.9) : c.toDataURL('image/jpeg', 0.85));
    };
    im.onerror = rej;
    im.src = u;
  });
}
fileIn.onchange = async () => {
  const f = fileIn.files[0];
  if (!f || !pickFor) return;
  try {
    const url = await shrink(f);
    pushUndo();
    const key = 'i' + uid();
    BK.imgs[key] = url;
    findEl(pickFor).el.img = key;
    refreshEl(pickFor);
    save();
    toast('Foto berhasil disimpan otomatis!');
  } catch (e) {
    toast('Foto tidak bisa dibuka. Coba file lain.');
  }
};

/* Adding + Editing elements */
function autoColor() { const p = pageOf(); return p && lum(p.bg) > 0.55 ? WINE : CREAM; }
function addEl(el) {
  const p = pageOf();
  if (!p) return;
  pushUndo();
  el.x = clamp((W - el.w) / 2 + (Math.random() * 40 - 20), 0, W - 30);
  el.y = clamp((HH - (el.h || 60)) / 2 + (Math.random() * 40 - 20), 0, HH - 30);
  p.els.push(el);
  const f = faceOf(active.i, active.side);
  f.append(nodeFor(el));
  select(el.id);
  save();
}
function mutate(fn, rerenderCtx = true) {
  const f = findEl(curId);
  if (!f) return;
  pushUndo();
  fn(f.el);
  refreshEl(curId);
  save();
  if (rerenderCtx) renderCtx();
}
function reorder(dir) {
  const f = findEl(curId);
  if (!f) return;
  const a = f.page.els, i = a.indexOf(f.el), j = clamp(i + dir, 0, a.length - 1);
  if (i === j) return;
  pushUndo();
  a.splice(i, 1);
  a.splice(j, 0, f.el);
  renderFaceEls(f.i, f.side);
  save();
}
function dup() {
  const f = findEl(curId);
  if (!f) return;
  pushUndo();
  const c = JSON.parse(JSON.stringify(f.el));
  c.id = uid();
  c.x += 18;
  c.y += 18;
  f.page.els.push(c);
  faceOf(f.i, f.side).append(nodeFor(c));
  select(c.id);
  save();
}
function del() {
  const f = findEl(curId);
  if (!f) return;
  pushUndo();
  f.page.els.splice(f.page.els.indexOf(f.el), 1);
  const n = nodeOf(curId);
  if (n) n.remove();
  curId = null;
  renderCtx();
  save();
}
function addSheet() {
  pushUndo();
  const i = clamp(BK.pos, 1, N() - 1);
  const mk = () => pg('#4a0b13', 'paper', [T(60, 250, 280, 'Halaman baru', { font: 'script', size: 44 })]);
  BK.sheets.splice(i, 0, { front: mk(), back: mk() });
  BK.pos = i;
  singleIdx = i * 2;
  active = { i, side: 'front' };
  renderBook(true);
  renderCtx();
  save();
  toast('Lembar baru ditambahkan');
}
function delSheet() {
  if (N() <= 2) { toast('Buku harus punya minimal 2 lembar'); return; }
  pushUndo();
  const i = active.i;
  BK.sheets.splice(i, 1);
  if (BK.pos > i) BK.pos--;
  BK.pos = clamp(BK.pos, 0, N());
  singleIdx = clamp(singleIdx, 0, 2 * N() - 1);
  curId = null;
  defaultActive();
  renderBook(true);
  renderCtx();
  save();
  toast('Lembar dihapus');
}
function switchActiveSide() {
  if (BK.pos === 0 || BK.pos === N()) return;
  if (active.side === 'front') {
    active = { i: BK.pos - 1, side: 'back' };
  } else {
    active = { i: BK.pos, side: 'front' };
  }
  markActive();
  renderCtx();
}
function setMode(m) {
  endEditing();
  select(null);
  if (m === 'edit' && autoPlayTimer) stopAutoPlay();
  mode = m;
  const ed = m === 'edit';
  document.body.classList.toggle('editing', ed);
  $('#mRead').setAttribute('aria-pressed', !ed);
  $('#mEdit').setAttribute('aria-pressed', ed);
  $('#dock').hidden = !ed;
  $('#hint').hidden = ed;
  $('#save').hidden = !ed;
  $('#undo').hidden = !ed;
  $('#redo').hidden = !ed;
  $('#btnAuto').hidden = ed;
  $('#btnLove').hidden = ed;
  if (ed) { defaultActive(); renderTools(); }
  renderCtx();
  setTimeout(fit, 0);
}
$('#mRead').onclick = () => setMode('read');
$('#mEdit').onclick = () => setMode('edit');
$('#undo').onclick = undo;
$('#redo').onclick = redo;

/* Dock */
const btn = (l, fn, c = '') => h('button', { class: 'b ' + c, type: 'button', onclick: fn }, l);
const sws = (cols, cur, fn) => h('div', { class: 'sws' }, ...cols.map(c => h('button', { class: 'sw' + (c === cur ? ' on' : ''), type: 'button', style: 'background:' + c, 'aria-label': 'Warna ' + c, onclick: () => fn(c) })));
const sel = (opts, cur, fn) => {
  const s = h('select', {}, ...Object.entries(opts).map(([k, v]) => {
    const o = h('option', { value: k }, v);
    if (k === cur) o.selected = true;
    return o;
  }));
  s.onchange = () => fn(s.value);
  return s;
};
let trayKind = null, resetT = null;
function renderTools() {
  const t = $('#tools');
  t.innerHTML = '';
  t.append(
    btn('+ Teks', () => addEl(T(0, 0, 240, 'Ketik di sini', { font: 'serif', size: 24, color: autoColor() }))),
    btn('+ Foto', () => { addEl(P(0, 0, 150, 180, 'polaroid')); pickPhoto(curId); }),
    btn('+ Stiker', () => { trayKind = trayKind === 'st' ? null : 'st'; renderTray(); }, trayKind === 'st' ? 'on' : ''),
    btn('+ Bentuk', () => { trayKind = trayKind === 'sh' ? null : 'sh'; renderTray(); }, trayKind === 'sh' ? 'on' : ''),
    btn('+ Lembar', addSheet),
    btn('Cadangan .json', exportJSON),
    btn('Pulihkan', importJSON),
    btn('Atur ulang', function () {
      if (this.dataset.arm) {
        clearTimeout(resetT);
        pushUndo();
        BK.sheets = cloneDefaults();
        BK.imgs = cloneDefaultImgs();
        curId = null;
        renderBook(true);
        defaultActive();
        renderCtx();
        save();
        toast('Buku dikembalikan ke awal');
      } else {
        this.dataset.arm = 1;
        this.textContent = 'Yakin? Klik lagi';
        resetT = setTimeout(renderTools, 3000);
      }
    }, 'danger')
  );
  renderTray();
}
function renderTray() {
  const t = $('#tray');
  t.innerHTML = '';
  if (trayKind === 'st') {
    Object.entries(STICKERS).forEach(([k, n]) => t.append(h('button', {
      class: 'st', type: 'button', 'aria-label': n, title: n,
      html: '<svg viewBox="0 0 100 100" fill="currentColor">' + SVG[k] + '</svg>',
      onclick: () => addEl(ST(k, 0, 0, 80, { color: autoColor() }))
    })));
  }
  if (trayKind === 'sh') {
    Object.entries(SHAPES).forEach(([k, n]) => t.append(btn(n, () => {
      const [w, hh] = SZ[k];
      if (k === 'calendar') {
        const d = new Date();
        addEl(CAL(0, 0, w, { y2: d.getFullYear(), m: d.getMonth(), mark: null, color: autoColor() }));
      } else if (k === 'maze') {
        addEl(MZ(0, 0, { seed: Math.floor(Math.random() * 9999), color: lum(pageOf().bg) > 0.55 ? WINE : '#ffb3c7' }));
      } else {
        addEl(SH(k, 0, 0, w, hh, { color: k === 'tape' ? '#e7a6a0' : autoColor() }));
      }
    })));
  }
  document.querySelectorAll('#tools .b').forEach(b => {
    if (/Stiker/.test(b.textContent)) b.classList.toggle('on', trayKind === 'st');
    if (/Bentuk/.test(b.textContent)) b.classList.toggle('on', trayKind === 'sh');
  });
}
function renderCtx() {
  const c = $('#ctx');
  c.innerHTML = '';
  if (mode !== 'edit') return;
  const f = curId && findEl(curId);
  if (!f) {
    const p = pageOf();
    if (!p) return;
    c.append(
      h('span', { class: 'lbl' }, 'Halaman ' + (active.side === 'front' ? 'kanan' : 'kiri') + ' lembar ' + (active.i + 1)),
      ...(BK.pos > 0 && BK.pos < N() && viewMode === 'spread' ? [btn(active.side === 'front' ? '⇄ Edit Kiri' : '⇄ Edit Kanan', switchActiveSide)] : []),
      sws(BGS, p.bg, v => { pushUndo(); p.bg = v; styleFace(faceOf(active.i, active.side), p); save(); renderCtx(); }),
      sel(PATNAMES, p.pat, v => { pushUndo(); p.pat = v; styleFace(faceOf(active.i, active.side), p); save(); }),
      btn('Hapus lembar', delSheet, 'danger')
    );
    return;
  }
  const el = f.el;
  if (el.type === 'text') {
    c.append(
      btn('Edit teks', () => startEdit(el.id), 'pri'),
      sel(Object.fromEntries(Object.entries(FONTS).map(([k, v]) => [k, v.n])), el.font, v => mutate(e => e.font = v)),
      btn('A−', () => mutate(e => e.size = Math.max(8, Math.round(e.size * 0.9 * 10) / 10))),
      btn('A+', () => mutate(e => e.size = Math.round(e.size * 1.1 * 10) / 10)),
      btn('B', () => mutate(e => e.bold = !e.bold), el.bold ? 'on' : ''),
      btn('I', () => mutate(e => e.it = !e.it), el.it ? 'on' : ''),
      btn('Kiri', () => mutate(e => e.align = 'left'), el.align === 'left' ? 'on' : ''),
      btn('Tengah', () => mutate(e => e.align = 'center'), el.align === 'center' ? 'on' : ''),
      btn('Kanan', () => mutate(e => e.align = 'right'), el.align === 'right' ? 'on' : ''),
      sws(COLORS, el.color, v => mutate(e => e.color = v)),
      btn('Label', () => mutate(e => e.bg = e.bg ? null : (lum(e.color) > 0.5 ? '#4a0b13' : '#ffffff')), el.bg ? 'on' : '')
    );
  } else if (el.type === 'photo') {
    c.append(
      btn('Ganti foto', () => pickPhoto(el.id), 'pri'),
      sel({ polaroid: 'Polaroid', stamp: 'Perangko', plain: 'Polos', round: 'Bulat', heart: 'Hati', camera: 'Kamera', cutout: 'Tanpa bingkai (PNG)' }, el.frame, v => mutate(e => e.frame = v))
    );
  } else if (el.type === 'sticker') {
    c.append(sws(COLORS.concat(['#b3131f', '#e5304a']), el.color, v => mutate(e => e.color = v)));
  } else if (el.type === 'shape') {
    c.append(sws(COLORS.concat(['#c9a898', '#7d2a14']), el.color, v => mutate(e => e.color = v)));
  } else if (el.type === 'calendar') {
    c.append(
      btn('Bulan −', () => mutate(e => { e.m--; if (e.m < 0) { e.m = 11; e.y2--; } })),
      btn('Bulan +', () => mutate(e => { e.m++; if (e.m > 11) { e.m = 0; e.y2++; } })),
      h('span', { class: 'lbl' }, 'Tandai tanggal'),
      (() => {
        const i = h('input', { type: 'number', min: 1, max: 31, id: 'markDay', 'aria-label': 'Tanggal yang ditandai' });
        const mm = (el.mark || '').split('-');
        if (mm[0] == el.y2 && mm[1] == el.m) i.value = mm[2];
        i.onchange = () => mutate(e => { const d = parseInt(i.value); e.mark = d >= 1 && d <= 31 ? e.y2 + '-' + e.m + '-' + d : null; }, false);
        return i;
      })(),
      sws(COLORS, el.color, v => mutate(e => e.color = v))
    );
  } else if (el.type === 'maze') {
    c.append(btn('Labirin baru', () => mutate(e => e.seed = Math.floor(Math.random() * 9999)), 'pri'), sws(COLORS, el.color, v => mutate(e => e.color = v)));
  }
  c.append(btn('Gandakan', dup), btn('Naik', () => reorder(1)), btn('Turun', () => reorder(-1)), btn('Hapus', del, 'danger'));
}

/* Keyboard */
window.addEventListener('keydown', e => {
  const tg = e.target;
  if (tg.closest && tg.closest('input,select,textarea,[contenteditable="true"]')) return;
  if (e.key === 'Escape') {
    if (!$('#lightbox').hidden) { $('#lightbox').hidden = true; return; }
    if (!$('#mazeModal').hidden) { $('#mazeModal').hidden = true; return; }
  }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
    e.preventDefault();
    e.shiftKey ? redo() : undo();
    return;
  }
  if (mode === 'edit' && curId) {
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); del(); return; }
    if (e.key === 'Escape') { select(null); return; }
    const st = e.shiftKey ? 10 : 2, m = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[e.key];
    if (m) {
      e.preventDefault();
      const f = findEl(curId);
      f.el.x += m[0]; f.el.y += m[1];
      place(nodeOf(curId), f.el);
      save();
      return;
    }
  }
  if (e.key === 'ArrowRight') viewMode === 'single' ? goSingle(singleIdx + 1) : go(BK.pos + 1);
  if (e.key === 'ArrowLeft') viewMode === 'single' ? goSingle(singleIdx - 1) : go(BK.pos - 1);
});

/* Start */
(() => {
  const savedNight = loadPref('theme_night', false);
  if (savedNight) {
    document.body.classList.add('theme-night');
    $('#btnTheme').textContent = '☀';
  }
  const savedView = loadPref('view_mode', null);
  if (savedView === 'single' || savedView === 'spread') viewMode = savedView;

  fit();
  undoBtns();
  const ok = x => x && x.v === 2 && Array.isArray(x.sheets) && x.sheets.length >= 2;
  if (ok(window.__SAVED)) {
    BK.sheets = window.__SAVED.sheets;
    BK.imgs = Object.assign(cloneDefaultImgs(), window.__SAVED.imgs || {});
  }
  const hm = location.hash.match(/p=(\d+)/);
  if (hm) {
    BK.pos = clamp(parseInt(hm[1], 10), 0, N());
    singleIdx = clamp(BK.pos === N() ? 2 * N() - 1 : BK.pos * 2, 0, 2 * N() - 1);
  }
  renderBook(true);
  applyViewMode(false);
  requestAnimationFrame(fit);

  idbGet('state').then(s => {
    if (ok(s)) {
      BK.sheets = s.sheets;
      BK.imgs = Object.assign(cloneDefaultImgs(), s.imgs || {});
      renderBook(true);
      defaultActive();
      renderCtx();
    }
  });
  AudioEngine.init();
})();

/* Save / Backup */
async function resolveImgDataURL(url) {
  if (!url || url.startsWith('data:')) return url;
  return new Promise(res => {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => {
      const c = document.createElement('canvas');
      c.width = im.naturalWidth;
      c.height = im.naturalHeight;
      c.getContext('2d').drawImage(im, 0, 0);
      try { res(c.toDataURL('image/jpeg', 0.88)); } catch (e) { res(url); }
    };
    im.onerror = () => res(url);
    im.src = url;
  });
}

async function stateJSON(embedAssets = false) {
  const used = {};
  for (const s of BK.sheets) {
    for (const k of ['front', 'back']) {
      for (const el of s[k].els) {
        if (el.img && BK.imgs[el.img]) {
          used[el.img] = embedAssets ? await resolveImgDataURL(BK.imgs[el.img]) : BK.imgs[el.img];
        }
      }
    }
  }
  const out = { v: 2, sheets: BK.sheets, imgs: used };
  if (embedAssets) {
    const mus = await AudioEngine.exportData();
    if (mus) out.music = mus;
  }
  return JSON.stringify(out);
}

async function saveFile(name, text, mime) {
  try {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: mime }));
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    toast('File ' + name + ' berhasil diunduh');
  } catch (e) {
    toast('Penyimpanan file tidak tersedia di browser ini');
  }
}

async function exportJSON() {
  endEditing();
  saveFile('buku-kenangan-cadangan.json', await stateJSON(true), 'application/json');
}

function readInlineStylesFallback() {
  const parts = [];
  for (const sheet of document.styleSheets) {
    try {
      for (const rule of sheet.cssRules) parts.push(rule.cssText);
    } catch (e) {}
  }
  return parts.join('\n');
}

async function exportHTML() {
  endEditing();
  toast('Menyiapkan file buku-kenangan.html...');
  let css = '';
  try {
    const res = await fetch('styles.css');
    if (res.ok) css = await res.text();
  } catch (e) {}
  if (!css) css = readInlineStylesFallback();

  let jsData = '', jsApp = '';
  try {
    const [r1, r2] = await Promise.all([fetch('book-data.js'), fetch('app.js')]);
    if (r1.ok) jsData = await r1.text();
    if (r2.ok) jsApp = await r2.text();
  } catch (e) {}

  if (!jsData || !jsApp) {
    // Fallback when opened via file:// where fetch is blocked by browser CORS
    await persist();
    await exportJSON();
    toast('Perubahan tersimpan otomatis di browser + cadangan .json diunduh!');
    return;
  }

  const parsed = JSON.parse(await stateJSON(true));
  const mus = parsed.music;
  delete parsed.music;
  const data = JSON.stringify(parsed).replace(/</g, '\\u003c');
  const musScript = mus ? `window.__SAVED_MUSIC=${JSON.stringify(mus).replace(/</g, '\\u003c')};` : '';
  const fl = document.querySelector('link[href*="fonts.googleapis.com/css2"]');
  const bodyClone = document.body.cloneNode(true);
  bodyClone.classList.remove('editing');
  bodyClone.querySelectorAll('script').forEach(s => s.remove());
  const htmlOut = '<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Buku Kenangan</title>'
    + (fl ? `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="${fl.href}" rel="stylesheet">` : '')
    + `<style>${css}</style></head><body>${bodyClone.innerHTML}`
    + `<script>window.__SAVED=${data};${musScript}<\/script>`
    + `<script>${jsData}<\/script>`
    + `<script>${jsApp}<\/script>`
    + '</body></html>';
  saveFile('buku-kenangan.html', htmlOut, 'text/html');
}

function importJSON() {
  const i = document.createElement('input');
  i.type = 'file';
  i.accept = '.json,application/json';
  i.onchange = async () => {
    const f = i.files[0];
    if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (!Array.isArray(d.sheets) || d.sheets.length < 2) throw 0;
      pushUndo();
      BK.sheets = d.sheets;
      BK.imgs = Object.assign(cloneDefaultImgs(), d.imgs || {});
      if (d.music && d.music.dataUrl) {
        await idbPut('custom_music', d.music);
        window.__SAVED_MUSIC = d.music;
        await AudioEngine.init();
      }
      BK.pos = 0;
      singleIdx = 0;
      curId = null;
      renderBook(true);
      defaultActive();
      renderCtx();
      save();
      toast('Cadangan berhasil dipulihkan');
    } catch (e) {
      toast('File cadangan tidak valid');
    }
  };
  i.click();
}
$('#save').onclick = exportHTML;
