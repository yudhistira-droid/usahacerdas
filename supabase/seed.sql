-- ============================================================================
-- UsahaCerdas - Data Contoh Awal (Opsional) untuk Supabase
-- Jalankan setelah supabase/schema.sql di SQL Editor Supabase
-- ============================================================================

-- 1. Contoh akun untuk seluruh peran (Pemilik Usaha, Calon Pengusaha, Pemesan, Konsultan)
insert into public.users_profile
  (email, password_hash, nama, role, has_business, usaha, jenis_usaha, lokasi_nama, lokasi_provinsi, lokasi_lat, lokasi_lon, bidang_konsultan, tarif_konsultan, durasi_konsultan, bio_konsultan)
values
  ('miso@usahacerdas.id', '123456', 'Yudhistira', 'pemilik', true, 'Warung Miso Kampung', 'Kuliner / Makanan & Minuman', 'Medan Kota (Jl. Gatot Subroto)', 'Sumatera Utara', 3.5897, 98.6592, '', 0, 60, ''),
  ('laundry@usahacerdas.id', '123456', 'Aditya', 'pemilik', true, 'Laundry Ibet', 'Laundry', 'Medan Selayang (Setia Budi)', 'Sumatera Utara', 3.5688, 98.6416, '', 0, 60, ''),
  ('rendang@usahacerdas.id', '123456', 'Uda Rahman', 'pemilik', true, 'Rendang Padang Asli', 'Kuliner / Makanan & Minuman', 'Kota Padang', 'Sumatera Barat', -0.9142, 100.3596, '', 0, 60, ''),
  ('calon@usahacerdas.id', '123456', 'Rina Calon', 'calon', false, '', '', '', '', null, null, '', 0, 60, ''),
  ('pemesan@usahacerdas.id', '123456', 'Darma Yudha', 'pemesan', false, '', '', '', '', null, null, '', 0, 60, ''),
  ('konsultan@usahacerdas.id', '123456', 'Dr. Hendra Pratama', 'konsultan', false, '', '', '', '', null, null, 'Konsultan Pemasaran', 200000, 60, '8+ tahun mendampingi UMKM kuliner & ritel di Sumatera.')
on conflict (email) do nothing;

-- 2. Contoh menu usaha (Kuliner & Laundry per kilo)
insert into public.menu_produk (client_id, owner_email, nama, kategori, harga, satuan)
values
  ('mn-miso-1', 'miso@usahacerdas.id', 'Miso Kampung', 'Makanan', 8000, 'porsi'),
  ('mn-miso-2', 'miso@usahacerdas.id', 'PopIce', 'Minuman', 4000, 'pcs'),
  ('mn-miso-3', 'miso@usahacerdas.id', 'Kopi Hitam', 'Minuman', 5000, 'pcs'),
  ('mn-laundry-1', 'laundry@usahacerdas.id', 'Laundry Per Kilo (Cuci + Setrika)', 'Layanan / Jasa', 7000, 'kg'),
  ('mn-laundry-2', 'laundry@usahacerdas.id', 'Cuci Kering Per Kilo', 'Layanan / Jasa', 5000, 'kg'),
  ('mn-rendang-1', 'rendang@usahacerdas.id', 'Rendang Daging Sapi', 'Makanan', 35000, 'porsi')
on conflict (client_id) do nothing;

-- 3. Contoh stok usaha
insert into public.manajemen_stok (client_id, owner_email, menu_client_id, sku, nama, kategori, satuan, jumlah, batas_menipis, harga_satuan)
values
  ('st-miso-1', 'miso@usahacerdas.id', 'mn-miso-1', 'MK-01', 'Miso Kampung', 'Makanan', 'porsi', 35, 10, 8000),
  ('st-miso-2', 'miso@usahacerdas.id', 'mn-miso-2', 'PI-02', 'PopIce', 'Minuman', 'pcs', 40, 10, 4000),
  ('st-laundry-1', 'laundry@usahacerdas.id', 'mn-laundry-1', 'LPK-01', 'Laundry Per Kilo (Cuci + Setrika)', 'Layanan / Jasa', 'kg', 50, 10, 7000),
  ('st-laundry-2', 'laundry@usahacerdas.id', null, 'PW-02', 'Pewangi Laundry 1,5 Liter', 'Bahan baku', 'liter', 12, 4, 30000)
on conflict (client_id) do nothing;

-- 4. Contoh alamat delivery pemesan
insert into public.alamat_delivery (customer_email, area_id, area_name, lat, lon, nama_penerima, telp, alamat, default_method)
values
  ('pemesan@usahacerdas.id', 'medan-selayang', 'Medan Selayang (Setia Budi)', 3.5688, 98.6416, 'Darma Yudha', '0887261782', 'Jl. Setia Budi No. 12, Medan', 'reguler')
on conflict (customer_email) do nothing;

-- 5. Contoh layanan konsultan
insert into public.layanan_konsultan (client_id, consultant_email, judul, bidang, durasi, tarif, jadwal, deskripsi, aktif)
values
  ('ksrv-hendra-1', 'konsultan@usahacerdas.id', 'Strategi Pemasaran Digital UMKM', 'Konsultan Pemasaran', 60, 200000, 'Senin – Jumat, 09.00 – 17.00 WIB', 'Optimasi promosi media sosial, etalase digital, dan repeat order pelanggan.', true),
  ('ksrv-hendra-2', 'konsultan@usahacerdas.id', 'Evaluasi Harga Jual & Margin Usaha', 'Analis Bisnis & Keuangan', 90, 250000, 'Sabtu, 10.00 – 16.00 WIB', 'Hitung HPP, margin keuntungan, dan proyeksi balik modal.', true)
on conflict (client_id) do nothing;
