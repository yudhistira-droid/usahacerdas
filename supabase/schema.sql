-- ============================================================================
-- UsahaCerdas - Skema Database Supabase (PostgreSQL)
-- Jalankan file ini di Supabase Dashboard -> SQL Editor -> New Query -> Run
-- ============================================================================

create extension if not exists "pgcrypto";

-- Helper trigger untuk memperbarui kolom updated_at otomatis
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 1. Tabel users_profile (Akun Pemilik Usaha, Calon Pengusaha, Pemesan, Konsultan)
-- ----------------------------------------------------------------------------
create table if not exists public.users_profile (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users(id) on delete cascade,
  email text unique not null,
  password_hash text not null default '',
  nama text not null,
  role text not null check (role in ('pemilik', 'calon', 'pemesan', 'konsultan')),
  has_business boolean not null default false,
  usaha text not null default '',
  jenis_usaha text not null default '',
  lokasi_nama text not null default '',
  lokasi_provinsi text not null default '',
  lokasi_lat double precision,
  lokasi_lon double precision,
  bidang_konsultan text not null default '',
  tarif_konsultan integer not null default 0,
  durasi_konsultan integer not null default 60,
  bio_konsultan text not null default '',
  theme_bg boolean not null default true,
  notifications boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_users_profile_updated on public.users_profile;
create trigger trg_users_profile_updated
before update on public.users_profile
for each row execute function public.set_updated_at();

create index if not exists idx_users_profile_role on public.users_profile(role);

-- ----------------------------------------------------------------------------
-- 2. Tabel menu_produk (Menu/Produk Usaha di Kasir & Etalase Digital)
-- ----------------------------------------------------------------------------
create table if not exists public.menu_produk (
  id uuid primary key default gen_random_uuid(),
  client_id text unique,
  owner_email text not null references public.users_profile(email) on delete cascade,
  nama text not null,
  kategori text not null default 'Produk',
  harga integer not null check (harga >= 0),
  satuan text not null default 'unit',
  aktif boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_menu_produk_updated on public.menu_produk;
create trigger trg_menu_produk_updated
before update on public.menu_produk
for each row execute function public.set_updated_at();

create index if not exists idx_menu_produk_owner on public.menu_produk(owner_email);

-- ----------------------------------------------------------------------------
-- 3. Tabel manajemen_stok (Persediaan Produk, Layanan, & Bahan Baku)
-- ----------------------------------------------------------------------------
create table if not exists public.manajemen_stok (
  id uuid primary key default gen_random_uuid(),
  client_id text unique,
  owner_email text not null references public.users_profile(email) on delete cascade,
  menu_client_id text,
  sku text not null,
  nama text not null,
  kategori text not null default 'Bahan baku',
  satuan text not null default 'unit',
  jumlah integer not null default 0 check (jumlah >= 0),
  batas_menipis integer not null default 5 check (batas_menipis >= 1),
  harga_satuan integer not null default 0 check (harga_satuan >= 0),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_manajemen_stok_updated on public.manajemen_stok;
create trigger trg_manajemen_stok_updated
before update on public.manajemen_stok
for each row execute function public.set_updated_at();

create index if not exists idx_manajemen_stok_owner on public.manajemen_stok(owner_email);

-- ----------------------------------------------------------------------------
-- 4. Tabel transaksi_pos (Transaksi Kasir POS & Laporan Pendapatan)
-- ----------------------------------------------------------------------------
create table if not exists public.transaksi_pos (
  id uuid primary key default gen_random_uuid(),
  kode_transaksi text unique not null,
  owner_email text not null references public.users_profile(email) on delete cascade,
  metode_bayar text not null default 'Tunai',
  total integer not null check (total >= 0),
  items jsonb not null default '[]'::jsonb,
  tanggal timestamptz not null default now()
);

create index if not exists idx_transaksi_pos_owner_tgl on public.transaksi_pos(owner_email, tanggal desc);

-- ----------------------------------------------------------------------------
-- 5. Tabel alamat_delivery (Alamat & Koordinat Pengantaran Default Pelanggan)
-- ----------------------------------------------------------------------------
create table if not exists public.alamat_delivery (
  id uuid primary key default gen_random_uuid(),
  customer_email text unique not null references public.users_profile(email) on delete cascade,
  area_id text not null default 'medan-kota',
  area_name text not null default 'Medan Kota (Jl. Gatot Subroto)',
  lat double precision not null default 3.5897,
  lon double precision not null default 98.6592,
  nama_penerima text not null default '',
  telp text not null default '',
  alamat text not null default '',
  catatan text not null default '',
  default_method text not null default 'instan',
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_alamat_delivery_updated on public.alamat_delivery;
create trigger trg_alamat_delivery_updated
before update on public.alamat_delivery
for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 6. Tabel pesanan_delivery (Pesanan Delivery, Pick-up, & Konsultasi Via Zoom)
-- ----------------------------------------------------------------------------
create table if not exists public.pesanan_delivery (
  id uuid primary key default gen_random_uuid(),
  no_pesanan text unique not null,
  parent_no text,
  customer_email text not null references public.users_profile(email) on delete cascade,
  customer_name text not null default '',
  customer_telp text not null default '',
  customer_alamat text not null default '',
  merchant_email text,
  toko text not null,
  items jsonb not null default '[]'::jsonb,
  subtotal integer not null default 0 check (subtotal >= 0),
  ongkir integer not null default 0 check (ongkir >= 0),
  total integer not null default 0 check (total >= 0),
  status text not null default 'Menunggu'
    check (status in ('Menunggu', 'Diproses', 'Dikirim', 'Terjadwal', 'Selesai', 'Dibatalkan')),
  step smallint not null default 1 check (step between 1 and 4),
  delivery_method text not null default 'instan'
    check (delivery_method in ('instan', 'reguler', 'pickup', 'zoom', 'digital')),
  delivery_label text not null default 'Kurir Instan',
  eta text not null default '',
  courier text not null default '',
  meet_link text not null default '',
  payment_method text not null default 'QRIS',
  payment_status text not null default 'Lunas',
  payment_ref text not null default '',
  synced_to_merchant boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_pesanan_delivery_updated on public.pesanan_delivery;
create trigger trg_pesanan_delivery_updated
before update on public.pesanan_delivery
for each row execute function public.set_updated_at();

create index if not exists idx_pesanan_customer on public.pesanan_delivery(customer_email, created_at desc);
create index if not exists idx_pesanan_merchant on public.pesanan_delivery(merchant_email, status);

-- ----------------------------------------------------------------------------
-- 7. Tabel layanan_konsultan (Paket Layanan & Jadwal Akun Konsultan)
-- ----------------------------------------------------------------------------
create table if not exists public.layanan_konsultan (
  id uuid primary key default gen_random_uuid(),
  client_id text unique,
  consultant_email text not null references public.users_profile(email) on delete cascade,
  judul text not null,
  bidang text not null default 'Pendamping UMKM',
  durasi integer not null default 60 check (durasi >= 30),
  tarif integer not null default 150000 check (tarif >= 0),
  jadwal text not null default 'Senin – Jumat, 09.00 – 17.00 WIB',
  deskripsi text not null default '',
  aktif boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_layanan_konsultan_email on public.layanan_konsultan(consultant_email);

-- ----------------------------------------------------------------------------
-- 8. Tabel booking_konsultasi (Permintaan Sesi, Link Meeting, & Catatan Klien)
-- ----------------------------------------------------------------------------
create table if not exists public.booking_konsultasi (
  id uuid primary key default gen_random_uuid(),
  kode_booking text unique not null,
  consultant_email text not null references public.users_profile(email) on delete cascade,
  consultant_name text not null,
  client_email text not null references public.users_profile(email) on delete cascade,
  client_name text not null,
  client_usaha text not null default '',
  service_title text not null,
  bidang text not null default '',
  durasi integer not null default 60,
  tarif integer not null default 150000,
  schedule text not null default '',
  topic text not null,
  status text not null default 'Menunggu'
    check (status in ('Menunggu', 'Terjadwal', 'Selesai', 'Ditolak')),
  meet_link text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_booking_konsultasi_updated on public.booking_konsultasi;
create trigger trg_booking_konsultasi_updated
before update on public.booking_konsultasi
for each row execute function public.set_updated_at();

create index if not exists idx_booking_consultant on public.booking_konsultasi(consultant_email, status);
create index if not exists idx_booking_client on public.booking_konsultasi(client_email, created_at desc);

-- ----------------------------------------------------------------------------
-- 9. Tabel analisis_lokasi_riwayat (4 Provinsi: Sumut, Aceh, Sumbar, Riau)
-- ----------------------------------------------------------------------------
create table if not exists public.analisis_lokasi_riwayat (
  id uuid primary key default gen_random_uuid(),
  user_email text not null references public.users_profile(email) on delete cascade,
  nama_lokasi text not null,
  provinsi text not null check (provinsi in ('Sumatera Utara', 'Aceh', 'Sumatera Barat', 'Riau')),
  alamat_lengkap text not null default '',
  lat double precision not null,
  lon double precision not null,
  skor_potensi smallint not null check (skor_potensi between 0 and 100),
  jumlah_kompetitor integer not null default 0,
  estimasi_konsumen integer not null default 0,
  rekomendasi_teratas text not null default '',
  skor_rekomendasi smallint not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_analisis_lokasi_user on public.analisis_lokasi_riwayat(user_email, created_at desc);

-- ----------------------------------------------------------------------------
-- 10. Tabel aktivitas_terdaftar (Pendaftaran Webinar / Aktivitas di Menu Bantuan)
-- ----------------------------------------------------------------------------
create table if not exists public.aktivitas_terdaftar (
  id uuid primary key default gen_random_uuid(),
  user_email text not null references public.users_profile(email) on delete cascade,
  activity_id text not null,
  created_at timestamptz not null default now(),
  unique(user_email, activity_id)
);

-- ----------------------------------------------------------------------------
-- Views Ringkasan (Siap pakai untuk Dashboard & Etalase)
-- ----------------------------------------------------------------------------
create or replace view public.v_etalase_umkm as
select
  u.email as owner_email,
  u.usaha as nama_toko,
  u.nama as pemilik,
  u.jenis_usaha,
  u.lokasi_nama,
  u.lokasi_provinsi,
  u.lokasi_lat,
  u.lokasi_lon,
  m.client_id as menu_id,
  m.nama as nama_menu,
  m.kategori,
  m.harga,
  m.satuan,
  coalesce(s.jumlah, 0) as stok
from public.users_profile u
join public.menu_produk m on m.owner_email = u.email and m.aktif = true
left join public.manajemen_stok s on s.owner_email = u.email and s.menu_client_id = m.client_id
where u.role = 'pemilik';

create or replace view public.v_ringkasan_omzet_usaha as
select
  owner_email,
  count(*) as total_transaksi,
  coalesce(sum(total), 0) as total_omzet
from public.transaksi_pos
group by owner_email;

-- ----------------------------------------------------------------------------
-- Row Level Security (RLS)
-- Catatan: Policy berikut mengaktifkan akses untuk anon/authenticated agar
-- aplikasi web statis (HTML + JS langsung ke REST API Supabase) dapat langsung
-- membaca & menyinkronkan data. Untuk produksi penuh dengan Supabase Auth JWT,
-- perketat policy menggunakan `auth.uid() = auth_user_id`.
-- ----------------------------------------------------------------------------
alter table public.users_profile enable row level security;
alter table public.menu_produk enable row level security;
alter table public.manajemen_stok enable row level security;
alter table public.transaksi_pos enable row level security;
alter table public.alamat_delivery enable row level security;
alter table public.pesanan_delivery enable row level security;
alter table public.layanan_konsultan enable row level security;
alter table public.booking_konsultasi enable row level security;
alter table public.analisis_lokasi_riwayat enable row level security;
alter table public.aktivitas_terdaftar enable row level security;

do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'users_profile',
    'menu_produk',
    'manajemen_stok',
    'transaksi_pos',
    'alamat_delivery',
    'pesanan_delivery',
    'layanan_konsultan',
    'booking_konsultasi',
    'analisis_lokasi_riwayat',
    'aktivitas_terdaftar'
  ]
  loop
    execute format('drop policy if exists "usahacerdas_dev_all_%s" on public.%I;', tbl, tbl);
    execute format(
      'create policy "usahacerdas_dev_all_%s" on public.%I for all to anon, authenticated using (true) with check (true);',
      tbl, tbl
    );
  end loop;
end $$;

-- Berikan hak akses tabel & view ke role anon / authenticated untuk PostgREST API
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to anon, authenticated;
grant select on public.v_etalase_umkm, public.v_ringkasan_omzet_usaha to anon, authenticated;
