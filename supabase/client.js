// ============================================================================
// UsahaCerdas - Modul Koneksi & Sinkronisasi Database Supabase (Terpisah)
// Menggunakan Supabase PostgREST API (tanpa bundler/npm, siap di Laragon & web statis)
// ============================================================================

(function (global) {
  const CFG_STORAGE_KEY = 'usahacerdas_supabase_cfg_v1';

  function getConfig() {
    const fileCfg = global.USAHACERDAS_SUPABASE_CONFIG || {};
    let saved = {};
    try {
      const raw = localStorage.getItem(CFG_STORAGE_KEY);
      if (raw) saved = JSON.parse(raw) || {};
    } catch (e) {}
    return {
      url: String(saved.url || fileCfg.url || '').trim().replace(/\/+$/, ''),
      anonKey: String(saved.anonKey || fileCfg.anonKey || '').trim(),
      autoSync: saved.autoSync !== undefined ? Boolean(saved.autoSync) : fileCfg.autoSync !== false
    };
  }

  function saveConfig({ url, anonKey, autoSync }) {
    const clean = {
      url: String(url || '').trim().replace(/\/+$/, ''),
      anonKey: String(anonKey || '').trim(),
      autoSync: autoSync !== false
    };
    try {
      localStorage.setItem(CFG_STORAGE_KEY, JSON.stringify(clean));
    } catch (e) {}
    return clean;
  }

  function clearConfig() {
    try {
      localStorage.removeItem(CFG_STORAGE_KEY);
    } catch (e) {}
  }

  function isConfigured() {
    const cfg = getConfig();
    return Boolean(cfg.url && cfg.anonKey && /^https?:\/\//i.test(cfg.url));
  }

  async function request(table, options) {
    const cfg = getConfig();
    if (!isConfigured()) {
      return { ok: false, error: 'Supabase belum dikonfigurasi (isi URL & Anon Key terlebih dahulu).' };
    }
    const opts = options || {};
    const method = opts.method || 'GET';
    const query = opts.query ? '?' + opts.query : '';
    const endpoint = `${cfg.url}/rest/v1/${table}${query}`;
    const headers = {
      apikey: cfg.anonKey,
      'Content-Type': 'application/json'
    };
    if (!cfg.anonKey.startsWith('sb_')) {
      headers.Authorization = 'Bearer ' + cfg.anonKey;
    }
    if (opts.prefer) headers.Prefer = opts.prefer;

    try {
      const res = await fetch(endpoint, {
        method,
        headers,
        body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined
      });
      const text = await res.text();
      let data = null;
      try {
        data = text ? JSON.parse(text) : null;
      } catch (e) {
        data = text;
      }
      if (!res.ok) {
        const msg = (data && (data.message || data.hint || data.details)) || `HTTP ${res.status}`;
        return { ok: false, status: res.status, error: msg };
      }
      return { ok: true, status: res.status, data };
    } catch (err) {
      return { ok: false, error: err && err.message ? err.message : 'Gagal terhubung ke Supabase' };
    }
  }

  async function upsertRows(table, rows, onConflict) {
    if (!Array.isArray(rows) || !rows.length) return { ok: true, data: [] };
    const query = onConflict ? 'on_conflict=' + encodeURIComponent(onConflict) : '';
    return request(table, {
      method: 'POST',
      query,
      prefer: 'resolution=merge-duplicates,return=minimal',
      body: rows
    });
  }

  async function testConnection() {
    if (!isConfigured()) {
      return { ok: false, message: 'URL atau Anon Key Supabase belum diisi.' };
    }
    const res = await request('users_profile', { method: 'GET', query: 'select=email&limit=1' });
    if (!res.ok) {
      return {
        ok: false,
        message: 'Koneksi gagal: ' + res.error + ' (pastikan supabase/schema.sql sudah dijalankan).'
      };
    }
    return { ok: true, message: 'Terhubung ke Supabase PostgreSQL dengan sukses!' };
  }

  // Konversi user lokal -> baris tabel users_profile
  function mapUserToRow(u) {
    const role = typeof resolveAccountRole === 'function' ? resolveAccountRole(u) : (u.role || 'pemesan');
    return {
      email: String(u.email || '').trim().toLowerCase(),
      password_hash: typeof hashPassword === 'function' ? hashPassword(u.password || '') : String(u.password || ''),
      nama: String(u.nama || ''),
      role,
      has_business: role === 'pemilik',
      usaha: String(u.usaha || ''),
      jenis_usaha: String(u.jenisUsaha || ''),
      lokasi_nama: (u.lokasi && u.lokasi.name) || '',
      lokasi_provinsi: (u.lokasi && u.lokasi.province) || '',
      lokasi_lat: u.lokasi && typeof u.lokasi.lat === 'number' ? u.lokasi.lat : null,
      lokasi_lon: u.lokasi && typeof u.lokasi.lon === 'number' ? u.lokasi.lon : null,
      bidang_konsultan: String(u.bidang || ''),
      tarif_konsultan: Math.round(+u.tarif || 0),
      durasi_konsultan: Math.round(+u.durasi || 60),
      bio_konsultan: String(u.bio || '')
    };
  }

  function mapOrderToRow(o) {
    return {
      no_pesanan: String(o.no),
      parent_no: o.parentNo || o.no,
      customer_email: String(o.customerEmail || '').toLowerCase(),
      customer_name: String(o.nama || o.customerName || ''),
      customer_telp: String(o.telp || ''),
      customer_alamat: String(o.alamat || ''),
      merchant_email: String(o.merchantEmail || '').toLowerCase(),
      toko: String(o.toko || 'UsahaCerdas'),
      items: Array.isArray(o.items) ? o.items : [],
      subtotal: Math.round(+o.subtotal || 0),
      ongkir: Math.round(+o.ongkir || 0),
      total: Math.round(+o.total || 0),
      status: o.status || 'Menunggu',
      step: Math.min(4, Math.max(1, Math.round(+o.step || 1))),
      delivery_method: o.deliveryMethod || 'instan',
      delivery_label: String(o.deliveryLabel || 'Kurir Instan'),
      eta: String(o.eta || ''),
      courier: String(o.courier || ''),
      meet_link: String(o.meetLink || ''),
      payment_method: String(o.paymentMethod || 'QRIS'),
      payment_status: String(o.paymentStatus || 'Lunas'),
      payment_ref: String(o.paymentRef || ''),
      synced_to_merchant: Boolean(o.syncedToMerchant)
    };
  }

  function mapConsultToRow(c) {
    return {
      kode_booking: String(c.id),
      consultant_email: String(c.consultantEmail || '').toLowerCase(),
      consultant_name: String(c.consultantName || ''),
      client_email: String(c.clientEmail || '').toLowerCase(),
      client_name: String(c.clientName || ''),
      client_usaha: String(c.clientUsaha || ''),
      service_title: String(c.serviceTitle || ''),
      bidang: String(c.bidang || ''),
      durasi: Math.round(+c.durasi || 60),
      tarif: Math.round(+c.tarif || 150000),
      schedule: String(c.schedule || ''),
      topic: String(c.topic || ''),
      status: c.status || 'Menunggu',
      meet_link: String(c.meetLink || ''),
      notes: String(c.notes || '')
    };
  }

  async function syncUsers(users) {
    if (!isConfigured() || !Array.isArray(users) || !users.length) return { ok: true };
    return upsertRows('users_profile', users.map(mapUserToRow), 'email');
  }

  async function syncAccountState(email, st) {
    if (!isConfigured() || !email || !st) return { ok: true };
    const cleanEmail = email.toLowerCase();
    const tasks = [];

    if (Array.isArray(st.menu) && st.menu.length) {
      tasks.push(
        upsertRows(
          'menu_produk',
          st.menu.map(m => ({
            client_id: String(m.id),
            owner_email: cleanEmail,
            nama: String(m.n || ''),
            kategori: String(m.c || 'Produk'),
            harga: Math.round(+m.p || 0),
            satuan: String(m.u || 'unit'),
            aktif: true
          })),
          'client_id'
        )
      );
    }

    if (Array.isArray(st.stok) && st.stok.length) {
      tasks.push(
        upsertRows(
          'manajemen_stok',
          st.stok.map(s => ({
            client_id: String(s.id || 'st-' + s.k),
            owner_email: cleanEmail,
            menu_client_id: s.menuId || null,
            sku: String(s.k || 'SKU'),
            nama: String(s.n || ''),
            kategori: String(s.c || 'Bahan baku'),
            satuan: String(s.u || 'unit'),
            jumlah: Math.max(0, Math.round(+s.s || 0)),
            batas_menipis: Math.max(1, Math.round(+s.m || 5)),
            harga_satuan: Math.max(0, Math.round(+s.h || 0))
          })),
          'client_id'
        )
      );
    }

    if (Array.isArray(st.history) && st.history.length) {
      tasks.push(
        upsertRows(
          'transaksi_pos',
          st.history.map(h => ({
            kode_transaksi: String(h.id),
            owner_email: cleanEmail,
            metode_bayar: String(h.pay || 'Tunai'),
            total: Math.round(+h.total || 0),
            items: Array.isArray(h.items) ? h.items : [],
            tanggal: h.date || new Date().toISOString()
          })),
          'kode_transaksi'
        )
      );
    }

    if (st.delivery && (st.delivery.alamat || st.delivery.telp || st.delivery.areaId)) {
      tasks.push(
        upsertRows(
          'alamat_delivery',
          [
            {
              customer_email: cleanEmail,
              area_id: st.delivery.areaId || 'medan-kota',
              area_name: st.delivery.areaName || 'Medan Kota',
              lat: typeof st.delivery.lat === 'number' ? st.delivery.lat : 3.5897,
              lon: typeof st.delivery.lon === 'number' ? st.delivery.lon : 98.6592,
              nama_penerima: st.delivery.nama || '',
              telp: st.delivery.telp || '',
              alamat: st.delivery.alamat || '',
              catatan: st.delivery.catatan || '',
              default_method: st.delivery.method || 'instan'
            }
          ],
          'customer_email'
        )
      );
    }

    if (Array.isArray(st.services) && st.services.length) {
      tasks.push(
        upsertRows(
          'layanan_konsultan',
          st.services.map(s => ({
            client_id: String(s.id),
            consultant_email: cleanEmail,
            judul: String(s.title || ''),
            bidang: String(s.bidang || 'Pendamping UMKM'),
            durasi: Math.max(30, Math.round(+s.durasi || 60)),
            tarif: Math.max(0, Math.round(+s.tarif || 150000)),
            jadwal: String(s.jadwal || ''),
            deskripsi: String(s.desc || ''),
            aktif: s.aktif !== false
          })),
          'client_id'
        )
      );
    }

    const results = await Promise.all(tasks);
    const failed = results.find(r => !r.ok);
    return failed || { ok: true };
  }

  async function syncOrders(orders) {
    if (!isConfigured() || !Array.isArray(orders) || !orders.length) return { ok: true };
    const valid = orders.filter(o => o && o.no && o.customerEmail);
    return upsertRows('pesanan_delivery', valid.map(mapOrderToRow), 'no_pesanan');
  }

  async function syncConsultations(bookings) {
    if (!isConfigured() || !Array.isArray(bookings) || !bookings.length) return { ok: true };
    const valid = bookings.filter(c => c && c.id && c.consultantEmail && c.clientEmail);
    return upsertRows('booking_konsultasi', valid.map(mapConsultToRow), 'kode_booking');
  }

  // Push seluruh data localStorage ke Supabase sekaligus
  async function pushAllFromLocal() {
    if (!isConfigured()) return { ok: false, message: 'Supabase belum dikonfigurasi.' };
    const users = typeof getUsers === 'function' ? getUsers() : [];
    const rUsers = await syncUsers(users);
    if (!rUsers.ok) return { ok: false, message: 'Gagal sinkron akun: ' + rUsers.error };

    for (const u of users) {
      const st = typeof loadState === 'function' ? loadState(u.email) : null;
      if (st) {
        const rSt = await syncAccountState(u.email, st);
        if (!rSt.ok) return { ok: false, message: 'Gagal sinkron data usaha (' + u.email + '): ' + rSt.error };
      }
    }

    const orders = typeof getAllOrders === 'function' ? getAllOrders() : [];
    const rOrd = await syncOrders(orders);
    if (!rOrd.ok) return { ok: false, message: 'Gagal sinkron pesanan: ' + rOrd.error };

    const bookings = typeof getAllConsultations === 'function' ? getAllConsultations() : [];
    const rBook = await syncConsultations(bookings);
    if (!rBook.ok) return { ok: false, message: 'Gagal sinkron konsultasi: ' + rBook.error };

    return {
      ok: true,
      message: `Sinkronisasi ke Supabase berhasil (${users.length} akun, ${orders.length} pesanan, ${bookings.length} sesi konsultasi).`
    };
  }

  // Pull seluruh data dari Supabase ke cache lokal browser
  async function pullAllToLocal() {
    if (!isConfigured()) return { ok: false, message: 'Supabase belum dikonfigurasi.' };

    const [rUsers, rMenu, rStok, rPos, rOrd, rSrv, rBook, rAddr] = await Promise.all([
      request('users_profile', { query: 'select=*' }),
      request('menu_produk', { query: 'select=*' }),
      request('manajemen_stok', { query: 'select=*' }),
      request('transaksi_pos', { query: 'select=*&order=tanggal.asc' }),
      request('pesanan_delivery', { query: 'select=*&order=created_at.asc' }),
      request('layanan_konsultan', { query: 'select=*' }),
      request('booking_konsultasi', { query: 'select=*&order=created_at.asc' }),
      request('alamat_delivery', { query: 'select=*' })
    ]);

    if (!rUsers.ok) return { ok: false, message: 'Gagal mengambil data dari Supabase: ' + rUsers.error };

    const users = (rUsers.data || []).map(row => ({
      nama: row.nama,
      email: row.email,
      password: row.password_hash,
      role: row.role,
      hasBusiness: row.role === 'pemilik',
      usaha: row.usaha || '',
      jenisUsaha: row.jenis_usaha || '',
      lokasi:
        typeof row.lokasi_lat === 'number' && typeof row.lokasi_lon === 'number'
          ? { name: row.lokasi_nama || 'Medan', province: row.lokasi_provinsi || '', lat: row.lokasi_lat, lon: row.lokasi_lon }
          : null,
      bidang: row.bidang_konsultan || '',
      tarif: row.tarif_konsultan || 0,
      durasi: row.durasi_konsultan || 60,
      bio: row.bio_konsultan || '',
      createdAt: row.created_at
    }));
    if (users.length && typeof saveUsers === 'function') {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    users.forEach(u => {
      const em = u.email.toLowerCase();
      const st = typeof loadState === 'function' ? loadState(em) : {};
      st.menu = (rMenu.data || [])
        .filter(m => m.owner_email === em && m.aktif !== false)
        .map(m => ({ id: m.client_id || m.id, n: m.nama, c: m.kategori, p: m.harga, u: m.satuan || 'unit' }));
      st.stok = (rStok.data || [])
        .filter(s => s.owner_email === em)
        .map(s => ({
          id: s.client_id || s.id,
          menuId: s.menu_client_id || null,
          n: s.nama,
          k: s.sku,
          c: s.kategori,
          u: s.satuan || 'unit',
          s: s.jumlah,
          m: s.batas_menipis,
          h: s.harga_satuan
        }));
      st.history = (rPos.data || [])
        .filter(h => h.owner_email === em)
        .map(h => ({ id: h.kode_transaksi, date: h.tanggal, pay: h.metode_bayar, total: h.total, items: h.items || [] }));
      st.trx = st.history.length;
      st.omzet = st.history.reduce((a, b) => a + (b.total || 0), 0);
      st.services = (rSrv.data || [])
        .filter(s => s.consultant_email === em)
        .map(s => ({
          id: s.client_id || s.id,
          title: s.judul,
          bidang: s.bidang,
          durasi: s.durasi,
          tarif: s.tarif,
          jadwal: s.jadwal,
          desc: s.deskripsi,
          aktif: s.aktif !== false
        }));
      const addr = (rAddr.data || []).find(a => a.customer_email === em);
      if (addr) {
        st.delivery = {
          ...(st.delivery || {}),
          areaId: addr.area_id,
          areaName: addr.area_name,
          lat: addr.lat,
          lon: addr.lon,
          nama: addr.nama_penerima,
          telp: addr.telp,
          alamat: addr.alamat,
          catatan: addr.catatan,
          method: addr.default_method || 'instan'
        };
      }
      localStorage.setItem(getStateKey(em), JSON.stringify(st));
    });

    const orders = (rOrd.data || []).map(o => ({
      no: o.no_pesanan,
      parentNo: o.parent_no || o.no_pesanan,
      date: o.created_at,
      customerEmail: o.customer_email,
      customerName: o.customer_name,
      toko: o.toko,
      merchantEmail: o.merchant_email || '',
      items: o.items || [],
      subtotal: o.subtotal,
      ongkir: o.ongkir,
      total: o.total,
      status: o.status,
      step: o.step,
      deliveryMethod: o.delivery_method,
      deliveryLabel: o.delivery_label,
      eta: o.eta,
      courier: o.courier,
      meetLink: o.meet_link,
      paymentMethod: o.payment_method,
      paymentStatus: o.payment_status,
      paymentRef: o.payment_ref,
      syncedToMerchant: o.synced_to_merchant,
      nama: o.customer_name,
      telp: o.customer_telp,
      alamat: o.customer_alamat
    }));
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));

    const bookings = (rBook.data || []).map(c => ({
      id: c.kode_booking,
      createdAt: c.created_at,
      consultantEmail: c.consultant_email,
      consultantName: c.consultant_name,
      clientEmail: c.client_email,
      clientName: c.client_name,
      clientUsaha: c.client_usaha,
      serviceTitle: c.service_title,
      bidang: c.bidang,
      durasi: c.durasi,
      tarif: c.tarif,
      schedule: c.schedule,
      topic: c.topic,
      status: c.status,
      meetLink: c.meet_link,
      notes: c.notes
    }));
    localStorage.setItem(CONSULTATIONS_KEY, JSON.stringify(bookings));

    return {
      ok: true,
      message: `Data dari Supabase dimuat (${users.length} akun, ${orders.length} pesanan, ${bookings.length} sesi konsultasi).`
    };
  }

  global.UsahaCerdasDB = {
    getConfig,
    saveConfig,
    clearConfig,
    isConfigured,
    testConnection,
    syncUsers,
    syncAccountState,
    syncOrders,
    syncConsultations,
    pushAllFromLocal,
    pullAllToLocal
  };
})(window);
