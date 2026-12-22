/* Bespoke Memory Book data, preserved user assets, decorative art, and chapters */

window.BOOK_CHAPTERS = [
  { pos: 0, label: 'Sampul', icon: '📖' },
  { pos: 1, label: 'Tanggal & Surat', icon: '💌' },
  { pos: 2, label: 'Tentang Kamu', icon: '✨' },
  { pos: 3, label: 'Kamera & Labirin', icon: '🍓' },
  { pos: 4, label: 'Catatan & Bunga', icon: '🌷' },
  { pos: 5, label: 'Mosaik Hati', icon: '💖' },
  { pos: 6, label: 'Penutup', icon: '🎀' }
];

window.BADGE_NOTES = {
  'memories': 'Setiap momen kecil bareng kamu selalu jadi kenangan paling berharga.',
  'The Safe Place': 'Tempat paling tenang untuk pulang setelah hari yang panjang.',
  'Act of Service': 'Perhatian kecil yang selalu berhasil bikin hati hangat.',
  'Good Listener': 'Selalu sabar dengerin semua cerita, dari yang penting sampai yang random.'
};

window.PHOTO_CAPTIONS = {
  'linal3k': 'Memory Book — Momen Kebersamaan',
  'n6ywc0h': 'Today a Reader, Tomorrow a Leader — Kenangan Seru'
};

window.ART_PRESETS = {
  polaroid: {
    bg: 'linear-gradient(145deg, #f3d5cc, #d99f98)',
    cap: 'Warm Memory',
    svg: '<circle cx="50" cy="44" r="22" fill="#fffaf4" opacity=".9"/><path d="M24 84c4-18 16-26 26-26s22 8 26 26" fill="#fffaf4" opacity=".75"/><path d="M68 22l4 9 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1z" fill="#b3131f" opacity=".8"/>'
  },
  cat: {
    bg: 'linear-gradient(145deg, #f6dfd7, #e0b4a9)',
    cap: 'Meow ~',
    svg: '<path d="M26 42L22 20l18 11c6-2 14-2 20 0l18-11-4 22c5 6 7 14 7 22 0 18-14 26-31 26S19 82 19 64c0-8 2-16 7-22z" fill="#4a0b13" opacity=".88"/><circle cx="38" cy="56" r="4" fill="#fff"/><circle cx="62" cy="56" r="4" fill="#fff"/><path d="M46 64h8l-4 5z" fill="#ff9db6"/><path d="M14 58h14M14 66h14M72 58h14M72 66h14" stroke="#4a0b13" stroke-width="2.5" stroke-linecap="round"/>'
  },
  music: {
    bg: 'linear-gradient(145deg, #ebd2cb, #c98d8b)',
    cap: 'Playlist',
    svg: '<path d="M22 60V48a28 28 0 0 1 56 0v12" fill="none" stroke="#4a0b13" stroke-width="7" stroke-linecap="round"/><rect x="14" y="54" width="14" height="24" rx="6" fill="#4a0b13"/><rect x="72" y="54" width="14" height="24" rx="6" fill="#4a0b13"/><path d="M44 68V44l18-4v22" fill="none" stroke="#b3131f" stroke-width="3.5" stroke-linecap="round"/><circle cx="40" cy="68" r="5" fill="#b3131f"/><circle cx="58" cy="64" r="5" fill="#b3131f"/>'
  },
  melter: {
    bg: 'linear-gradient(145deg, #ffd6e0, #e38c9e)',
    cap: 'Favorite Smile',
    svg: '<path d="M50 86C24 66 10 50 10 34c0-13 10-22 22-22 8 0 14 4 18 10 4-6 10-10 18-10 12 0 22 9 22 22 0 16-14 32-40 52z" fill="#b3131f"/><path d="M35 30c3-4 8-5 12-3" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M74 16l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff"/>'
  },
  camera: {
    bg: 'linear-gradient(145deg, #3c181e, #6b2d36)',
    cap: 'Click • Memory',
    svg: '<rect x="14" y="30" width="72" height="48" rx="10" fill="#f7e8d6" opacity=".92"/><rect x="34" y="20" width="20" height="12" rx="4" fill="#f7e8d6"/><circle cx="50" cy="54" r="16" fill="#4a0b13"/><circle cx="50" cy="54" r="9" fill="#ff9db6"/><circle cx="72" cy="40" r="3.5" fill="#b3131f"/>'
  },
  stamp1: {
    bg: 'linear-gradient(145deg, #f2ddd2, #d8ab9e)',
    cap: '15 NOV',
    svg: '<circle cx="50" cy="46" r="26" fill="none" stroke="#6b2d36" stroke-width="2.5" stroke-dasharray="5 3"/><path d="M50 60C36 49 28 40 28 32c0-7 5-11 11-11 4 0 8 2 11 6 3-4 7-6 11-6 6 0 11 4 11 11 0 8-8 17-22 28z" fill="#b3131f" opacity=".85"/>'
  },
  stamp2: {
    bg: 'linear-gradient(145deg, #f4e2d8, #cfa49b)',
    cap: 'AIRMAIL',
    svg: '<rect x="16" y="28" width="68" height="44" rx="5" fill="none" stroke="#4a0b13" stroke-width="3"/><path d="M16 32l34 24 34-24" fill="none" stroke="#b3131f" stroke-width="3" stroke-linecap="round"/><circle cx="70" cy="60" r="6" fill="#b3131f" opacity=".75"/>'
  },
  stamp3: {
    bg: 'linear-gradient(145deg, #eed2cc, #c78b8c)',
    cap: 'FOREVER',
    svg: '<path d="M50 18l8 18 19 2-14 13 4 19-17-9-17 9 4-19-14-13 19-2z" fill="#4a0b13" opacity=".82"/><circle cx="50" cy="48" r="8" fill="#f7e8d6"/>'
  },
  film: {
    bg: 'linear-gradient(145deg, #4b1d17, #8b3b2d)',
    cap: 'Scene',
    svg: '<path d="M50 22c14 14 20 30 0 56C30 52 36 36 50 22z" fill="#f7e8d6" opacity=".85"/><circle cx="50" cy="46" r="6" fill="#ff9db6"/>'
  },
  centerpiece: {
    bg: 'linear-gradient(145deg, #8a1a24, #4a0b13)',
    cap: 'Our Best Moments',
    svg: '<path d="M50 82C26 64 14 49 14 34c0-12 9-20 20-20 7 0 13 4 16 9 3-5 9-9 16-9 11 0 20 8 20 20 0 15-12 30-36 48z" fill="#ff9db6" opacity=".9"/><path d="M50 28l3 10 10 3-10 3-3 10-3-10-10-3 10-3z" fill="#fffaf0"/>'
  },
  flower: {
    bg: 'linear-gradient(145deg, #f3ded5, #d59c97)',
    cap: 'Bloom',
    svg: '<path d="M50 82V46" stroke="#4f7a38" stroke-width="4" stroke-linecap="round"/><path d="M50 82c12-10 20-12 28-10-5-11-16-17-28-10z" fill="#4f7a38"/><path d="M50 50c-18 0-20-22-16-34 7 4 12 9 16 15 4-6 9-11 16-15 4 12 2 34-16 34z" fill="#c4291f"/>'
  },
  tile: {
    bg: 'linear-gradient(145deg, #e79cab, #b3384f)',
    cap: '',
    svg: '<path d="M50 76C32 62 22 50 22 39c0-9 7-15 15-15 5 0 10 3 13 7 3-4 8-7 13-7 8 0 15 6 15 15 0 11-10 23-28 37z" fill="#fff6f0" opacity=".88"/>'
  }
};

window.BOOK_DEFAULT_IMGS = {
  img_cover: 'assets/photo_1.jpeg',
  img_letter: 'assets/photo_2.jpeg'
};

window.BOOK_DEFAULT_SHEETS = [
  {
    front: {
      bg: '#4a0b13',
      pat: 'paper',
      els: [
        { id: 'q32mt2f', type: 'shape', kind: 'wave', x: 0, y: 274, w: 400, h: 332, rot: 0, color: '#f7e8d6', flipY: true },
        { id: 'nu826d6', type: 'text', x: 50, y: 34, w: 300, text: 'a little book of everything I love about you', font: 'body', size: 14, color: '#f7e8d6', align: 'center', rot: 0, it: true },
        { id: 'linal3k', type: 'photo', x: 88, y: 84, w: 224, h: 242, frame: 'heart', rot: 0, img: 'img_cover' },
        { id: 'foddja4', type: 'sticker', kind: 'sparkle', x: 42, y: 68, w: 36, h: 36, rot: 0, color: '#f7e8d6' },
        { id: 'nepb5bn', type: 'sticker', kind: 'sparkle', x: 326, y: 112, w: 24, h: 24, rot: 0, color: '#f7e8d6' },
        { id: '5zj5nrl', type: 'text', x: 40, y: 446, w: 320, text: 'MEMORY BOOK', font: 'serif', size: 34, color: '#4a0b13', align: 'center', rot: 0, bold: true },
        { id: 'covsub1', type: 'text', x: 60, y: 496, w: 280, text: 'for dinda • chapters of us', font: 'type', size: 12, color: '#7a3b42', align: 'center', rot: 0 },
        { id: 's3l48u4', type: 'sticker', kind: 'flower', x: 298, y: 504, w: 62, h: 62, rot: 12, color: '#4a0b13' },
        { id: 'covhrt1', type: 'sticker', kind: 'heart', x: 46, y: 516, w: 34, h: 34, rot: -12, color: '#b3131f' }
      ]
    },
    back: {
      bg: '#6b2d36',
      pat: 'paper',
      els: [
        { id: 'calhead', type: 'text', x: 40, y: 48, w: 320, text: 'Special Date', font: 'script', size: 36, color: '#f7e8d6', align: 'center', rot: 0 },
        { id: 'calsub', type: 'text', x: 60, y: 94, w: 280, text: 'A day forever circled in my heart', font: 'body', size: 12.5, color: '#e3b4a8', align: 'center', rot: 0, it: true },
        { id: 'oq5miwe', type: 'calendar', x: 28, y: 148, w: 344, h: 280, rot: 0, color: '#f7e8d6', y2: 2026, m: 10, mark: '2026-10-15' },
        { id: 'vnu0zes', type: 'sticker', kind: 'sparkle', x: 42, y: 88, w: 30, h: 30, rot: 0, color: '#f7e8d6' },
        { id: '4vpeud6', type: 'sticker', kind: 'sparkle', x: 332, y: 108, w: 18, h: 18, rot: 0, color: '#f7e8d6' },
        { id: 'yyp4d08', type: 'sticker', kind: 'star', x: 24, y: 500, w: 62, h: 62, rot: -12, color: '#b3131f' },
        { id: 'vqa9ob3', type: 'sticker', kind: 'flower', x: 96, y: 510, w: 54, h: 54, rot: 8, color: '#e8d9c4' },
        { id: 'calnote', type: 'text', x: 165, y: 514, w: 200, text: 'Klik tanggal mana saja untuk menandai momen spesial', font: 'body', size: 11, color: '#f7e8d6', align: 'right', rot: 0, it: true }
      ]
    }
  },
  {
    front: {
      bg: '#4a0b13',
      pat: 'paper',
      els: [
        { id: 'gx87law', type: 'shape', kind: 'wave', x: 120, y: 0, w: 280, h: 120, rot: 0, color: '#f7e8d6' },
        { id: 'fx1hbr0', type: 'shape', kind: 'stamp', x: 28, y: 86, w: 344, h: 448, rot: 0, color: '#f7e8d6' },
        { id: 'e68onty', type: 'text', x: 52, y: 110, w: 190, text: 'A LOVE LETTER', font: 'type', size: 19, color: '#2a0d11', align: 'left', rot: 0, bold: true },
        { id: 'hrqrm1e', type: 'text', x: 52, y: 144, w: 190, text: 'TO : dinda \nfrom : kaka kesayangan dinda', font: 'type', size: 11.5, color: '#4a0b13', align: 'left', rot: 0, bold: true },
        { id: 'dvpni31', type: 'text', x: 52, y: 192, w: 190, text: 'Dear My Love', font: 'script', size: 30, color: '#2a0d11', align: 'left', rot: 0 },
        { id: 'nes27g0', type: 'text', x: 52, y: 238, w: 296, text: "They say you only fall in love once, but that can’t be true because every time I look at you, I fall in love all over again. You are the first thing on my mind when I wake up and the last thing before I fall asleep. I love the way you listen to me, the way you make me feel safe, and how you understand me like no one else can. Being with you feels like home. No matter where life takes us, I want to hold your hand through it all. You are my today, my tomorrow, and my forever.", font: 'body', size: 12.8, color: '#2a0d11', align: 'left', rot: 0, lh: 1.48, bold: false },
        { id: 'iuuudj6', type: 'sticker', kind: 'flower', x: 20, y: 486, w: 50, h: 50, rot: -10, color: '#e8d9c4' },
        { id: 'n6ywc0h', type: 'photo', x: 244, y: 104, w: 104, h: 132, frame: 'polaroid', rot: 4, img: 'img_letter' }
      ]
    },
    back: {
      bg: '#ecc9bd',
      pat: 'plaid',
      els: [
        { id: 'gswevjm', type: 'photo', x: 14, y: 238, w: 236, h: 334, frame: 'polaroid', rot: -2, art: 'polaroid' },
        { id: 'kwljal1', type: 'text', x: 16, y: 24, w: 368, text: 'About you', font: 'brush', size: 74, color: '#1a0a0c', align: 'left', rot: -4, glow: '#ffffff' },
        { id: 'hikuspr', type: 'text', x: 22, y: 158, w: 174, text: 'memories', font: 'script', size: 30, color: '#2a0d11', align: 'center', rot: 0, bg: '#ffffff', bold: true },
        { id: 'wnr758d', type: 'text', x: 248, y: 368, w: 144, text: 'The Safe Place', font: 'script', size: 18.5, color: '#2a0d11', align: 'center', rot: 0, bg: '#ffffff' },
        { id: 'qf4y19u', type: 'text', x: 250, y: 428, w: 138, text: 'Act of Service', font: 'script', size: 20, color: '#2a0d11', align: 'center', rot: 0, bg: '#ffffff' },
        { id: 'b3hvi09', type: 'text', x: 258, y: 490, w: 128, text: 'Good Listener', font: 'script', size: 20, color: '#2a0d11', align: 'center', rot: 0, bg: '#ffffff' },
        { id: '5ub491a', type: 'sticker', kind: 'heart', x: 336, y: 148, w: 34, h: 34, rot: 14, color: '#b3131f' },
        { id: 'l2z621c', type: 'sticker', kind: 'sparkle', x: 302, y: 88, w: 28, h: 28, rot: 0, color: '#2a0d11' },
        { id: 'zn03qe9', type: 'sticker', kind: 'flower', x: 322, y: 540, w: 42, h: 42, rot: 0, color: '#ff9db6' },
        { id: 'abthint', type: 'text', x: 252, y: 334, w: 136, text: 'tap label di bawah ✨', font: 'ui', size: 10.5, color: '#6b2d36', align: 'center', rot: 0 }
      ]
    }
  },
  {
    front: {
      bg: '#ecc9bd',
      pat: 'plaid',
      els: [
        { id: '7cd2e27', type: 'photo', x: 26, y: 34, w: 150, h: 165, frame: 'polaroid', rot: -4, art: 'cat' },
        { id: '4d6gjvj', type: 'shape', kind: 'tape', x: 64, y: 24, w: 76, h: 24, rot: -6, color: '#e7a6a0' },
        { id: '3j47z19', type: 'text', x: 192, y: 74, w: 184, text: 'Certified Cat Whisperer', font: 'brush', size: 22, color: '#1a0a0c', align: 'left', rot: 0 },
        { id: '3j47sub', type: 'text', x: 192, y: 126, w: 182, text: 'Selalu punya energi lembut yang bikin siapa pun di dekatnya ikut merasa nyaman.', font: 'body', size: 11, color: '#4a0b13', align: 'left', rot: 0, it: true, lh: 1.4 },
        { id: '2738nto', type: 'photo', x: 224, y: 218, w: 150, h: 165, frame: 'polaroid', rot: 3, art: 'music' },
        { id: '48rdd10', type: 'shape', kind: 'tape', x: 262, y: 208, w: 76, h: 24, rot: -6, color: '#e7a6a0' },
        { id: 'rt15ltr', type: 'text', x: 24, y: 246, w: 182, text: 'Headphones & Playlists', font: 'brush', size: 22, color: '#1a0a0c', align: 'right', rot: 0 },
        { id: 'rt15sub', type: 'text', x: 24, y: 292, w: 182, text: 'Menyimpan ribuan cerita di dalam setiap lagu favorit yang diputar berulang.', font: 'body', size: 11, color: '#4a0b13', align: 'right', rot: 0, it: true, lh: 1.4 },
        { id: 'dra9oi3', type: 'photo', x: 26, y: 402, w: 150, h: 165, frame: 'polaroid', rot: -3, art: 'melter' },
        { id: 'lz4025j', type: 'shape', kind: 'tape', x: 64, y: 392, w: 76, h: 24, rot: -6, color: '#e7a6a0' },
        { id: 'r0dhqg8', type: 'text', x: 192, y: 438, w: 184, text: '100% Heart-Melter', font: 'brush', size: 22, color: '#1a0a0c', align: 'left', rot: 0 },
        { id: 'r0dhsub', type: 'text', x: 192, y: 472, w: 182, text: 'Satu senyuman saja cukup untuk mengubah hari yang berat jadi terasa ringan.', font: 'body', size: 11, color: '#4a0b13', align: 'left', rot: 0, it: true, lh: 1.4 },
        { id: 'h9id0sb', type: 'sticker', kind: 'heart', x: 182, y: 362, w: 22, h: 22, rot: -12, color: '#b3131f' },
        { id: 'zbq9jut', type: 'sticker', kind: 'sparkle', x: 350, y: 556, w: 24, h: 24, rot: 0, color: '#2a0d11' }
      ]
    },
    back: {
      bg: '#3a070e',
      pat: 'plaid',
      els: [
        { id: 's1mbece', type: 'text', x: 40, y: 26, w: 320, text: 'I adore you more than words can say\nYou are my everything', font: 'body', size: 11.5, color: '#f7e8d6', align: 'center', rot: 0, it: true, lh: 1.4 },
        { id: 'wrhsq10', type: 'photo', x: 24, y: 84, w: 312, h: 220, frame: 'camera', rot: 0, art: 'camera' },
        { id: 'wqdoy11', type: 'photo', x: 36, y: 314, w: 74, h: 90, frame: 'stamp', rot: -6, art: 'stamp1' },
        { id: 'w4dhvxy', type: 'photo', x: 116, y: 326, w: 76, h: 92, frame: 'stamp', rot: 4, art: 'stamp2' },
        { id: 'd795yyb', type: 'photo', x: 198, y: 310, w: 80, h: 94, frame: 'stamp', rot: -3, art: 'stamp3' },
        { id: 'dp9yrib', type: 'sticker', kind: 'strawberry', x: 300, y: 332, w: 56, h: 56, rot: 0, color: '#c4291f' },
        { id: 'md2k1ed', type: 'sticker', kind: 'camera', x: 24, y: 468, w: 58, h: 58, rot: 0, color: '#e8d9c4' },
        { id: '3odcu8r', type: 'text', x: 92, y: 460, w: 280, text: 'With u forever', font: 'script', size: 34, color: '#f7e8d6', align: 'left', rot: 0 },
        { id: '76orn41', type: 'text', x: 92, y: 506, w: 280, text: "Of all the paths I've taken,\nthe one that led to you was my favorite.", font: 'body', size: 12, color: '#e3b4a8', align: 'left', rot: 0, it: true, lh: 1.4 }
      ]
    }
  },
  {
    front: {
      bg: '#3a070e',
      pat: 'paper',
      els: [
        { id: 'ca5bvjv', type: 'text', x: 130, y: 34, w: 246, text: 'Maze Adventure', font: 'script', size: 38, color: '#f7e8d6', align: 'right', rot: 0 },
        { id: 'ubdn9l7', type: 'sticker', kind: 'sparkle', x: 34, y: 46, w: 26, h: 26, rot: 0, color: '#f7e8d6' },
        { id: 'db2lcnt', type: 'maze', x: 51, y: 102, w: 297, h: 432, rot: 0, color: '#ffb3c7', seed: 7, cols: 11, rows: 16 },
        { id: '77q54dw', type: 'text', x: 36, y: 552, w: 328, text: 'Seret hati dari pojok kiri atas sampai ke stroberi 🍓', font: 'body', size: 11.5, color: '#e3b4a8', align: 'center', rot: 0, it: true }
      ]
    },
    back: {
      bg: '#4a0b13',
      pat: 'paper',
      els: [
        { id: 'h0wca1s', type: 'shape', kind: 'string', x: 10, y: 20, w: 380, h: 56, rot: 0, color: '#c9a27a' },
        { id: 'ur3mgo5', type: 'photo', x: 24, y: 44, w: 104, h: 124, frame: 'polaroid', rot: -6, art: 'stamp1' },
        { id: 'bbwrp50', type: 'photo', x: 148, y: 58, w: 104, h: 124, frame: 'polaroid', rot: 3, art: 'melter' },
        { id: 'f7cfiox', type: 'photo', x: 272, y: 42, w: 104, h: 124, frame: 'polaroid', rot: -3, art: 'flower' },
        { id: 'urslyej', type: 'shape', kind: 'notebook', x: 32, y: 196, w: 338, h: 374, rot: 0, color: '#f7ecd6' },
        { id: '6edw35h', type: 'text', x: 52, y: 222, w: 304, text: "You make my life better in ways I never thought possible. It’s not just your smile, your laugh, or the way you look at me—it’s the way you make me feel understood. I love the little things about you, like how you talk about the things you're passionate about or the way you light up when you're happy. You remind me everyday why love is the most incredible thing in the world. Thank you for being my person, for choosing me, and for letting me love you. I can’t wait to keep building this life with you, my sweet girl.", font: 'body', size: 13.6, color: '#2a0d11', align: 'center', rot: 0, it: true, lh: 1.48, bold: false },
        { id: 'rl6ywx5', type: 'sticker', kind: 'sparkle', x: 330, y: 530, w: 30, h: 30, rot: 0, color: '#b3131f' },
        { id: '2hqo2dg', type: 'sticker', kind: 'heart', x: 42, y: 526, w: 32, h: 32, rot: -14, color: '#ff9db6' },
        { id: 'ka0w5nu', type: 'sticker', kind: 'heart', x: 328, y: 198, w: 28, h: 28, rot: 14, color: '#b3131f' }
      ]
    }
  },
  {
    front: {
      bg: '#d8c2a6',
      pat: 'paper',
      els: [
        { id: 'wqmkzkf', type: 'sticker', kind: 'camera', x: 48, y: 26, w: 112, h: 112, rot: -4, color: '#f4f1ea' },
        { id: 'abu3iai', type: 'shape', kind: 'film', x: 58, y: 146, w: 92, h: 314, rot: 0, color: '#7d2a14' },
        { id: '58n2qfj', type: 'photo', x: 69, y: 162, w: 70, h: 64, frame: 'plain', rot: 0, art: 'film' },
        { id: 't05gi1x', type: 'photo', x: 69, y: 234, w: 70, h: 64, frame: 'plain', rot: 0, art: 'stamp1' },
        { id: 'kng718y', type: 'photo', x: 69, y: 306, w: 70, h: 64, frame: 'plain', rot: 0, art: 'melter' },
        { id: 'xdy233s', type: 'photo', x: 69, y: 378, w: 70, h: 64, frame: 'plain', rot: 0, art: 'flower' },
        { id: 'o2029kh', type: 'text', x: 186, y: 98, w: 198, text: 'Flowers for You', font: 'script', size: 46, color: '#fffaf0', align: 'center', rot: -8, glow: '#4a0b13' },
        { id: 'flquote', type: 'text', x: 190, y: 222, w: 186, text: '"Every flower blooms in its own time, and ours blooms brightest together."', font: 'body', size: 12, color: '#4a0b13', align: 'center', rot: 2, it: true, lh: 1.45 },
        { id: '9q25s85', type: 'shape', kind: 'torn', x: 214, y: 408, w: 170, h: 150, rot: 0, color: '#f1d9d2' },
        { id: 'mrbicma', type: 'sticker', kind: 'tulip', x: 204, y: 338, w: 74, h: 74, rot: -8, color: '#c4291f' },
        { id: 'nkoyl3o', type: 'sticker', kind: 'tulip', x: 268, y: 328, w: 74, h: 74, rot: 0, color: '#d7382a' },
        { id: 'mu99ln6', type: 'sticker', kind: 'tulip', x: 330, y: 350, w: 66, h: 66, rot: 10, color: '#b3131f' },
        { id: '4de5p4q', type: 'sticker', kind: 'bow', x: 256, y: 468, w: 90, h: 90, rot: 0, color: '#d8261e' },
        { id: 'tb8tna4', type: 'sticker', kind: 'star', x: 66, y: 492, w: 54, h: 54, rot: 0, color: '#6e1f12' }
      ]
    },
    back: {
      bg: '#4a0b13',
      pat: 'paper',
      els: [
        { id: 'eyvg5x6', type: 'shape', kind: 'arcs', x: 250, y: 0, w: 150, h: 150, rot: 0, color: '#f7e8d6' },
        { id: 'bt5xpn9', type: 'text', x: 60, y: 34, w: 280, text: 'MY LOVE', font: 'brush', size: 30, color: '#f7e8d6', align: 'center', rot: 0, bold: true },
        { id: 'i3ln64p', type: 'photo', x: 61, y: 97, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'ao6mb2x', type: 'photo', x: 101, y: 97, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: '9bx4cch', type: 'photo', x: 261, y: 97, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'n0w6pp3', type: 'photo', x: 301, y: 97, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: '7zz8hi4', type: 'photo', x: 21, y: 137, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: '160yyan', type: 'photo', x: 61, y: 137, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'zfabwjw', type: 'photo', x: 101, y: 137, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'dn40rc3', type: 'photo', x: 141, y: 137, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: '8kagqz3', type: 'photo', x: 221, y: 137, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'f5pcmfb', type: 'photo', x: 261, y: 137, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'qwgedo9', type: 'photo', x: 301, y: 137, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: '1zc4j3x', type: 'photo', x: 341, y: 137, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'd0p0s1v', type: 'photo', x: 21, y: 177, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'rtl44v7', type: 'photo', x: 61, y: 177, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: '0upe38r', type: 'photo', x: 301, y: 177, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 't8qhhpc', type: 'photo', x: 341, y: 177, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'vnnoxla', type: 'photo', x: 21, y: 217, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'fd071h9', type: 'photo', x: 61, y: 217, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'uyo7zf0', type: 'photo', x: 301, y: 217, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'x4q94cr', type: 'photo', x: 341, y: 217, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'zey3nts', type: 'photo', x: 61, y: 257, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'opjwy0q', type: 'photo', x: 301, y: 257, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'e7lp8j5', type: 'photo', x: 141, y: 337, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: '4vnpjwr', type: 'photo', x: 181, y: 337, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'xgjx9f4', type: 'photo', x: 221, y: 337, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'q8p0b25', type: 'photo', x: 181, y: 377, w: 38, h: 38, frame: 'plain', rot: 0, art: 'tile' },
        { id: 'n61a9cw', type: 'photo', x: 100, y: 176, w: 200, h: 160, frame: 'plain', rot: 0, art: 'centerpiece' },
        { id: '0e9r5rx', type: 'text', x: 80, y: 468, w: 240, text: 'You are my', font: 'script', size: 22, color: '#f7e8d6', align: 'center', rot: 0 },
        { id: 'qtinpne', type: 'text', x: 60, y: 496, w: 280, text: 'Favorite person', font: 'serif', size: 34, color: '#f7e8d6', align: 'center', rot: 0 },
        { id: '8gdags4', type: 'shape', kind: 'arcs', x: -50, y: 470, w: 160, h: 160, rot: 0, color: '#f7e8d6' }
      ]
    }
  },
  {
    front: {
      bg: '#8a1a24',
      pat: 'paper',
      els: [
        { id: 'ffnd576', type: 'shape', kind: 'rect', x: 24, y: 40, w: 160, h: 110, rot: -4, color: '#c9a898' },
        { id: 'j4en55o', type: 'sticker', kind: 'leaf', x: 8, y: 8, w: 92, h: 92, rot: -28, color: '#5a0c14' },
        { id: 'stmpTtl', type: 'text', x: 64, y: 82, w: 112, text: 'TIMELESS\nMEMORIES', font: 'type', size: 13.5, color: '#4a0b13', align: 'center', rot: -4, bold: true },
        { id: 'jmf7nnk', type: 'photo', x: 190, y: 80, w: 172, h: 214, frame: 'stamp', rot: 4, art: 'stamp1' },
        { id: 'n9hm5xx', type: 'photo', x: 36, y: 310, w: 210, h: 176, frame: 'stamp', rot: -3, art: 'stamp2' },
        { id: 'fh2lmh0', type: 'sticker', kind: 'heart', x: 290, y: 420, w: 52, h: 52, rot: 12, color: '#ff9db6' },
        { id: 'q5r0z7p', type: 'sticker', kind: 'sparkle', x: 300, y: 520, w: 34, h: 34, rot: 0, color: '#f7e8d6' },
        { id: 'stmpCap', type: 'text', x: 40, y: 516, w: 220, text: 'signed, sealed & cherished', font: 'script', size: 22, color: '#f7e8d6', align: 'left', rot: 0 }
      ]
    },
    back: {
      bg: '#f6dcc9',
      pat: 'paper',
      els: [
        { id: 'z5n4iug', type: 'sticker', kind: 'heart', x: 85, y: 148, w: 230, h: 230, rot: 0, color: '#4a0b13', blur: 9 },
        { id: '8boukdl', type: 'text', x: 90, y: 244, w: 220, text: 'Made with\nLove', font: 'script', size: 50, color: '#ffffff', align: 'center', rot: -8, glow: '#4a0b13' },
        { id: 'endNote', type: 'text', x: 60, y: 454, w: 280, text: 'And the story continues...', font: 'type', size: 13, color: '#6b2d36', align: 'center', rot: 0 }
      ]
    }
  }
];
