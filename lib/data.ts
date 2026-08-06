/**
 * Contoh data untuk wireframe Harmoni AI Workspace.
 *
 * Nilai-nilai di sini adalah salinan langsung dari `renderVals()` pada mockup
 * Claude Design (`project/Harmoni Wireframes.dc.html`). Semuanya data contoh —
 * PRD §9 mengatur bahwa data sungguhan datang dari empat jalur (Peta/API,
 * Dokumen, Input manual, AI) dan tiap angka wajib membawa badge sumber.
 */

export const IJO = "#0088b0";
export const ABU = "rgba(32,30,29,.35)";
export const MAG = "#d6006c";

/** Status sebuah modul pada daftar langkah vertikal (PRD §5.5.0 lapis 3). */
export type StatusModul = "done" | "warn" | "busy" | "idle";

type ModulDasar = {
  kode: string;
  nama: string;
  sub: string;
  st: StatusModul;
  skor: string;
  alasan: string;
};

export type Modul = ModulDasar & {
  /** Warna cincin penanda status. */
  warna: string;
  /** Isian cincin penanda status. */
  isi: string;
  /** Garis tepi kiri — hanya modul yang sedang diproses yang menandai dirinya. */
  garis: string;
  /** Latar item pada rel modul bernomor (1c). */
  relBg: string;
  /** Lebar bar skor pada dosir (1d). */
  bar: string;
};

const MODUL_DASAR: ModulDasar[] = [
  {
    kode: "M1",
    nama: "Potensi Lokasi",
    sub: "radius 5 km · selesai",
    st: "done",
    skor: "4",
    alasan: "Koridor pertumbuhan aktif, 1,2 km dari rencana exit tol",
  },
  {
    kode: "M2",
    nama: "Aksesibilitas",
    sub: "selesai",
    st: "done",
    skor: "3",
    alasan: "Jalan depan tapak 6 m — perlu pelebaran; utilitas tersedia",
  },
  {
    kode: "M3",
    nama: "Connectivity",
    sub: "selesai",
    st: "done",
    skor: "4",
    alasan: "52 menit ke CBD; stasiun baru 2028 memangkas 20 menit",
  },
  {
    kode: "M4",
    nama: "Surrounding Development",
    sub: "radius 2–3 km · selesai",
    st: "done",
    skor: "3",
    alasan: "Tetangga campuran; kebisingan rel di sisi timur",
  },
  {
    kode: "M5",
    nama: "Regulasi & Perijinan",
    sub: "perlu verifikasi",
    st: "warn",
    skor: "2",
    alasan: "Indikasi LSD di sebagian bidang; KKPR belum diajukan",
  },
  {
    kode: "M6",
    nama: "Competing Development",
    sub: "radius 8 km · diproses",
    st: "busy",
    skor: "3",
    alasan: "12 pesaing; celah di tipe 45/90 di bawah Rp 700 jt",
  },
  {
    kode: "M7",
    nama: "Fasilitas Kawasan",
    sub: "radius 10 km · belum",
    st: "idle",
    skor: "—",
    alasan: "Belum dianalisa",
  },
  {
    kode: "M8",
    nama: "Tipe Rumah & Harga",
    sub: "menunggu M6, M7",
    st: "idle",
    skor: "—",
    alasan: "Menunggu prasyarat",
  },
  {
    kode: "M9",
    nama: "Fasilitas Klaster",
    sub: "menunggu M5–M8",
    st: "idle",
    skor: "—",
    alasan: "Menunggu prasyarat",
  },
  {
    kode: "M10",
    nama: "Faktor Pendorong Beli",
    sub: "menunggu M1–M9",
    st: "idle",
    skor: "—",
    alasan: "Menunggu prasyarat",
  },
];

export const modul: Modul[] = MODUL_DASAR.map((m) => ({
  ...m,
  warna: m.st === "warn" ? MAG : m.st === "idle" ? ABU : IJO,
  isi: m.st === "done" ? IJO : m.st === "warn" ? "rgba(214,0,108,.25)" : "transparent",
  garis: m.st === "busy" ? IJO : "transparent",
  relBg: m.st === "busy" ? "rgba(0,136,176,.10)" : "transparent",
  bar: m.skor === "—" ? "0%" : `${(Number(m.skor) / 5) * 100}%`,
}));

export type Proyek = {
  nama: string;
  meta: string;
  progresLabel: string;
  status: string;
  lebar: string;
};

export const proyek: Proyek[] = [
  {
    nama: "Western District",
    meta: "Kab. Bandung Barat · 14,2 ha · 420 unit",
    progresLabel: "5 dari 10 modul",
    status: "Dianalisa",
    lebar: "50%",
  },
  {
    nama: "Harmoni Riverside",
    meta: "Kab. Bekasi · 8,6 ha · 240 unit",
    progresLabel: "8 dari 10 modul",
    status: "Dianalisa",
    lebar: "80%",
  },
  {
    nama: "Lestari Hills",
    meta: "Kota Bogor · 21,0 ha · 610 unit",
    progresLabel: "2 dari 10 modul",
    status: "Draft",
    lebar: "20%",
  },
];

export type Aktivitas = { teks: string; waktu: string };

export const aktivitas: Aktivitas[] = [
  {
    teks: 'Brosur "Grand Sentosa — pricelist Q3" diupload ke Knowledge',
    waktu: "2 jam lalu · dikaitkan ke Western District",
  },
  { teks: "M3 Connectivity ditandai selesai", waktu: "Kemarin, 16:20" },
  {
    teks: 'Carousel 4 slide "Rumah dekat exit tol" dibuat di Studio Gambar',
    waktu: "Kemarin, 11:05",
  },
  { teks: "Sertifikat HGB 214/Cihampelas diupload", waktu: "3 hari lalu" },
  { teks: 'Tapak "Lestari Hills" dibuat', waktu: "5 hari lalu" },
];

export type Kompetitor = {
  nama: string;
  jarak: string;
  tipe: string;
  harga: string;
  /** Badge sumber — PRD §9: tidak boleh ada angka tanpa keterangan asal. */
  sumber: string;
};

export const kompetitor: Kompetitor[] = [
  { nama: "Grand Sentosa", jarak: "2,1 km", tipe: "45/90", harga: "Rp 690 jt", sumber: "Dokumen" },
  { nama: "Citra Padma", jarak: "3,4 km", tipe: "36/72", harga: "Rp 540 jt", sumber: "AI" },
  { nama: "Bukit Anggrek", jarak: "4,0 km", tipe: "60/105", harga: "Rp 980 jt", sumber: "Dokumen" },
  { nama: "Puri Ivory", jarak: "5,2 km", tipe: "45/84", harga: "Rp 720 jt", sumber: "AI" },
  { nama: "Green Kanaya", jarak: "6,1 km", tipe: "36/60", harga: "Rp 480 jt", sumber: "Manual" },
  { nama: "Vasa Residence", jarak: "7,3 km", tipe: "70/120", harga: "Rp 1,25 M", sumber: "Peta" },
];

export type BarisMix = {
  tipe: string;
  lt: string;
  unit: string;
  pct: string;
  harga: string;
  perm: string;
  /** Tingkat keyakinan — PRD §9. */
  yakin: string;
};

export const mix: BarisMix[] = [
  { tipe: "36/72", lt: "72 / 36", unit: "126", pct: "30%", harga: "Rp 512 jt", perm: "7,1 jt", yakin: "Sedang" },
  { tipe: "45/90", lt: "90 / 45", unit: "168", pct: "40%", harga: "Rp 648 jt", perm: "7,2 jt", yakin: "Tinggi" },
  { tipe: "60/105", lt: "105 / 60", unit: "84", pct: "20%", harga: "Rp 895 jt", perm: "8,5 jt", yakin: "Sedang" },
  { tipe: "70/120 hook", lt: "120 / 70", unit: "30", pct: "7%", harga: "Rp 1,14 M", perm: "9,5 jt", yakin: "Perlu cek" },
  { tipe: "Ruko 2 lt", lt: "75 / 120", unit: "12", pct: "3%", harga: "Rp 1,40 M", perm: "11,7 jt", yakin: "Perlu cek" },
];

export type Asumsi = { label: string; nilai: string; lebar: string };

export const asumsi: Asumsi[] = [
  { label: "Harga lahan (Rp/m²)", nilai: "1,85 jt", lebar: "55%" },
  { label: "Biaya bangun (Rp/m²)", nilai: "4,20 jt", lebar: "62%" },
  { label: "Biaya perijinan & PSU", nilai: "8%", lebar: "34%" },
  { label: "Target margin", nilai: "18%", lebar: "58%" },
  { label: "Bunga KPR", nilai: "8,5%", lebar: "48%" },
  { label: "Tenor", nilai: "15 tahun", lebar: "50%" },
];

export type BarisSensitivitas = { skenario: string; margin: string; status: string; tipis: boolean };

export const sensitivitas: BarisSensitivitas[] = [
  { skenario: "Dasar", margin: "18,4%", status: "Aman", tipis: false },
  { skenario: "Harga jual −5%", margin: "12,1%", status: "Aman", tipis: false },
  { skenario: "Biaya bangun +10%", margin: "9,6%", status: "Tipis", tipis: true },
  { skenario: "Keduanya", margin: "3,2%", status: "Tidak layak", tipis: true },
];

/* ────────────────────────────────────────────────────────────────────────────
   Layar menu inti lain (PRD §5.2–5.4) dan dua lapis pertama Analisa Lokasi
   (PRD §5.5.0). Semua data di bawah ini contoh, sama seperti di atas.
   ──────────────────────────────────────────────────────────────────────────── */

/* — 5.2 Chatbot AI — */

export type Obrolan = { judul: string; waktu: string; aktif?: boolean };

export const obrolan: Obrolan[] = [
  { judul: "Celah harga tipe 45/90", waktu: "Hari ini", aktif: true },
  { judul: "Ringkas brosur Grand Sentosa", waktu: "Hari ini" },
  { judul: "Syarat KKPR di Bandung Barat", waktu: "Kemarin" },
  { judul: "Estimasi biaya PSU per hektar", waktu: "3 hari lalu" },
  { judul: "Segmen pembeli rumah subsidi", waktu: "Minggu lalu" },
];

export type Pesan = { dari: "user" | "ai"; teks: string; waktu: string };

export const pesan: Pesan[] = [
  {
    dari: "user",
    teks: "Di Western District, tipe rumah apa yang paling kurang dipasok kompetitor?",
    waktu: "09:12",
  },
  {
    dari: "ai",
    teks: "Dari 12 pesaing dalam radius 8 km, pasokan paling tipis ada di tipe 45/90 dengan harga di bawah Rp 700 jt — hanya Grand Sentosa (Rp 690 jt) yang bermain di sana. Tipe 36/72 justru padat: lima proyek berebut segmen yang sama.",
    waktu: "09:12",
  },
  {
    dari: "user",
    teks: "Kalau kita masuk di 45/90, berapa harga yang masih masuk akal?",
    waktu: "09:14",
  },
  {
    dari: "ai",
    teks: "Rp 640–660 jt masih di bawah Grand Sentosa tapi di atas biaya pokok. Angka ini memakai asumsi harga lahan Rp 1,85 jt/m² dan biaya bangun Rp 4,20 jt/m² yang tersimpan di Panel Asumsi M8 — ubah di sana kalau asumsinya berbeda.",
    waktu: "09:14",
  },
];

/* — 5.3 Knowledge (RAG) — */

export type Dokumen = {
  nama: string;
  tipe: string;
  ukuran: string;
  tanggal: string;
  /** Proyek tempat dokumen ini jadi bahan analisa; "—" bila belum ditautkan. */
  proyek: string;
  /** Modul yang memakai dokumen ini, sesuai penautan otomatis (PRD §5.3). */
  modul: string;
  status: "Diproses ✓" | "Memproses…";
};

export const dokumen: Dokumen[] = [
  {
    nama: "Grand Sentosa — pricelist Q3.pdf",
    tipe: "PDF",
    ukuran: "2,4 MB",
    tanggal: "6 Agu 2026",
    proyek: "Western District",
    modul: "M6",
    status: "Diproses ✓",
  },
  {
    nama: "Sertifikat HGB 214-Cihampelas.pdf",
    tipe: "PDF",
    ukuran: "1,1 MB",
    tanggal: "3 Agu 2026",
    proyek: "Western District",
    modul: "M5",
    status: "Diproses ✓",
  },
  {
    nama: "Survei harga tanah Bandung Barat.xlsx",
    tipe: "Excel",
    ukuran: "684 KB",
    tanggal: "2 Agu 2026",
    proyek: "Western District",
    modul: "M8",
    status: "Diproses ✓",
  },
  {
    nama: "Notulen rapat akuisisi lahan.docx",
    tipe: "Word",
    ukuran: "96 KB",
    tanggal: "28 Jul 2026",
    proyek: "Harmoni Riverside",
    modul: "M5",
    status: "Diproses ✓",
  },
  {
    nama: "Brosur Citra Padma 2026.pdf",
    tipe: "PDF",
    ukuran: "5,8 MB",
    tanggal: "6 Agu 2026",
    proyek: "—",
    modul: "—",
    status: "Memproses…",
  },
];

export type Kutipan = { dokumen: string; halaman: string; teks: string };

export const kutipan: Kutipan[] = [
  {
    dokumen: "Grand Sentosa — pricelist Q3.pdf",
    halaman: "hal. 4",
    teks: "Tipe Anggrek 45/90 — Rp 690.000.000 (harga perdana, belum termasuk biaya KPR)",
  },
  {
    dokumen: "Survei harga tanah Bandung Barat.xlsx",
    halaman: "baris 38",
    teks: "Cihampelas — Rp 1.850.000/m² (transaksi Mei 2026)",
  },
];

/* — 5.4 Studio Gambar — */

export type Slide = { judul: string; state: "jadi" | "membuat" };

export const slide: Slide[] = [
  { judul: "Fasad rumah tipe 45/90", state: "jadi" },
  { judul: "Gerbang klaster & pos jaga", state: "jadi" },
  { judul: "Taman lingkungan", state: "jadi" },
  { judul: "Ruang keluarga", state: "membuat" },
];

export const RASIO = ["1:1", "4:5", "16:9"] as const;
export const JUMLAH_SLIDE = [3, 4, 5, 6] as const;

/* — 5.5.0 lapis 1: Daftar Proyek — */

export type BarisProyek = {
  nama: string;
  kota: string;
  luas: string;
  tanggal: string;
  modul: string;
  lebar: string;
  status: "Draft" | "Dianalisa" | "Final";
};

export const daftarProyek: BarisProyek[] = [
  {
    nama: "Western District",
    kota: "Kab. Bandung Barat",
    luas: "14,2 ha",
    tanggal: "6 Agu 2026",
    modul: "5 / 10",
    lebar: "50%",
    status: "Dianalisa",
  },
  {
    nama: "Harmoni Riverside",
    kota: "Kab. Bekasi",
    luas: "8,6 ha",
    tanggal: "4 Agu 2026",
    modul: "8 / 10",
    lebar: "80%",
    status: "Dianalisa",
  },
  {
    nama: "Lestari Hills",
    kota: "Kota Bogor",
    luas: "21,0 ha",
    tanggal: "1 Agu 2026",
    modul: "2 / 10",
    lebar: "20%",
    status: "Draft",
  },
  {
    nama: "Puncak Asri",
    kota: "Kab. Sukabumi",
    luas: "11,4 ha",
    tanggal: "22 Jul 2026",
    modul: "10 / 10",
    lebar: "100%",
    status: "Final",
  },
  {
    nama: "Griya Sentul Timur",
    kota: "Kab. Bogor",
    luas: "6,9 ha",
    tanggal: "14 Jul 2026",
    modul: "10 / 10",
    lebar: "100%",
    status: "Final",
  },
];

/* — 5.5.0 lapis 2: Form Tapak Baru — */

export const STATUS_TANAH = ["SHM", "HGB", "Girik", "Lainnya"] as const;

export const SEGMEN = ["Subsidi", "Menengah", "Menengah-atas", "Atas"] as const;

/** Radius default per modul — terisi otomatis, tetap bisa diubah (PRD §5.5.0). */
export const RADIUS_DEFAULT = [
  { label: "M1 · Potensi lokasi", nilai: "5" },
  { label: "M6 · Competing development", nilai: "8" },
  { label: "M7 · Fasilitas kawasan", nilai: "10" },
];
