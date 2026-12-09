# Database Supabase — UsahaCerdas

Folder `supabase/` ini berisi seluruh kebutuhan database PostgreSQL (terpisah dari halaman fitur HTML) agar data UsahaCerdas tersimpan secara cloud di **Supabase**.

## Isi Folder `supabase/`
1. `schema.sql` — Skema lengkap 10 tabel relasional, trigger `updated_at`, index performa, 2 view (`v_etalase_umkm`, `v_ringkasan_omzet_usaha`), dan kebijakan Row Level Security (RLS).
2. `seed.sql` — Data contoh awal (opsional) mencakup 4 peran akun, menu kuliner & laundry per kilo, stok, alamat delivery, dan layanan konsultan.
3. `config.js` — File konfigurasi terpisah untuk mengisi `SUPABASE_URL` dan `SUPABASE_ANON_KEY`.
4. `client.js` — Modul client REST API (`UsahaCerdasDB`) untuk sinkronisasi otomatis dua arah (`pushAllFromLocal`, `pullAllToLocal`, `testConnection`).

## Daftar 10 Tabel Database
- `users_profile` — Profil akun (`pemilik`, `calon`, `pemesan`, `konsultan`), detail usaha, lokasi toko, dan profil konsultan
- `menu_produk` — Daftar menu/produk milik tiap pemilik usaha (lengkap dengan satuan seperti `porsi`, `kg`, `pcs`)
- `manajemen_stok` — Persediaan produk, layanan, dan bahan baku tiap usaha
- `transaksi_pos` — Riwayat transaksi Kasir (POS) dan pendapatan usaha
- `alamat_delivery` — Alamat, koordinat GPS/area, dan metode kurir default pelanggan
- `pesanan_delivery` — Pesanan delivery/pick-up/Zoom beserta metode pembayaran (`COD`, `QRIS`, `E-Wallet`, `M-Banking`) dan status pesanan
- `layanan_konsultan` — Paket layanan dan jadwal yang dibuat akun konsultan
- `booking_konsultasi` — Permintaan sesi klien, link meeting online, dan catatan evaluasi konsultan
- `analisis_lokasi_riwayat` — Riwayat analisis lokasi 4 provinsi (Sumatera Utara, Aceh, Sumatera Barat, Riau)
- `aktivitas_terdaftar` — Pendaftaran webinar/aktivitas pada menu Bantuan

## Langkah Setup di Supabase
1. Masuk ke [supabase.com](https://supabase.com) dan buat project baru (misal: `usahacerdas`).
2. Buka menu **SQL Editor** → **New Query** → salin seluruh isi `supabase/schema.sql` → klik **Run**.
3. *(Opsional)* Jalankan isi `supabase/seed.sql` di SQL Editor jika ingin mengisi data contoh awal.
4. Buka **Project Settings** → **API**, lalu salin:
   - **Project URL** (`https://xxxx.supabase.co`)
   - **anon public** key
5. Masukkan kedua nilai tersebut melalui salah satu cara:
   - Edit file `supabase/config.js`, **atau**
   - Masuk ke aplikasi UsahaCerdas → buka menu **Pengaturan** → bagian **Database Supabase (Cloud)** → tempel URL & Anon Key → klik **Simpan & Uji Koneksi**.
6. Setelah terhubung, setiap perubahan akun, menu, stok, transaksi, pesanan delivery, dan sesi konsultasi akan otomatis disinkronkan ke Supabase. Kamu juga bisa klik **Upload Data Lokal ke Supabase** atau **Ambil Data dari Supabase** kapan saja.
