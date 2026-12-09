# UsahaCerdas - Platform Pendamping Usaha

Aplikasi web statis multi-halaman (1 fitur = 1 file HTML, tanpa instalasi).

## Cara menjalankan
1. Buka `index.html` atau `T-awal.html` di browser (Chrome, Edge, Firefox, Safari) atau jalankan melalui Laragon/web server lokal.
2. Pengguna yang belum memiliki akun dapat melihat **Dashboard Umum** (`T-awal.html`) dengan akses terbatas (pratinjau wilayah, etalase UMKM, jenis akun, dan panduan). Untuk mengakses fitur penuh, daftar akun di `registrasi.html` lalu masuk melalui `login.html`.

## Pilihan Jenis Akun (Login & Registrasi)
- **Memiliki Usaha (Pemilik Usaha)**: Akses penuh termasuk **Dashboard** (dengan laporan & tren pendapatan), **Analisis Lokasi**, **Rekomendasi**, **Kasir (POS)** (dengan kelola menu sendiri), **Manajemen Stok**, **Laporan Pendapatan**, **Etalase Digital**, dan **Konsultasi**.
- **Belum Memiliki Usaha (Calon Pengusaha)**: Hanya menampilkan **Dashboard** (persiapan usaha tanpa laporan), **Analisis Lokasi**, **Rekomendasi**, dan **Konsultasi**.
- **Pengguna / Pemesan**: Khusus pengguna yang sekedar ingin memesan — menampilkan **Beranda Pemesan**, **Etalase Digital** (menu UMKM dikelompokkan per toko), **Delivery** (alamat, pilihan kurir & lacak pengiriman), **Status Pesanan** (pantau tahap pesanan & riwayat), **Konsultasi**, **Keranjang**, dan **Pembayaran Berhasil**.
- **Konsultan Bisnis / Pendamping UMKM**: Menu khusus konsultan meliputi **Dashboard Konsultan**, **Permintaan Konsultasi** (terima jadwal, kirim link meeting & catatan evaluasi), **Layanan & Jadwal Saya**, **Daftar Klien**, **Bantuan**, dan **Pengaturan**.

## Struktur File
- `style.css` — Gaya tampilan bersama untuk seluruh halaman
- `app.js` — Autentikasi, peran pengguna (`pemilik`, `calon`, `pemesan`), proteksi halaman, navigasi dinamis, dan penyimpanan data per akun (`localStorage`)
- `T-awal.html` — Dashboard Umum (Mode Tamu): tampilan publik dengan akses terbatas bagi pengguna yang belum memiliki akun
- `registrasi.html` — Registrasi akun baru dengan pilihan jenis akun
- `login.html` — Halaman masuk dengan pilihan masuk sebagai **Memiliki Usaha** atau **Pengguna / Pemesan**
- `index.html` — Beranda adaptif sesuai peran pengguna
- `dashboard.html` — Dashboard persiapan (calon pengusaha) atau ringkasan performa (pemilik usaha)
- `analisis-lokasi.html` — Analisis Lokasi: peta GIS interaktif, pencarian lokasi, tautan Google Maps
- `rekomendasi.html` — Rekomendasi Jenis Usaha sesuai lokasi terpilih
- `kasir.html` — Kasir (POS): tambah/edit/hapus menu usaha milik pengguna, catat transaksi Tunai/QRIS, hitung kembalian
- `pesanan-masuk.html` — Pesanan Masuk (khusus pemilik usaha): terima, proses, kirim, dan selesaikan pesanan delivery pelanggan dengan pembaruan status otomatis ke akun pemesan
- `stok.html` — Manajemen Stok: stok otomatis terhubung dengan menu kasir, tambah bahan baku, filter, dan restok
- `laporan.html` — Laporan Pendapatan: omzet, transaksi, menu terlaris, grafik harian/mingguan/bulanan, riwayat transaksi, dan analisis
- `etalase.html` — Etalase Digital: adaptif per peran (menu sendiri untuk pemilik, paket konsultasi untuk calon pengusaha, menu UMKM per toko untuk pemesan)
- `delivery.html` — Delivery (khusus pengguna/pemesan): pengaturan alamat & kurir serta pelacakan pengiriman aktif
- `status-pesanan.html` — Status Pesanan (khusus pengguna/pemesan): ringkasan, filter status, progress pesanan, konfirmasi terima, batalkan, dan pesan lagi
- `konsultasi.html` — Konsultasi Bisnis: pilih konsultan terdaftar atau paket konsultasi, jadwalkan sesi, dan pantau status serta catatan hasil
- `dashboard-konsultan.html` — Dashboard Konsultan: ringkasan pendapatan, permintaan baru, dan jadwal sesi mendatang
- `permintaan-konsultasi.html` — Permintaan Konsultasi: terima & jadwalkan sesi klien, bagikan link meeting, dan kirim catatan hasil
- `layanan-konsultan.html` — Layanan & Jadwal Konsultan: kelola paket konsultasi, tarif, durasi, dan jadwal ketersediaan
- `klien-konsultan.html` — Daftar Klien & Catatan: riwayat seluruh klien UMKM dan catatan evaluasi tiap sesi
- `bantuan.html` — Bantuan & Aktivitas (semua akun): panduan mandiri, jadwal webinar UMKM, evaluasi bisnis, strategi pemasaran, dan panduan pemesanan
- `pengaturan.html` — Pengaturan (semua akun): ubah profil, detail usaha/pengantaran, ubah kata sandi, dan preferensi tema/notifikasi
- `keranjang.html` — Keranjang & Checkout (pengiriman delivery/pick-up/Zoom serta pemilihan metode pembayaran COD, QRIS, E-Wallet/M-Banking)
- `pembayaran.html` — Halaman Pembayaran: konfirmasi COD, scan QRIS dengan timer, dan transfer E-Wallet / Virtual Account M-Banking
- `sukses.html` — Konfirmasi Pembayaran Berhasil
- `supabase/schema.sql` — Skema database PostgreSQL Supabase (10 tabel relasional, trigger, index, view, dan RLS)
- `supabase/seed.sql` — Data contoh awal untuk Supabase (opsional)
- `supabase/config.js` & `supabase/client.js` — Konfigurasi dan modul sinkronisasi REST API Supabase terpisah (panduan lengkap di `supabase/README-SUPABASE.md`)
