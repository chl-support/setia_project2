/**
 * Data awal sepuluh modul Analisa Lokasi untuk tapak Western District.
 *
 * Semua modul memakai kerangka yang sama (PRD §5.5.1): header + radius, tabel
 * temuan yang tiap barisnya membawa badge sumber & keyakinan, skor 1–5 dengan
 * satu kalimat alasan, dan kotak catatan lapangan. Isi tabelnya berbeda-beda,
 * jadi tiap modul membawa nama kolomnya sendiri.
 *
 * Ini titik berangkat, bukan kebenaran: begitu user mengubah sesuatu, yang
 * dipakai adalah salinan di penyimpanan (lihat lib/store.tsx).
 */

/** Empat jalur data yang diakui PRD §9. */
export const SUMBER = ["Input manual", "Dokumen", "Peta", "AI"] as const;
export type Sumber = (typeof SUMBER)[number];

export const KEYAKINAN = ["Tinggi", "Sedang", "Perlu verifikasi"] as const;
export type Keyakinan = (typeof KEYAKINAN)[number];

export const STATUS = ["idle", "busy", "done", "warn"] as const;
export type Status = (typeof STATUS)[number];

/** Label status yang tampil ke user. */
export const LABEL_STATUS: Record<Status, string> = {
  idle: "Belum dianalisa",
  busy: "Sedang diproses",
  done: "Selesai",
  warn: "Perlu verifikasi",
};

export type Temuan = {
  id: string;
  nama: string;
  /** Nilai per kolom, panjangnya sama dengan `kolom` pada modulnya. */
  nilai: string[];
  sumber: Sumber;
  yakin: Keyakinan;
  /** Posisi di peta skematik sebagai fraksi [x, y]; null bila tak berlokasi. */
  pin: [number, number] | null;
};

export type ModulData = {
  kode: string;
  nama: string;
  /** Radius analisa dalam km; null untuk modul yang tidak berbasis radius. */
  radius: number | null;
  status: Status;
  /** 1–5, atau null bila belum dinilai. */
  skor: number | null;
  alasan: string;
  catatan: string;
  /** Judul kolom tabel temuan, di luar kolom "Nama". */
  kolom: string[];
  temuan: Temuan[];
};

let seq = 0;
const t = (
  nama: string,
  nilai: string[],
  sumber: Sumber,
  yakin: Keyakinan,
  pin: [number, number] | null = null,
): Temuan => ({ id: `t${++seq}`, nama, nilai, sumber, yakin, pin });

export const MODUL_AWAL: ModulData[] = [
  {
    kode: "M1",
    nama: "Potensi Lokasi",
    radius: 5,
    status: "done",
    skor: 4,
    alasan: "Koridor pertumbuhan aktif, 1,2 km dari rencana exit tol",
    catatan: "",
    kolom: ["Pengembang", "Jenis", "Status", "Jarak"],
    temuan: [
      t("Kota Baru Parahyangan", ["Belaputera", "Kota mandiri", "Beroperasi", "3,4 km"], "Peta", "Tinggi", [0.24, 0.3]),
      t("Exit Tol Cililin (rencana)", ["BPJT", "Infrastruktur", "Rencana", "1,2 km"], "Dokumen", "Sedang", [0.62, 0.24]),
      t("Kawasan Industri Batujajar", ["Swasta", "Industri", "Beroperasi", "4,8 km"], "Peta", "Tinggi", [0.78, 0.6]),
      t("Perumahan Griya Asri", ["Lokal", "Perumahan", "Konstruksi", "2,1 km"], "AI", "Perlu verifikasi", [0.34, 0.72]),
    ],
  },
  {
    kode: "M2",
    nama: "Aksesibilitas",
    radius: 3,
    status: "done",
    skor: 3,
    alasan: "Jalan depan tapak 6 m — perlu pelebaran; utilitas tersedia",
    catatan: "Cek lebar ROW di titik penyempitan depan SD Cihampelas.",
    kolom: ["Jarak", "Waktu", "Kondisi"],
    temuan: [
      t("Jalan Raya Cihampelas", ["0,3 km", "2 mnt", "Aspal 6 m — sempit"], "Input manual", "Tinggi", [0.46, 0.42]),
      t("Exit Tol Padalarang", ["9,1 km", "18 mnt", "Aspal 14 m"], "Peta", "Tinggi", [0.7, 0.2]),
      t("Jalan Provinsi Batujajar", ["2,4 km", "7 mnt", "Aspal 10 m"], "Peta", "Tinggi", [0.2, 0.5]),
      t("Jaringan listrik PLN 20 kV", ["0,1 km", "—", "Tersedia di depan tapak"], "Input manual", "Sedang", null),
      t("Jaringan air PDAM", ["1,8 km", "—", "Perlu perpanjangan pipa"], "Input manual", "Perlu verifikasi", null),
    ],
  },
  {
    kode: "M3",
    nama: "Connectivity",
    radius: null,
    status: "done",
    skor: 4,
    alasan: "52 menit ke CBD; stasiun baru 2028 memangkas 20 menit",
    catatan: "",
    kolom: ["Moda", "Waktu", "Biaya"],
    temuan: [
      t("CBD Bandung", ["Mobil", "52 mnt", "Rp 35.000"], "Peta", "Tinggi", [0.82, 0.36]),
      t("CBD Bandung", ["Angkutan umum", "78 mnt", "Rp 12.000"], "Peta", "Sedang", null),
      t("Stasiun Padalarang", ["Mobil", "22 mnt", "Rp 15.000"], "Peta", "Tinggi", [0.66, 0.28]),
      t("Stasiun Cimahi (rencana 2028)", ["Kereta", "−20 mnt ke CBD", "—"], "Dokumen", "Perlu verifikasi", [0.58, 0.5]),
      t("Bandara Kertajati", ["Mobil", "112 mnt", "Rp 120.000"], "Peta", "Sedang", null),
    ],
  },
  {
    kode: "M4",
    nama: "Surrounding Development",
    radius: 3,
    status: "done",
    skor: 3,
    alasan: "Tetangga campuran; kebisingan rel di sisi timur",
    catatan: "Orientasi siteplan sebaiknya membelakangi rel di sisi timur.",
    kolom: ["Sifat", "Jarak", "Implikasi desain"],
    temuan: [
      t("Rel kereta aktif", ["Negatif", "0,4 km", "Buffer hijau 15 m di sisi timur"], "Peta", "Tinggi", [0.72, 0.44]),
      t("Sawah produktif", ["Netral", "0,2 km", "View terbuka — jual sebagai premium"], "Peta", "Tinggi", [0.3, 0.6]),
      t("Pabrik tekstil", ["Negatif", "1,6 km", "Cek arah angin dominan"], "Peta", "Sedang", [0.84, 0.66]),
      t("Perumahan menengah eksisting", ["Positif", "0,8 km", "Pasar terbukti di segmen sama"], "Peta", "Tinggi", [0.26, 0.44]),
    ],
  },
  {
    kode: "M5",
    nama: "Regulasi & Perijinan",
    radius: null,
    status: "warn",
    skor: 2,
    alasan: "Indikasi LSD di sebagian bidang; KKPR belum diajukan",
    catatan: "Daftar Merah: LSD wajib dikonfirmasi ke dinas pertanian sebelum akuisisi.",
    kolom: ["Instansi", "Durasi", "Status"],
    temuan: [
      t("Indikasi LSD sebagian bidang", ["Dinas Pertanian", "—", "DAFTAR MERAH"], "Dokumen", "Perlu verifikasi", null),
      t("KKPR", ["DPMPTSP", "±30 hari", "Belum diajukan"], "Input manual", "Tinggi", null),
      t("Persetujuan Lingkungan", ["DLH", "±60 hari", "Belum diajukan"], "Input manual", "Tinggi", null),
      t("PBG", ["DPUPR", "±45 hari", "Belum diajukan"], "Input manual", "Tinggi", null),
      t("KDB maks 60% · KLB 1,2 · RTH min 20%", ["RTRW Kab.", "—", "Terverifikasi"], "Dokumen", "Sedang", null),
    ],
  },
  {
    kode: "M6",
    nama: "Competing Development",
    radius: 8,
    status: "busy",
    skor: 3,
    alasan:
      "Pasar menengah padat di koridor utara; celah pada tipe 45/90 dengan harga di bawah Rp 700 jt",
    catatan: "",
    kolom: ["Jarak", "Tipe", "Harga"],
    temuan: [
      t("Grand Sentosa", ["2,1 km", "45/90", "Rp 690 jt"], "Dokumen", "Tinggi", [0.22, 0.28]),
      t("Citra Padma", ["3,4 km", "36/72", "Rp 540 jt"], "AI", "Sedang", [0.68, 0.22]),
      t("Bukit Anggrek", ["4,0 km", "60/105", "Rp 980 jt"], "Dokumen", "Tinggi", [0.74, 0.62]),
      t("Puri Ivory", ["5,2 km", "45/84", "Rp 720 jt"], "AI", "Sedang", [0.3, 0.76]),
      t("Green Kanaya", ["6,1 km", "36/60", "Rp 480 jt"], "Input manual", "Tinggi", [0.58, 0.82]),
      t("Vasa Residence", ["7,3 km", "70/120", "Rp 1,25 M"], "Peta", "Sedang", [0.12, 0.55]),
    ],
  },
  {
    kode: "M7",
    nama: "Fasilitas Kawasan",
    radius: 10,
    status: "idle",
    skor: null,
    alasan: "",
    catatan: "",
    kolom: ["Kategori", "Jarak", "Skor"],
    temuan: [
      t("SDN Cihampelas 3", ["Pendidikan", "1,1 km", "—"], "Peta", "Sedang", [0.4, 0.36]),
      t("Puskesmas Cihampelas", ["Kesehatan", "1,6 km", "—"], "Peta", "Sedang", [0.52, 0.66]),
      t("Pasar Batujajar", ["Perbelanjaan", "3,2 km", "—"], "Peta", "Sedang", [0.24, 0.62]),
      t("Masjid Agung", ["Peribadatan", "1,4 km", "—"], "Peta", "Tinggi", [0.62, 0.4]),
    ],
  },
  {
    kode: "M8",
    nama: "Tipe Rumah & Harga",
    radius: null,
    status: "idle",
    skor: null,
    alasan: "",
    catatan: "",
    kolom: ["LT / LB", "Unit", "Harga jual"],
    temuan: [
      t("36/72", ["72 / 36", "126", "Rp 512 jt"], "AI", "Sedang", null),
      t("45/90", ["90 / 45", "168", "Rp 648 jt"], "AI", "Tinggi", null),
      t("60/105", ["105 / 60", "84", "Rp 895 jt"], "AI", "Sedang", null),
      t("70/120 hook", ["120 / 70", "30", "Rp 1,14 M"], "AI", "Perlu verifikasi", null),
    ],
  },
  {
    kode: "M9",
    nama: "Fasilitas Klaster",
    radius: null,
    status: "idle",
    skor: null,
    alasan: "",
    catatan: "",
    kolom: ["Kategori", "Luas", "Estimasi biaya"],
    temuan: [
      t("Gerbang & pos jaga", ["Wajib kompetitif", "120 m²", "Rp 850 jt"], "AI", "Sedang", null),
      t("Ruang terbuka hijau", ["Wajib regulatif", "28.400 m²", "Rp 1,2 M"], "Dokumen", "Tinggi", null),
      t("Clubhouse & kolam", ["Pembeda", "800 m²", "Rp 4,5 M"], "AI", "Perlu verifikasi", null),
      t("Jogging track", ["Opsional", "1.100 m²", "Rp 480 jt"], "AI", "Sedang", null),
    ],
  },
  {
    kode: "M10",
    nama: "Faktor Pendorong Beli",
    radius: null,
    status: "idle",
    skor: null,
    alasan: "",
    catatan: "",
    kolom: ["Kelompok", "Bobot", "Kekuatan kita"],
    temuan: [
      t("Cicilan terjangkau", ["Ekonomi", "Tinggi", "Sedang"], "AI", "Sedang", null),
      t("Dekat exit tol", ["Lokasi", "Tinggi", "Kuat"], "AI", "Sedang", null),
      t("Kejelasan sertifikat", ["Legal", "Tinggi", "Lemah — LSD"], "Dokumen", "Perlu verifikasi", null),
      t("One gate & CCTV", ["Keamanan", "Sedang", "Kuat"], "AI", "Sedang", null),
    ],
  },
];

export const TAPAK_AWAL = {
  nama: "Western District",
  lokasi: "Kab. Bandung Barat",
  luas: "14,2 ha",
  statusTanah: "HGB",
  unit: "420 unit",
};
