-- Skema inti Harmoni AI Workspace — PRD §8 ("Skema data inti").
-- Idempotent: aman dijalankan ulang.

-- PRD §8 meminta PostGIS supaya titik tapak disimpan sebagai geometri dan
-- jarak/radius (M1, M6, M7) dihitung di sisi database, bukan di aplikasi.
create extension if not exists postgis;

-- Tapak yang dianalisa.
create table if not exists projects (
  id            uuid primary key default gen_random_uuid(),
  nama          text not null,
  alamat        text,
  -- geography, bukan geometry: jarak langsung dalam meter di atas elipsoid,
  -- tanpa perlu memilih proyeksi lokal per pulau.
  koordinat     geography(point, 4326),
  luas_m2       numeric,
  status_tanah  text,
  segmen_target text,
  radius_m1_km  numeric default 3,
  radius_m6_km  numeric default 8,   -- PRD §5: analisa kompetitor radius 8 km
  radius_m7_km  numeric default 5,
  created_at    timestamptz not null default now()
);

create index if not exists projects_koordinat_idx on projects using gist (koordinat);

-- Satu baris per modul M1–M10 per tapak.
create table if not exists modules (
  id            uuid primary key default gen_random_uuid(),
  project_id    uuid not null references projects(id) on delete cascade,
  kode          text not null check (kode ~ '^M([1-9]|10)$'),
  status        text not null default 'belum' check (status in ('belum', 'proses', 'selesai', 'gagal')),
  skor          numeric,
  catatan       text,
  waktu_analisa timestamptz,
  unique (project_id, kode)
);

-- Temuan per modul. PRD §3 & §9: tiap angka wajib punya sumber + keyakinan.
create table if not exists findings (
  id          uuid primary key default gen_random_uuid(),
  module_id   uuid not null references modules(id) on delete cascade,
  kategori    text,
  nama        text not null,
  koordinat   geography(point, 4326),
  jarak_m     numeric,
  atribut     jsonb not null default '{}'::jsonb,
  sumber      text not null check (sumber in ('Input manual', 'Dokumen', 'Peta', 'AI')),
  keyakinan   text not null check (keyakinan in ('Tinggi', 'Sedang', 'Perlu verifikasi')),
  created_at  timestamptz not null default now()
);

create index if not exists findings_module_idx on findings (module_id);
create index if not exists findings_koordinat_idx on findings using gist (koordinat);

-- Panel asumsi M8/M9 — pasangan kunci/nilai yang bisa dikoreksi manual.
create table if not exists assumptions (
  id         uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  kunci      text not null,
  nilai      text,
  unique (project_id, kunci)
);

-- PRD §7: file tidak disimpan di database — hanya alamat Blob-nya.
create table if not exists documents (
  id         uuid primary key default gen_random_uuid(),
  -- nullable: dokumen boleh diupload sebelum dikaitkan ke tapak (PRD §5.2).
  project_id uuid references projects(id) on delete set null,
  nama       text not null,
  tipe       text,
  blob_url   text not null,
  status     text not null default 'memproses' check (status in ('memproses', 'selesai', 'gagal')),
  created_at timestamptz not null default now()
);

create index if not exists documents_project_idx on documents (project_id);
