const STORAGE_PREFIX = 'usahacerdas_state_v2_';
const USERS_KEY = 'usahacerdas_users_v1';
const SESSION_KEY = 'usahacerdas_session_v1';
const ORDERS_KEY = 'usahacerdas_orders_v1';
const CONSULTATIONS_KEY = 'usahacerdas_consultations_v1';

// [id, label, href, allowedRoles]
const NAV_ALL = [
  ['dash', 'Dashboard', 'dashboard.html', ['pemilik', 'calon']],
  ['dash_k', 'Dashboard Konsultan', 'dashboard-konsultan.html', ['konsultan']],
  ['req_k', 'Permintaan Konsultasi', 'permintaan-konsultasi.html', ['konsultan']],
  ['srv_k', 'Layanan & Jadwal', 'layanan-konsultan.html', ['konsultan']],
  ['cli_k', 'Daftar Klien', 'klien-konsultan.html', ['konsultan']],
  ['lokasi', 'Analisis Lokasi', 'analisis-lokasi.html', ['pemilik', 'calon']],
  ['rek', 'Rekomendasi', 'rekomendasi.html', ['pemilik', 'calon']],
  ['pos', 'Kasir / POS', 'kasir.html', ['pemilik']],
  ['orders_in', 'Pesanan Masuk', 'pesanan-masuk.html', ['pemilik']],
  ['stok', 'Manajemen Stok', 'stok.html', ['pemilik']],
  ['lap', 'Laporan', 'laporan.html', ['pemilik']],
  ['etal', 'Etalase Digital', 'etalase.html', ['pemilik', 'calon', 'pemesan']],
  ['delivery', 'Delivery', 'delivery.html', ['pemesan']],
  ['status', 'Status Pesanan', 'status-pesanan.html', ['pemesan']],
  ['konsul', 'Konsultasi', 'konsultasi.html', ['pemilik', 'calon', 'pemesan']],
  ['cart', 'Keranjang', 'keranjang.html', ['pemesan']],
  ['bantuan', 'Bantuan', 'bantuan.html', ['pemilik', 'calon', 'pemesan', 'konsultan']],
  ['pengaturan', 'Pengaturan', 'pengaturan.html', ['pemilik', 'calon', 'pemesan', 'konsultan']]
];

const DELIVERY_OPTIONS = [
  { id: 'instan', label: 'Kurir Instan', desc: 'Estimasi 15–30 menit langsung ke alamatmu', eta: '15–30 menit', fee: 10000, courier: 'Kurir Express UsahaCerdas' },
  { id: 'reguler', label: 'Kurir Reguler', desc: 'Estimasi 30–60 menit lebih hemat', eta: '30–60 menit', fee: 6000, courier: 'Kurir Reguler UMKM' },
  { id: 'pickup', label: 'Ambil di Toko (Pick-up)', desc: 'Ambil langsung ke toko tanpa ongkir', eta: 'Siap dalam 15 menit', fee: 0, courier: 'Ambil Sendiri' }
];

const PAYMENT_CHANNELS = {
  ewallet: [
    { id: 'gopay', label: 'GoPay', type: 'E-Wallet', prefix: '70001' },
    { id: 'ovo', label: 'OVO', type: 'E-Wallet', prefix: '39358' },
    { id: 'dana', label: 'DANA', type: 'E-Wallet', prefix: '39010' },
    { id: 'shopeepay', label: 'ShopeePay', type: 'E-Wallet', prefix: '12208' }
  ],
  mbanking: [
    { id: 'bca', label: 'BCA Virtual Account', type: 'M-Banking', prefix: '80777' },
    { id: 'bri', label: 'BRI BRIVA', type: 'M-Banking', prefix: '88810' },
    { id: 'mandiri', label: 'Mandiri Virtual Account', type: 'M-Banking', prefix: '89508' },
    { id: 'bni', label: 'BNI Virtual Account', type: 'M-Banking', prefix: '88100' }
  ]
};

const LOK = [
  ['Jl. Gatot Subroto', 87, 3.5897, 98.6592],
  ['Setia Budi', 82, 3.5688, 98.6416],
  ['Sisingamangaraja', 79, 3.5742, 98.6865],
  ['Denai', 74, 3.5795, 98.7120],
  ['Marelan', 68, 3.6945, 98.6535]
];

const MAX_DELIVERY_KM = 15;

const AREA_LOCATIONS = [
  { id: 'medan-kota', name: 'Medan Kota (Jl. Gatot Subroto)', province: 'Sumatera Utara', lat: 3.5897, lon: 98.6592 },
  { id: 'medan-selayang', name: 'Medan Selayang (Setia Budi)', province: 'Sumatera Utara', lat: 3.5688, lon: 98.6416 },
  { id: 'medan-johor', name: 'Medan Johor', province: 'Sumatera Utara', lat: 3.5326, lon: 98.6722 },
  { id: 'medan-denai', name: 'Medan Denai', province: 'Sumatera Utara', lat: 3.5795, lon: 98.7120 },
  { id: 'medan-marelan', name: 'Medan Marelan', province: 'Sumatera Utara', lat: 3.6945, lon: 98.6535 },
  { id: 'binjai', name: 'Kota Binjai', province: 'Sumatera Utara', lat: 3.6001, lon: 98.4854 },
  { id: 'siantar', name: 'Pematangsiantar', province: 'Sumatera Utara', lat: 2.9595, lon: 99.0687 },
  { id: 'banda-aceh', name: 'Banda Aceh', province: 'Aceh', lat: 5.5577, lon: 95.3222 },
  { id: 'lhokseumawe', name: 'Lhokseumawe', province: 'Aceh', lat: 5.1801, lon: 97.1507 },
  { id: 'padang', name: 'Kota Padang', province: 'Sumatera Barat', lat: -0.9142, lon: 100.3596 },
  { id: 'bukittinggi', name: 'Bukittinggi', province: 'Sumatera Barat', lat: -0.3051, lon: 100.3695 },
  { id: 'pekanbaru', name: 'Kota Pekanbaru', province: 'Riau', lat: 0.5071, lon: 101.4478 },
  { id: 'dumai', name: 'Kota Dumai', province: 'Riau', lat: 1.6671, lon: 101.4432 }
];

function calcDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = d => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const km = 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(km * 10) / 10;
}

function getAreaById(id) {
  return AREA_LOCATIONS.find(a => a.id === id) || AREA_LOCATIONS[0];
}

function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (e) {
    // Abaikan jika penyimpanan dibatasi browser
  }
  if (typeof UsahaCerdasDB !== 'undefined' && UsahaCerdasDB.isConfigured() && UsahaCerdasDB.getConfig().autoSync) {
    UsahaCerdasDB.syncUsers(users).catch(() => {});
  }
}

function resolveAccountRole(user) {
  if (!user) return 'pemesan';
  if (user.role === 'pemilik' || user.role === 'calon' || user.role === 'pemesan' || user.role === 'konsultan') {
    return user.role;
  }
  if (typeof user.hasBusiness === 'boolean') {
    return user.hasBusiness ? 'pemilik' : 'calon';
  }
  return user.usaha && user.usaha.trim() ? 'pemilik' : 'calon';
}

function userRole(user) {
  if (!user) return 'pemesan';
  if (
    user.activeRole === 'pemilik' ||
    user.activeRole === 'calon' ||
    user.activeRole === 'pemesan' ||
    user.activeRole === 'konsultan'
  ) {
    return user.activeRole;
  }
  return resolveAccountRole(user);
}

function userHasBusiness(user) {
  return userRole(user) === 'pemilik';
}

function isCustomer(user) {
  return userRole(user) === 'pemesan';
}

function isConsultant(user) {
  return userRole(user) === 'konsultan';
}

function roleLabel(role) {
  if (role === 'pemilik') return 'Pemilik Usaha';
  if (role === 'calon') return 'Calon Pengusaha';
  if (role === 'konsultan') return 'Konsultan Bisnis';
  return 'Pengguna / Pemesan';
}

function getCurrentUser() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (!session || !session.email) return null;
    const users = getUsers();
    const found = users.find(u => u.email.toLowerCase() === session.email.toLowerCase());
    if (!found) return null;
    const accountRole = resolveAccountRole(found);
    const activeRole =
      session.activeRole === 'pemesan'
        ? 'pemesan'
        : accountRole;
    return {
      ...found,
      role: accountRole,
      activeRole,
      hasBusiness: activeRole === 'pemilik'
    };
  } catch (e) {
    return null;
  }
}

function setCurrentUser(user, activeRoleOverride) {
  const accountRole = resolveAccountRole(user);
  const activeRole = activeRoleOverride || accountRole;
  try {
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({
        nama: user.nama,
        usaha: user.usaha || '',
        jenisUsaha: user.jenisUsaha || '',
        role: accountRole,
        activeRole,
        hasBusiness: activeRole === 'pemilik',
        email: user.email,
        loginAt: new Date().toISOString()
      })
    );
  } catch (e) {
    // Abaikan jika penyimpanan dibatasi browser
  }
}

function md5(str) {
  function cmn(q, a, b, x, s, t) {
    a = (((a + q) | 0) + ((x + t) | 0)) | 0;
    return (((a << s) | (a >>> (32 - s))) + b) | 0;
  }
  function ff(a, b, c, d, x, s, t) { return cmn((b & c) | (~b & d), a, b, x, s, t); }
  function gg(a, b, c, d, x, s, t) { return cmn((b & d) | (c & ~d), a, b, x, s, t); }
  function hh(a, b, c, d, x, s, t) { return cmn(b ^ c ^ d, a, b, x, s, t); }
  function ii(a, b, c, d, x, s, t) { return cmn(c ^ (b | ~d), a, b, x, s, t); }
  function md5cycle(x, k) {
    let a = x[0], b = x[1], c = x[2], d = x[3];
    a = ff(a, b, c, d, k[0], 7, -680876936); d = ff(d, a, b, c, k[1], 12, -389564586);
    c = ff(c, d, a, b, k[2], 17, 606105819); b = ff(b, c, d, a, k[3], 22, -1044525330);
    a = ff(a, b, c, d, k[4], 7, -176418897); d = ff(d, a, b, c, k[5], 12, 1200080426);
    c = ff(c, d, a, b, k[6], 17, -1473231341); b = ff(b, c, d, a, k[7], 22, -45705983);
    a = ff(a, b, c, d, k[8], 7, 1770035416); d = ff(d, a, b, c, k[9], 12, -1958414417);
    c = ff(c, d, a, b, k[10], 17, -42063); b = ff(b, c, d, a, k[11], 22, -1990404162);
    a = ff(a, b, c, d, k[12], 7, 1804603682); d = ff(d, a, b, c, k[13], 12, -40341101);
    c = ff(c, d, a, b, k[14], 17, -1502002290); b = ff(b, c, d, a, k[15], 22, 1236535329);

    a = gg(a, b, c, d, k[1], 5, -165796510); d = gg(d, a, b, c, k[6], 9, -1069501632);
    c = gg(c, d, a, b, k[11], 14, 643717713); b = gg(b, c, d, a, k[0], 20, -373897302);
    a = gg(a, b, c, d, k[5], 5, -701558691); d = gg(d, a, b, c, k[10], 9, 38016083);
    c = gg(c, d, a, b, k[15], 14, -660478335); b = gg(b, c, d, a, k[4], 20, -405537848);
    a = gg(a, b, c, d, k[9], 5, 568446438); d = gg(d, a, b, c, k[14], 9, -1019803690);
    c = gg(c, d, a, b, k[3], 14, -187363961); b = gg(b, c, d, a, k[8], 20, 1163531501);
    a = gg(a, b, c, d, k[13], 5, -1444681467); d = gg(d, a, b, c, k[2], 9, -51403784);
    c = gg(c, d, a, b, k[7], 14, 1735328473); b = gg(b, c, d, a, k[12], 20, -1926607734);

    a = hh(a, b, c, d, k[5], 4, -378558); d = hh(d, a, b, c, k[8], 11, -2022574463);
    c = hh(c, d, a, b, k[11], 16, 1839030562); b = hh(b, c, d, a, k[14], 23, -35309556);
    a = hh(a, b, c, d, k[1], 4, -1530992060); d = hh(d, a, b, c, k[4], 11, 1272893353);
    c = hh(c, d, a, b, k[7], 16, -155497632); b = hh(b, c, d, a, k[10], 23, -1094730640);
    a = hh(a, b, c, d, k[13], 4, 681279174); d = hh(d, a, b, c, k[0], 11, -358537222);
    c = hh(c, d, a, b, k[3], 16, -722521979); b = hh(b, c, d, a, k[6], 23, 76029189);
    a = hh(a, b, c, d, k[9], 4, -640364487); d = hh(d, a, b, c, k[12], 11, -421815835);
    c = hh(c, d, a, b, k[15], 16, 530742520); b = hh(b, c, d, a, k[2], 23, -995338651);

    a = ii(a, b, c, d, k[0], 6, -198630844); d = ii(d, a, b, c, k[7], 10, 1126891415);
    c = ii(c, d, a, b, k[14], 15, -1416354905); b = ii(b, c, d, a, k[5], 21, -57434055);
    a = ii(a, b, c, d, k[12], 6, 1700485571); d = ii(d, a, b, c, k[3], 10, -1894986606);
    c = ii(c, d, a, b, k[10], 15, -1051523); b = ii(b, c, d, a, k[1], 21, -2054922799);
    a = ii(a, b, c, d, k[8], 6, 1873313359); d = ii(d, a, b, c, k[15], 10, -30611744);
    c = ii(c, d, a, b, k[6], 15, -1560198380); b = ii(b, c, d, a, k[13], 21, 1309151649);
    a = ii(a, b, c, d, k[4], 6, -145523070); d = ii(d, a, b, c, k[11], 10, -1120210379);
    c = ii(c, d, a, b, k[2], 15, 718787259); b = ii(b, c, d, a, k[9], 21, -343485551);

    x[0] = (a + x[0]) | 0;
    x[1] = (b + x[1]) | 0;
    x[2] = (c + x[2]) | 0;
    x[3] = (d + x[3]) | 0;
  }
  const utf8 = unescape(encodeURIComponent(String(str || '')));
  const n = utf8.length;
  const state = [1732584193, -271733879, -1732584194, 271733878];
  let i;
  for (i = 64; i <= n; i += 64) {
    const blk = [];
    for (let j = i - 64; j < i; j += 4) {
      blk.push(utf8.charCodeAt(j) | (utf8.charCodeAt(j + 1) << 8) | (utf8.charCodeAt(j + 2) << 16) | (utf8.charCodeAt(j + 3) << 24));
    }
    md5cycle(state, blk);
  }
  const tail = new Array(16).fill(0);
  const rem = n % 64;
  for (let j = 0; j < rem; j++) {
    tail[j >> 2] |= utf8.charCodeAt(n - rem + j) << ((j % 4) << 3);
  }
  tail[rem >> 2] |= 0x80 << ((rem % 4) << 3);
  if (rem > 55) {
    md5cycle(state, tail);
    tail.fill(0);
  }
  tail[14] = n * 8;
  md5cycle(state, tail);
  const hex = '0123456789abcdef';
  let out = '';
  for (let s = 0; s < 4; s++) {
    for (let j = 0; j < 4; j++) {
      out += hex[(state[s] >> (j * 8 + 4)) & 0x0f] + hex[(state[s] >> (j * 8)) & 0x0f];
    }
  }
  return out;
}

function isMd5Hash(val) {
  return /^[a-f0-9]{32}$/i.test(String(val || '').trim());
}

function hashPassword(password) {
  const raw = String(password || '');
  if (!raw) return '';
  return isMd5Hash(raw) ? raw.toLowerCase() : md5(raw);
}

function verifyPassword(stored, input) {
  const s = String(stored || '');
  const inp = String(input || '');
  if (!s || !inp) return false;
  if (s.toLowerCase() === md5(inp)) return true;
  return !isMd5Hash(s) && s === inp;
}

function sha256(str) {
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];
  const rotr = (n, x) => (x >>> n) | (x << (32 - n));
  const utf8 = unescape(encodeURIComponent(String(str || '')));
  const bytes = [];
  for (let i = 0; i < utf8.length; i++) bytes.push(utf8.charCodeAt(i));
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while ((bytes.length % 64) !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 0x100000000);
  const lo = bitLen >>> 0;
  bytes.push((hi >>> 24) & 0xff, (hi >>> 16) & 0xff, (hi >>> 8) & 0xff, hi & 0xff);
  bytes.push((lo >>> 24) & 0xff, (lo >>> 16) & 0xff, (lo >>> 8) & 0xff, lo & 0xff);

  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const W = new Array(64);
  for (let i = 0; i < bytes.length; i += 64) {
    for (let t = 0; t < 16; t++) {
      W[t] = (bytes[i + t * 4] << 24) | (bytes[i + t * 4 + 1] << 16) | (bytes[i + t * 4 + 2] << 8) | bytes[i + t * 4 + 3];
    }
    for (let t = 16; t < 64; t++) {
      const s0 = rotr(7, W[t - 15]) ^ rotr(18, W[t - 15]) ^ (W[t - 15] >>> 3);
      const s1 = rotr(17, W[t - 2]) ^ rotr(19, W[t - 2]) ^ (W[t - 2] >>> 10);
      W[t] = (W[t - 16] + s0 + W[t - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let t = 0; t < 64; t++) {
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[t] + W[t]) | 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + temp1) | 0;
      d = c; c = b; b = a; a = (temp1 + temp2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  return H.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
}

function registerAccount({ nama, role, hasBusiness, usaha, jenisUsaha, lokasiId, bidang, tarif, durasi, bio, email, password, verifiedSha256 }) {
  const cleanEmail = email.trim().toLowerCase();
  const users = getUsers();
  if (users.some(u => u.email.toLowerCase() === cleanEmail)) {
    return { ok: false, message: 'Email sudah terdaftar. Silakan masuk atau gunakan email lain.' };
  }
  const finalRole =
    role === 'pemilik' || role === 'calon' || role === 'pemesan' || role === 'konsultan'
      ? role
      : hasBusiness
        ? 'pemilik'
        : 'calon';
  const hasBiz = finalRole === 'pemilik';
  const isKonsul = finalRole === 'konsultan';
  const area = getAreaById(lokasiId || 'medan-kota');
  const cleanBidang = (bidang || 'Pendamping UMKM').trim();
  const cleanTarif = Math.max(50000, Math.round(+tarif || 150000));
  const cleanDurasi = Math.max(30, Math.round(+durasi || 60));

  const newUser = {
    nama: nama.trim(),
    role: finalRole,
    hasBusiness: hasBiz,
    usaha: hasBiz ? (usaha || '').trim() : '',
    jenisUsaha: hasBiz ? (jenisUsaha || '').trim() : '',
    lokasi: hasBiz ? { name: area.name, province: area.province, lat: area.lat, lon: area.lon } : null,
    bidang: isKonsul ? cleanBidang : '',
    tarif: isKonsul ? cleanTarif : 0,
    durasi: isKonsul ? cleanDurasi : 60,
    bio: isKonsul ? (bio || '').trim() : '',
    email: cleanEmail,
    password: hashPassword(password),
    verifiedSha256: verifiedSha256 || '',
    createdAt: new Date().toISOString()
  };
  users.push(newUser);
  saveUsers(users);

  if (isKonsul) {
    const kst = loadState(cleanEmail);
    kst.services = [
      {
        id: 'ksrv-' + Date.now(),
        title: `Konsultasi ${cleanBidang}`,
        bidang: cleanBidang,
        durasi: cleanDurasi,
        tarif: cleanTarif,
        jadwal: 'Senin – Jumat, 09.00 – 17.00 WIB',
        desc: `Sesi konsultasi online bersama ${nama.trim()} (${cleanBidang}).`,
        aktif: true
      }
    ];
    try {
      localStorage.setItem(getStateKey(cleanEmail), JSON.stringify(kst));
    } catch (e) {}
  }

  return { ok: true, user: newUser };
}

function activateBusiness(usaha, jenisUsaha, lokasiId) {
  const cur = getCurrentUser();
  if (!cur) return { ok: false, message: 'Sesi pengguna tidak ditemukan.' };
  const cleanUsaha = (usaha || '').trim();
  if (!cleanUsaha) return { ok: false, message: 'Nama usaha wajib diisi.' };
  const users = getUsers();
  const idx = users.findIndex(u => u.email.toLowerCase() === cur.email.toLowerCase());
  if (idx < 0) return { ok: false, message: 'Akun tidak ditemukan.' };
  const area = getAreaById(lokasiId || 'medan-kota');
  users[idx].role = 'pemilik';
  users[idx].hasBusiness = true;
  users[idx].usaha = cleanUsaha;
  users[idx].jenisUsaha = (jenisUsaha || '').trim();
  users[idx].lokasi = { name: area.name, province: area.province, lat: area.lat, lon: area.lon };
  saveUsers(users);
  setCurrentUser(users[idx], 'pemilik');
  return { ok: true, user: users[idx] };
}

function updateUserProfile({ nama, usaha, jenisUsaha, lokasiId, bidang, tarif, bio }) {
  const cur = getCurrentUser();
  if (!cur) return { ok: false, message: 'Sesi pengguna tidak ditemukan.' };
  const cleanNama = (nama || '').trim();
  if (!cleanNama) return { ok: false, message: 'Nama lengkap wajib diisi.' };
  const users = getUsers();
  const idx = users.findIndex(u => u.email.toLowerCase() === cur.email.toLowerCase());
  if (idx < 0) return { ok: false, message: 'Akun tidak ditemukan.' };

  users[idx].nama = cleanNama;
  const accRole = resolveAccountRole(users[idx]);
  if (accRole === 'pemilik') {
    const cleanUsaha = (usaha || '').trim();
    if (!cleanUsaha) return { ok: false, message: 'Nama usaha wajib diisi.' };
    users[idx].usaha = cleanUsaha;
    if (jenisUsaha !== undefined) users[idx].jenisUsaha = String(jenisUsaha).trim();
    if (lokasiId) {
      const area = getAreaById(lokasiId);
      users[idx].lokasi = { name: area.name, province: area.province, lat: area.lat, lon: area.lon };
      state.selectedLocation = {
        name: area.name,
        province: area.province,
        displayName: `${area.name}, ${area.province}`,
        lat: area.lat,
        lon: area.lon,
        score: (state.selectedLocation && state.selectedLocation.score) || 85,
        competitors: (state.selectedLocation && state.selectedLocation.competitors) || 10,
        consumers: (state.selectedLocation && state.selectedLocation.consumers) || 1200,
        competitionLevel: 'Sedang',
        access: 'Baik'
      };
      saveState(state);
    }
  } else if (accRole === 'konsultan') {
    if (bidang !== undefined) users[idx].bidang = String(bidang).trim() || 'Pendamping UMKM';
    if (tarif !== undefined) users[idx].tarif = Math.max(50000, Math.round(+tarif || 150000));
    if (bio !== undefined) users[idx].bio = String(bio).trim();
  }
  saveUsers(users);
  setCurrentUser(users[idx], cur.activeRole);
  return { ok: true, user: users[idx] };
}

function changeUserPassword(oldPassword, newPassword) {
  const cur = getCurrentUser();
  if (!cur) return { ok: false, message: 'Sesi pengguna tidak ditemukan.' };
  if (!oldPassword || !newPassword) return { ok: false, message: 'Semua kolom kata sandi wajib diisi.' };
  if (newPassword.length < 6) return { ok: false, message: 'Kata sandi baru minimal 6 karakter.' };
  const users = getUsers();
  const idx = users.findIndex(u => u.email.toLowerCase() === cur.email.toLowerCase());
  if (idx < 0) return { ok: false, message: 'Akun tidak ditemukan.' };
  if (!verifyPassword(users[idx].password, oldPassword)) {
    return { ok: false, message: 'Kata sandi saat ini tidak sesuai.' };
  }
  users[idx].password = hashPassword(newPassword);
  saveUsers(users);
  return { ok: true };
}

function loginAccount(email, password, loginAs) {
  const cleanEmail = email.trim().toLowerCase();
  const users = getUsers();
  const idx = users.findIndex(u => u.email.toLowerCase() === cleanEmail && verifyPassword(u.password, password));
  if (idx < 0) {
    return { ok: false, message: 'Email atau kata sandi salah. Pastikan akun sudah terdaftar.' };
  }
  const user = users[idx];
  // Otomatis migrasi sandi lama (plaintext) ke hash MD5 saat login
  if (!isMd5Hash(user.password)) {
    user.password = hashPassword(password);
    saveUsers(users);
  }
  const accountRole = resolveAccountRole(user);

  if (loginAs === 'konsultan') {
    if (accountRole !== 'konsultan') {
      return {
        ok: false,
        message: 'Akun ini bukan akun Konsultan. Silakan pilih mode masuk yang sesuai atau daftar sebagai Konsultan.'
      };
    }
    setCurrentUser(user, 'konsultan');
    return { ok: true, user, activeRole: 'konsultan' };
  }

  if (loginAs === 'usaha') {
    if (accountRole === 'pemesan') {
      return {
        ok: false,
        message: 'Akun ini terdaftar sebagai Pengguna / Pemesan. Pilih mode "Pengguna / Pemesan" untuk masuk.'
      };
    }
    if (accountRole === 'konsultan') {
      return {
        ok: false,
        message: 'Akun ini terdaftar sebagai Konsultan. Pilih mode "Konsultan" untuk masuk.'
      };
    }
    setCurrentUser(user, accountRole);
    return { ok: true, user, activeRole: accountRole };
  }

  if (loginAs === 'pemesan') {
    setCurrentUser(user, 'pemesan');
    return { ok: true, user, activeRole: 'pemesan' };
  }

  setCurrentUser(user, accountRole);
  return { ok: true, user, activeRole: accountRole };
}

function logout() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch (e) {
    // Abaikan
  }
  location.href = 'login.html';
}

function requireAuth(redirectTo) {
  const user = getCurrentUser();
  if (!user) {
    if (document.documentElement) {
      document.documentElement.style.visibility = 'hidden';
    }
    location.replace(redirectTo || 'login.html');
    return null;
  }
  return user;
}

function redirectIfLoggedIn() {
  if (getCurrentUser()) {
    location.replace('index.html');
    return true;
  }
  return false;
}

function getStateKey(email) {
  const user = email ? { email } : getCurrentUser();
  const id = user ? user.email.toLowerCase() : 'guest';
  return STORAGE_PREFIX + id;
}

function defaultState() {
  return {
    cart: [],
    omzet: 0,
    trx: 0,
    lokI: 0,
    selectedLocation: null,
    lastRecommendation: null,
    menu: [],
    stok: [],
    history: [],
    orders: [],
    services: [],
    delivery: {
      method: 'instan',
      areaId: 'medan-kota',
      areaName: 'Medan Kota (Jl. Gatot Subroto)',
      lat: 3.5897,
      lon: 98.6592,
      nama: '',
      telp: '',
      alamat: '',
      catatan: ''
    },
    payment: {
      method: 'qris',
      channel: 'gopay'
    },
    pendingCheckout: null,
    settings: {
      themeBg: true,
      notifications: true,
      joinedActivities: []
    },
    last: null
  };
}

function loadState(email) {
  try {
    const raw = localStorage.getItem(getStateKey(email));
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const def = defaultState();
    return {
      cart: Array.isArray(parsed.cart) ? parsed.cart : def.cart,
      omzet: typeof parsed.omzet === 'number' ? parsed.omzet : def.omzet,
      trx: typeof parsed.trx === 'number' ? parsed.trx : def.trx,
      lokI: typeof parsed.lokI === 'number' && LOK[parsed.lokI] ? parsed.lokI : def.lokI,
      selectedLocation: parsed.selectedLocation && typeof parsed.selectedLocation.lat === 'number' ? parsed.selectedLocation : null,
      lastRecommendation: parsed.lastRecommendation || null,
      menu: Array.isArray(parsed.menu) ? parsed.menu : def.menu,
      stok: Array.isArray(parsed.stok) ? parsed.stok : def.stok,
      history: Array.isArray(parsed.history) ? parsed.history : def.history,
      orders: Array.isArray(parsed.orders) ? parsed.orders : def.orders,
      services: Array.isArray(parsed.services) ? parsed.services : def.services,
      delivery: parsed.delivery && typeof parsed.delivery === 'object' ? { ...def.delivery, ...parsed.delivery } : def.delivery,
      payment: parsed.payment && typeof parsed.payment === 'object' ? { ...def.payment, ...parsed.payment } : def.payment,
      pendingCheckout: parsed.pendingCheckout || null,
      settings: parsed.settings && typeof parsed.settings === 'object'
        ? {
            themeBg: parsed.settings.themeBg !== false,
            notifications: parsed.settings.notifications !== false,
            joinedActivities: Array.isArray(parsed.settings.joinedActivities) ? parsed.settings.joinedActivities : []
          }
        : def.settings,
      last: parsed.last || null
    };
  } catch (e) {
    return defaultState();
  }
}

function getDeliveryOption(id) {
  return DELIVERY_OPTIONS.find(d => d.id === id) || DELIVERY_OPTIONS[0];
}

function getAllOrders() {
  let shared = [];
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    shared = Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    shared = [];
  }

  // Migrasi otomatis pesanan lama yang masih tersimpan di state.orders per akun
  let migrated = false;
  const users = getUsers();
  const merchants = users.filter(u => resolveAccountRole(u) === 'pemilik');
  users.forEach(u => {
    const st = loadState(u.email);
    if (Array.isArray(st.orders) && st.orders.length) {
      st.orders.forEach(old => {
        if (!old || !old.no) return;
        const already = shared.some(o => o.no === old.no || o.parentNo === old.no);
        if (already) return;
        const grouped = {};
        (old.items || []).forEach(it => {
          const key = (it.toko || 'UsahaCerdas').trim();
          if (!grouped[key]) grouped[key] = [];
          grouped[key].push(it);
        });
        const storeKeys = Object.keys(grouped);
        storeKeys.forEach((tokoName, idx) => {
          const items = grouped[tokoName];
          const sub = items.reduce((a, b) => a + b.p * b.q, 0);
          const merch = merchants.find(
            m => (m.usaha || m.nama || '').trim().toLowerCase() === tokoName.toLowerCase()
          );
          const fee = idx === 0 ? (old.ongkir || 0) : 0;
          shared.push({
            ...old,
            no: storeKeys.length > 1 ? `${old.no}-${idx + 1}` : old.no,
            parentNo: old.no,
            customerEmail: u.email.toLowerCase(),
            customerName: old.nama || u.nama,
            toko: tokoName,
            merchantEmail: merch ? merch.email.toLowerCase() : '',
            items,
            subtotal: sub,
            ongkir: fee,
            total: sub + fee,
            status: old.step === 1 && old.status === 'Diproses' ? 'Menunggu' : (old.status || 'Menunggu')
          });
        });
        migrated = true;
      });
    }
  });
  if (migrated) saveAllOrders(shared);
  return shared;
}

function saveAllOrders(orders) {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch (e) {
    // Abaikan jika penyimpanan dibatasi browser
  }
  if (typeof UsahaCerdasDB !== 'undefined' && UsahaCerdasDB.isConfigured() && UsahaCerdasDB.getConfig().autoSync) {
    UsahaCerdasDB.syncOrders(orders).catch(() => {});
  }
}

function getCustomerOrders(email) {
  const target = (email || (getCurrentUser() && getCurrentUser().email) || '').toLowerCase();
  if (!target) return [];
  return getAllOrders().filter(o => (o.customerEmail || '').toLowerCase() === target);
}

function getMerchantOrders(user) {
  const u = user || getCurrentUser();
  if (!u) return [];
  const email = (u.email || '').toLowerCase();
  const toko = (u.usaha || u.nama || '').trim().toLowerCase();
  return getAllOrders().filter(
    o =>
      (o.merchantEmail && o.merchantEmail.toLowerCase() === email) ||
      (o.toko && o.toko.trim().toLowerCase() === toko)
  );
}

function findMerchantByStoreName(storeName) {
  const target = (storeName || '').trim().toLowerCase();
  if (!target) return null;
  return (
    getUsers().find(
      u =>
        resolveAccountRole(u) === 'pemilik' &&
        (u.usaha || u.nama || '').trim().toLowerCase() === target
    ) || null
  );
}

function syncOrderToMerchantLedger(order, merchantUser) {
  if (!order || order.syncedToMerchant || !merchantUser) return;
  const mst = loadState(merchantUser.email);
  (order.items || []).forEach(it => {
    const stItem = (mst.stok || []).find(
      s => s.n.toLowerCase() === (it.n || '').toLowerCase()
    );
    if (stItem) {
      stItem.s = Math.max(0, stItem.s - (it.q || 1));
    }
  });
  mst.trx = (mst.trx || 0) + 1;
  mst.omzet = (mst.omzet || 0) + (order.subtotal || order.total || 0);
  mst.history = Array.isArray(mst.history) ? mst.history : [];
  mst.history.push({
    id: order.no,
    date: new Date().toISOString(),
    pay: 'Delivery (' + (order.deliveryLabel || 'Kurir') + ')',
    total: order.subtotal || order.total || 0,
    items: (order.items || []).map(x => ({ n: x.n, p: x.p, q: x.q }))
  });
  try {
    localStorage.setItem(getStateKey(merchantUser.email), JSON.stringify(mst));
  } catch (e) {}
  order.syncedToMerchant = true;
}

function updateSharedOrder(orderNo, updater) {
  const orders = getAllOrders();
  const idx = orders.findIndex(o => o.no === orderNo);
  if (idx < 0) return null;
  updater(orders[idx]);
  orders[idx].updatedAt = new Date().toISOString();
  saveAllOrders(orders);
  return orders[idx];
}

function getSelectedLocation() {
  if (state.selectedLocation && typeof state.selectedLocation.lat === 'number') {
    return state.selectedLocation;
  }
  const [name, score, lat, lon] = LOK[state.lokI] || LOK[0];
  return {
    name,
    displayName: name + ', Medan',
    score,
    lat,
    lon,
    competitors: 12,
    consumers: 1200,
    competitionLevel: score >= 80 ? 'Sedang' : 'Cukup Tinggi',
    access: score >= 78 ? 'Baik' : 'Cukup Baik'
  };
}

function saveState(st) {
  try {
    localStorage.setItem(getStateKey(), JSON.stringify(st));
  } catch (e) {
    // Abaikan jika penyimpanan dibatasi browser
  }
  if (typeof UsahaCerdasDB !== 'undefined' && UsahaCerdasDB.isConfigured() && UsahaCerdasDB.getConfig().autoSync) {
    const cur = getCurrentUser();
    if (cur && cur.email) {
      UsahaCerdasDB.syncAccountState(cur.email, st).catch(() => {});
    }
  }
}

function getCustomerLocation() {
  const d = state.delivery || {};
  if (typeof d.lat === 'number' && typeof d.lon === 'number') {
    return {
      areaId: d.areaId || 'medan-kota',
      name: d.areaName || 'Lokasi Kamu',
      lat: d.lat,
      lon: d.lon
    };
  }
  const def = AREA_LOCATIONS[0];
  return { areaId: def.id, name: def.name, lat: def.lat, lon: def.lon };
}

function setCustomerArea(areaId) {
  const area = getAreaById(areaId);
  state.delivery = {
    ...state.delivery,
    areaId: area.id,
    areaName: area.name,
    lat: area.lat,
    lon: area.lon
  };
  saveState(state);
  return area;
}

function getMerchantLocation(u, st) {
  const mst = st || loadState(u.email);
  if (mst && mst.selectedLocation && typeof mst.selectedLocation.lat === 'number') {
    return {
      name: mst.selectedLocation.name || mst.selectedLocation.displayName || 'Medan',
      province: mst.selectedLocation.province || '',
      lat: mst.selectedLocation.lat,
      lon: mst.selectedLocation.lon
    };
  }
  if (u && u.lokasi && typeof u.lokasi.lat === 'number') {
    return u.lokasi;
  }
  const [name, , lat, lon] = LOK[(mst && mst.lokI) || 0] || LOK[0];
  return { name, province: 'Sumatera Utara', lat, lon };
}

function getStoreDeliveryInfo(storeLocation, customerLoc) {
  const cLoc = customerLoc || getCustomerLocation();
  const sLoc = storeLocation || AREA_LOCATIONS[0];
  const distanceKm = calcDistanceKm(cLoc.lat, cLoc.lon, sLoc.lat, sLoc.lon);
  return {
    distanceKm,
    canDelivery: distanceKm <= MAX_DELIVERY_KM,
    maxKm: MAX_DELIVERY_KM
  };
}

const MENU_IMAGE_GALLERY = [
  { id: 'sanger', label: 'Kopi Sanger', src: 'assets/menu/sanger.jpg' },
  { id: 'popice', label: 'Pop Ice', src: 'assets/menu/popice.jpg' },
  { id: 'nasgor-seafood', label: 'Nasi Goreng Seafood', src: 'assets/menu/nasi-goreng-seafood.jpg' },
  { id: 'nasgor-kampung', label: 'Nasi Goreng Kampung', src: 'assets/menu/nasi-goreng-kampung.jpg' },
  { id: 'miso-kampung', label: 'Miso Kampung', src: 'assets/menu/miso-kampung.jpg' },
  { id: 'americano', label: 'Americano', src: 'assets/americano.jpg' },
  { id: 'gorengan', label: 'Aneka Gorengan', src: 'assets/aneka gorengan.jpg' }
];

function getMenuImage(item) {
  if (!item) return '';
  if (item.img && String(item.img).trim()) return String(item.img).trim();
  const name = String(item.n || item.nama || '').toLowerCase();
  if (!name) return '';
  if (name.includes('sanger')) return 'assets/menu/sanger.jpg';
  if (name.includes('popice') || name.includes('pop ice')) return 'assets/menu/popice.jpg';
  if ((name.includes('nasi goreng') || name.includes('nasgor')) && name.includes('seafood')) {
    return 'assets/menu/nasi-goreng-seafood.jpg';
  }
  if (name.includes('seafood')) return 'assets/menu/nasi-goreng-seafood.jpg';
  if (name.includes('nasi goreng') || name.includes('nasgor')) return 'assets/menu/nasi-goreng-kampung.jpg';
  if (name.includes('miso')) return 'assets/menu/miso-kampung.jpg';
  if (name.includes('americano')) return 'assets/americano.jpg';
  if (name.includes('gorengan')) return 'assets/aneka gorengan.jpg';
  return '';
}

function getMerchantStores() {
  const users = getUsers().filter(u => resolveAccountRole(u) === 'pemilik');
  const cLoc = getCustomerLocation();
  return users.map(u => {
    const st = loadState(u.email);
    const stokByMenu = {};
    (st.stok || []).forEach(s => {
      if (s && s.menuId) stokByMenu[s.menuId] = s.s;
    });
    const items = (st.menu || []).filter(Boolean).map(m => {
      const safeItem = {
        id: m.id,
        n: String(m.n || m.nama || 'Menu UMKM'),
        c: String(m.c || 'Umum'),
        p: Number(m.p) || 0,
        u: String(m.u || ''),
        img: m.img || '',
        stok: typeof stokByMenu[m.id] === 'number' ? stokByMenu[m.id] : null
      };
      safeItem.img = getMenuImage(safeItem);
      return safeItem;
    });
    const location = getMerchantLocation(u, st);
    const deliveryInfo = getStoreDeliveryInfo(location, cLoc);
    return {
      email: u.email,
      toko: String(u.usaha || u.nama || 'Toko UMKM'),
      pemilik: String(u.nama || 'Pemilik UMKM'),
      jenis: String(u.jenisUsaha || 'UMKM'),
      location,
      distanceKm: deliveryInfo.distanceKm,
      canDelivery: deliveryInfo.canDelivery,
      items
    };
  });
}

function getAllMerchantMenus() {
  const items = [];
  getMerchantStores().forEach(store => {
    store.items.forEach(m => {
      items.push({
        n: m.n,
        k: 'Menu UMKM',
        d: `${store.toko} • ${m.c}`,
        toko: store.toko,
        p: m.p,
        stok: m.stok
      });
    });
  });
  return items;
}

const state = loadState();

const rp = n => 'Rp' + Math.round(n).toLocaleString('id-ID');
const escHtml = s =>
  String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
const stat = (l, v) => `<div class="card stat"><small>${l}</small><b>${v}</b></div>`;
const chart = (items, max, fmt) => {
  const safeMax = max > 0 ? max : 1;
  return `<div class="chart">${items
    .map(([l, v]) => {
      const h = v > 0 ? Math.max(8, Math.round((v / safeMax) * 160)) : 4;
      return `<div title="${escHtml(l)}: ${fmt(v)}"><span style="height:${h}px;opacity:${v > 0 ? '.88' : '.2'}"></span><div>${escHtml(l)}</div></div>`;
    })
    .join('')}</div>`;
};
const pkg = (n, d, p) =>
  `<div class="card"><b>${escHtml(n)}</b><div class="muted">${escHtml(d)}</div><div class="row" style="justify-content:space-between;margin-top:14px"><span class="price">Mulai ${rp(p)}</span><button class="btn s" onclick="addCart('${n.replace(/'/g, "\\'")}',${p})">Pesan</button></div></div>`;

function updateCartBadge() {
  const el = document.getElementById('cc');
  if (el) el.textContent = state.cart.reduce((a, b) => a + b.q, 0);
}

function toast(msg) {
  if (state.settings && state.settings.notifications === false) return;
  const t = document.getElementById('t');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove('on'), 2200);
}

function addCart(n, p, toko) {
  const cleanToko = toko || '';
  const item = state.cart.find(x => x.n === n && (x.toko || '') === cleanToko);
  if (item) item.q++;
  else state.cart.push({ n, p, q: 1, toko: cleanToko });
  saveState(state);
  updateCartBadge();
  toast(n + (cleanToko ? ' (' + cleanToko + ')' : '') + ' ditambahkan ke keranjang');
}

function openBusinessModal() {
  let modal = document.getElementById('biz-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'biz-modal';
    modal.className = 'modal';
    modal.onclick = e => {
      if (e.target === modal) modal.remove();
    };
    document.body.appendChild(modal);
  }
  modal.innerHTML = `
    <div class="card mbox">
      <div class="row" style="justify-content:space-between;margin:0">
        <b style="font-size:18px">Daftarkan Usaha Kamu</b>
        <button class="btn g s" onclick="document.getElementById('biz-modal').remove()">✕ Tutup</button>
      </div>
      <div class="muted" style="margin-top:6px">Setelah mendaftarkan usaha, kamu dapat mengakses fitur lengkap: Dashboard Usaha, Analisis Lokasi, Rekomendasi, Kasir (POS), Manajemen Stok, dan Laporan Pendapatan.</div>
      <div id="biz-err"></div>
      <form class="auth-form" id="biz-form" novalidate>
        <div class="field">
          <label for="biz-name">Nama usaha</label>
          <input id="biz-name" type="text" placeholder="Contoh: Kedai Kopi Nusantara" required>
        </div>
        <div class="field">
          <label for="biz-type">Jenis usaha</label>
          <select id="biz-type">
            <option value="Kuliner / Makanan & Minuman">Kuliner / Makanan & Minuman</option>
            <option value="Kedai Kopi / Kafe">Kedai Kopi / Kafe</option>
            <option value="Laundry">Laundry</option>
            <option value="Retail / Toko">Retail / Toko</option>
            <option value="Jasa">Jasa</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>
        <div class="field">
          <label for="biz-loc">Lokasi usaha</label>
          <select id="biz-loc">
            ${AREA_LOCATIONS.map(a => `<option value="${a.id}">${escHtml(a.name)} — ${escHtml(a.province)}</option>`).join('')}
          </select>
        </div>
        <div class="row" style="justify-content:flex-end;margin-top:6px">
          <button type="button" class="btn g s" onclick="document.getElementById('biz-modal').remove()">Batal</button>
          <button type="submit" class="btn s">Simpan & Aktifkan</button>
        </div>
      </form>
    </div>
  `;
  const form = document.getElementById('biz-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const nama = document.getElementById('biz-name').value.trim();
      const jenis = document.getElementById('biz-type').value;
      const lokasiId = document.getElementById('biz-loc')?.value || 'medan-kota';
      const res = activateBusiness(nama, jenis, lokasiId);
      if (!res.ok) {
        document.getElementById('biz-err').innerHTML = `<div class="alert err">${escHtml(res.message)}</div>`;
        return;
      }
      location.reload();
    });
  }
}

function getAllConsultations() {
  try {
    const raw = localStorage.getItem(CONSULTATIONS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveAllConsultations(list) {
  try {
    localStorage.setItem(CONSULTATIONS_KEY, JSON.stringify(list));
  } catch (e) {}
  if (typeof UsahaCerdasDB !== 'undefined' && UsahaCerdasDB.isConfigured() && UsahaCerdasDB.getConfig().autoSync) {
    UsahaCerdasDB.syncConsultations(list).catch(() => {});
  }
}

function getConsultantBookings(user) {
  const u = user || getCurrentUser();
  if (!u) return [];
  const email = (u.email || '').toLowerCase();
  return getAllConsultations().filter(c => (c.consultantEmail || '').toLowerCase() === email);
}

function getClientBookings(email) {
  const target = (email || (getCurrentUser() && getCurrentUser().email) || '').toLowerCase();
  if (!target) return [];
  return getAllConsultations().filter(c => (c.clientEmail || '').toLowerCase() === target);
}

function updateConsultation(id, updater) {
  const list = getAllConsultations();
  const idx = list.findIndex(c => c.id === id);
  if (idx < 0) return null;
  updater(list[idx]);
  list[idx].updatedAt = new Date().toISOString();
  saveAllConsultations(list);
  return list[idx];
}

function getAllConsultantServices() {
  const consultants = getUsers().filter(u => resolveAccountRole(u) === 'konsultan');
  const out = [];
  consultants.forEach(c => {
    const st = loadState(c.email);
    const srvs = Array.isArray(st.services) && st.services.length
      ? st.services.filter(s => s.aktif !== false)
      : [
          {
            id: 'ksrv-def-' + c.email,
            title: `Konsultasi ${c.bidang || 'Pendamping UMKM'}`,
            bidang: c.bidang || 'Pendamping UMKM',
            durasi: c.durasi || 60,
            tarif: c.tarif || 150000,
            jadwal: 'Senin – Jumat, 09.00 – 17.00 WIB',
            desc: c.bio || `Pendampingan bisnis online bersama ${c.nama}.`,
            aktif: true
          }
        ];
    srvs.forEach(s => {
      out.push({
        ...s,
        consultantName: c.nama,
        consultantEmail: c.email.toLowerCase(),
        consultantBio: c.bio || ''
      });
    });
  });
  return out;
}

function openProfileModal() {
  const user = getCurrentUser();
  if (!user) return;
  let modal = document.getElementById('profile-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'profile-modal';
    modal.className = 'modal';
    modal.onclick = e => {
      if (e.target === modal) modal.remove();
    };
    document.body.appendChild(modal);
  }
  const role = userRole(user);
  modal.innerHTML = `
    <div class="card mbox">
      <div class="row" style="justify-content:space-between;margin:0">
        <b style="font-size:18px">Profil Akun</b>
        <button class="btn g s" onclick="document.getElementById('profile-modal').remove()">✕ Tutup</button>
      </div>
      <div style="margin-top:14px">
        <div class="item"><span class="muted">Nama</span><b>${escHtml(user.nama)}</b></div>
        <div class="item"><span class="muted">Email</span><span>${escHtml(user.email)}</span></div>
        <div class="item"><span class="muted">Mode Akun</span><span class="tag ${role === 'pemilik' || role === 'konsultan' ? '' : 'w'}">${roleLabel(role)}</span></div>
        ${role === 'pemilik' ? `<div class="item"><span class="muted">Nama Usaha</span><b>${escHtml(user.usaha)}</b></div>` : ''}
        ${role === 'pemilik' && user.jenisUsaha ? `<div class="item"><span class="muted">Jenis Usaha</span><span>${escHtml(user.jenisUsaha)}</span></div>` : ''}
        ${role === 'konsultan' ? `<div class="item"><span class="muted">Bidang Keahlian</span><b>${escHtml(user.bidang || 'Pendamping UMKM')}</b></div>` : ''}
      </div>
      <div class="row" style="justify-content:flex-end;margin-top:18px">
        <a class="btn g s" href="pengaturan.html">Pengaturan</a>
        ${role !== 'pemilik' && role !== 'konsultan' ? `<button class="btn s" onclick="document.getElementById('profile-modal').remove();openBusinessModal()">+ Daftarkan Usaha</button>` : ''}
        <button class="btn g s" onclick="logout()">Keluar</button>
      </div>
    </div>
  `;
}

function renderRoleLocked(featureName, role) {
  const main = document.getElementById('main');
  if (!main) return;
  const isCust = role === 'pemesan';
  const isKons = role === 'konsultan';
  main.innerHTML = `
    <div class="card empty" style="max-width:560px;margin:32px auto">
      <span class="tag w">${isKons ? 'Khusus Akun Usaha / Pemesan' : isCust ? 'Khusus Akun Usaha' : 'Khusus Pemilik Usaha'}</span>
      <h3>Fitur ${escHtml(featureName)} Tidak Tersedia untuk Mode Ini</h3>
      <p class="muted">${isKons
        ? 'Kamu masuk sebagai <b>Konsultan Bisnis</b>. Gunakan menu khusus konsultan (Dashboard Konsultan, Permintaan Konsultasi, Layanan & Jadwal, Daftar Klien) untuk mendampingi UMKM.'
        : isCust
          ? 'Saat ini kamu masuk sebagai <b>Pengguna / Pemesan</b>. Kamu dapat memesan produk, menu UMKM, dan jasa di <b>Etalase Digital</b> serta <b>Konsultasi</b>, atau daftarkan usahamu jika ingin mengelola bisnis.'
          : 'Saat ini akun kamu berstatus <b>belum memiliki usaha</b>. Kamu dapat menggunakan <b>Dashboard</b>, <b>Analisis Lokasi</b>, <b>Rekomendasi</b>, dan <b>Konsultasi</b> terlebih dahulu, atau daftarkan usahamu sekarang untuk membuka fitur ini.'}</p>
      <div class="row" style="justify-content:center;margin-top:18px">
        <a class="btn g" href="${isKons ? 'dashboard-konsultan.html' : isCust ? 'etalase.html' : 'dashboard.html'}">${isKons ? 'Ke Dashboard Konsultan' : isCust ? 'Ke Etalase Digital' : 'Kembali ke Dashboard'}</a>
        ${!isKons ? `<button class="btn" onclick="openBusinessModal()">Daftarkan Usaha Sekarang</button>` : ''}
      </div>
    </div>
  `;
}

function getDashboardThemeClass(user) {
  const role = userRole(user);
  if (role === 'pemesan') return 'theme-pemesan';
  if (role === 'calon') return 'theme-calon';
  if (role === 'konsultan') return 'theme-jasa';

  const jenis = String((user && user.jenisUsaha) || '').toLowerCase();
  const nama = String((user && user.usaha) || '').toLowerCase();

  if (jenis.includes('kopi') || jenis.includes('kafe')) return 'theme-kopi';
  if (jenis.includes('laundry')) return 'theme-laundry';
  if (jenis.includes('kuliner') || jenis.includes('makanan')) return 'theme-kuliner';
  if (jenis.includes('retail') || jenis.includes('toko')) return 'theme-retail';
  if (jenis.includes('jasa')) return 'theme-jasa';

  // Deteksi otomatis berdasarkan nama usaha bila jenisUsaha belum diisi
  if (/(kopi|kafe|cafe|coffee)/.test(nama)) return 'theme-kopi';
  if (/(laundry|londri|cuci)/.test(nama)) return 'theme-laundry';
  if (/(warung|miso|bakso|ayam|makan|kuliner|soto|nasi|mie|resto|kedai)/.test(nama)) return 'theme-kuliner';
  if (/(salon|barber|bengkel|servis|service|jasa)/.test(nama)) return 'theme-jasa';
  return 'theme-retail';
}

function initLayout(activeId, options) {
  const opts = options || {};
  const user = requireAuth(opts.guestRedirect);
  if (!user) return false;

  const role = userRole(user);
  const wrap = document.querySelector('.wrap');
  const allowThemeBg = !state.settings || state.settings.themeBg !== false;
  if (wrap && allowThemeBg && wrap.classList && typeof wrap.classList.add === 'function') {
    if (activeId === 'etal') {
      wrap.classList.add('themed', 'theme-etalase');
    } else if (activeId === 'delivery') {
      wrap.classList.add('themed', 'theme-delivery');
    } else if (activeId === 'home' || activeId === 'dash' || activeId === 'dash_k') {
      const themeCls = getDashboardThemeClass(user);
      wrap.classList.add('themed', themeCls);
    }
  }
  const nav = document.getElementById('nav');
  if (nav) {
    const pendingInCount =
      role === 'pemilik'
        ? getMerchantOrders(user).filter(o => o.status === 'Menunggu' || o.status === 'Diproses').length
        : 0;
    const pendingKonsulCount =
      role === 'konsultan'
        ? getConsultantBookings(user).filter(c => c.status === 'Menunggu').length
        : 0;
    const visibleNav = NAV_ALL.filter(([, , , roles]) => roles.includes(role));
    nav.innerHTML = visibleNav
      .map(([id, label, href]) => {
        const badgeCount = id === 'orders_in' ? pendingInCount : id === 'req_k' ? pendingKonsulCount : 0;
        const badge =
          badgeCount > 0
            ? ` <span class="tag" style="margin-left:4px;padding:1px 7px;font-size:11px">${badgeCount}</span>`
            : '';
        return `<a class="${activeId === id ? 'on' : ''}" href="${href}">${label}${badge}</a>`;
      })
      .join('');
  }

  const hr = document.querySelector('.hr');
  if (hr) {
    hr.innerHTML = `
      ${role !== 'konsultan' ? `<a href="keranjang.html">🛒 Keranjang (<span id="cc">0</span>)</a>` : `<a href="permintaan-konsultasi.html">📅 Permintaan Sesi</a>`}
      <button type="button" class="user-btn" onclick="openProfileModal()">👤 ${escHtml(user.nama)}</button>
      <button type="button" class="btn g s" onclick="logout()">Keluar</button>
    `;
  }

  updateCartBadge();

  const searchInput = document.getElementById('global-search');
  if (searchInput) {
    if (role === 'konsultan') {
      searchInput.placeholder = 'Cari permintaan sesi atau klien...';
    } else if (role === 'calon') {
      searchInput.placeholder = 'Cari paket konsultasi usaha...';
    } else if (role === 'pemesan') {
      searchInput.placeholder = 'Cari produk UMKM atau nama toko...';
    }
    searchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const q = searchInput.value.trim();
        if (role === 'konsultan') {
          location.href = 'permintaan-konsultasi.html';
        } else {
          location.href = q ? 'etalase.html?q=' + encodeURIComponent(q) : 'etalase.html';
        }
      }
    });
  }

  if (Array.isArray(opts.allowedRoles) && !opts.allowedRoles.includes(role)) {
    renderRoleLocked(opts.featureName || 'Usaha', role);
    return false;
  }

  if (opts.requiresBusiness && role !== 'pemilik') {
    renderRoleLocked(opts.featureName || 'Usaha', role);
    return false;
  }

  if (typeof initAmbientParticles === 'function') {
    initAmbientParticles();
  }

  return true;
}

function initAmbientParticles() {
  if (typeof document === 'undefined' || !document.body || typeof document.createElement !== 'function') return;
  if (document.getElementById('uc-particles')) return;
  const wrap = document.createElement('div');
  wrap.id = 'uc-particles';
  wrap.className = 'uc-particles';
  wrap.setAttribute('aria-hidden', 'true');
  const glyphs = ['❄', '✻', '•', '❄', '•', '✻'];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('span');
    const isDot = glyphs[i % glyphs.length] === '•';
    el.className = 'uc-flake' + (isDot ? ' uc-dot' : '');
    if (!isDot) {
      el.textContent = glyphs[i % glyphs.length];
      el.style.fontSize = (10 + (i % 4) * 3) + 'px';
    }
    el.style.left = ((i * 5.7 + (i % 3) * 2) % 98) + '%';
    el.style.setProperty('--dur', (8 + (i % 6) * 2.2) + 's');
    el.style.setProperty('--del', (-1 * ((i * 1.3) % 9)) + 's');
    el.style.setProperty('--drift', ((i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 10)) + 'px');
    wrap.appendChild(el);
  }
  document.body.appendChild(wrap);
}

const _heroTimers = {};

function buildHeroShowcase(containerId, slides, spotlights) {
  const host = typeof document !== 'undefined' ? document.getElementById(containerId) : null;
  if (!host || !Array.isArray(slides) || !slides.length) return;
  if (_heroTimers[containerId]) {
    clearInterval(_heroTimers[containerId]);
    delete _heroTimers[containerId];
  }

  let idx = 0;
  const spots = Array.isArray(spotlights) && spotlights.length ? spotlights : [];

  function draw() {
    const s = slides[idx % slides.length];
    const sp = spots.length ? spots[idx % spots.length] : null;
    host.innerHTML = `
      <div class="hero-showcase">
        <div class="hero-slider">
          <div class="hero-slide-bg" style="background-image:url('${escHtml(s.bg || 'assets/bg-umum.jpg')}')"></div>
          <div class="hero-slide-scrim"></div>
          <div class="hero-slide-body">
            ${s.badge ? `<span class="tag">${escHtml(s.badge)}</span>` : ''}
            <h1>${escHtml(s.title)}</h1>
            <p>${escHtml(s.desc)}</p>
            <div class="row" style="margin-top:0">
              ${s.cta1 ? `<a class="btn w" href="${s.cta1.href}" ${s.cta1.onclick ? `onclick="${s.cta1.onclick}"` : ''}>${escHtml(s.cta1.label)}</a>` : ''}
              ${s.cta2 ? `<a class="btn g" href="${s.cta2.href}" ${s.cta2.onclick ? `onclick="${s.cta2.onclick}"` : ''}>${escHtml(s.cta2.label)}</a>` : ''}
            </div>
          </div>
          ${s.footTitle ? `<div class="hero-slide-foot"><b>${escHtml(s.footTitle)}</b><span>${escHtml(s.footSub || '')}</span></div>` : ''}
          <button type="button" class="hero-arrow prev" aria-label="Slide sebelumnya" data-act="prev">‹</button>
          <button type="button" class="hero-arrow next" aria-label="Slide berikutnya" data-act="next">›</button>
          <div class="hero-dots">
            ${slides.map((_, i) => `<button type="button" class="hero-dot ${i === idx ? 'on' : ''}" aria-label="Slide ${i + 1}" data-dot="${i}"></button>`).join('')}
          </div>
          <div class="hero-prog"><i key="${idx}"></i></div>
        </div>
        ${sp ? `
          <div class="spot-card">
            ${sp.img ? `<img class="spot-img" src="${escHtml(sp.img)}" alt="${escHtml(sp.title)}">` : `<div class="spot-img-empty">${sp.icon || '◈'}</div>`}
            <div class="spot-body">
              <div><span class="tag ${sp.tagClass || ''}">${escHtml(sp.tag || 'Unggulan UMKM')}</span></div>
              <div class="spot-title">${escHtml(sp.title)}</div>
              ${sp.price ? `<div class="spot-price">${escHtml(sp.price)}</div>` : ''}
              <div class="spot-meta">${escHtml(sp.meta || '')}</div>
              <div style="margin-top:auto;padding-top:10px">
                <a class="btn" style="width:100%" href="${sp.href || '#'}" ${sp.onclick ? `onclick="${sp.onclick}"` : ''}>${escHtml(sp.cta || 'Lihat Detail')}</a>
              </div>
            </div>
          </div>
        ` : ''}
      </div>
    `;
    host.querySelectorAll('[data-act="prev"]').forEach(b => (b.onclick = () => go(idx - 1)));
    host.querySelectorAll('[data-act="next"]').forEach(b => (b.onclick = () => go(idx + 1)));
    host.querySelectorAll('[data-dot]').forEach(b => (b.onclick = () => go(+b.dataset.dot)));
  }

  function go(next) {
    idx = (next + slides.length) % slides.length;
    draw();
  }

  draw();
  _heroTimers[containerId] = setInterval(() => go(idx + 1), 5500);
}
