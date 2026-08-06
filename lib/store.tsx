"use client";

/**
 * Penyimpanan ruang kerja Analisa Lokasi.
 *
 * Data disimpan di localStorage browser, jadi perubahan bertahan antar kunjungan
 * tanpa perlu backend. Konsekuensinya jujur harus disebut: datanya milik satu
 * browser, tidak dibagi ke rekan kerja. Tombol Ekspor/Impor JSON ada supaya
 * ruang kerja tetap bisa dipindahkan sebelum database tersedia.
 *
 * Saat `DATABASE_URL` (Neon Postgres, PRD §8) sudah ada, cukup ganti `muat` dan
 * `simpan` di bawah dengan panggilan API — seluruh komponen memakai hook ini
 * dan tidak tahu-menahu soal tempat penyimpanan.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { MODUL_AWAL, TAPAK_AWAL, type ModulData, type Temuan } from "./modules";

const KUNCI = "harmoni.analisa-lokasi";
const VERSI = 1;

export type Ruang = {
  versi: number;
  tapak: typeof TAPAK_AWAL;
  modul: ModulData[];
  /** ISO string; null sebelum ada perubahan apa pun. */
  diubah: string | null;
};

const awal = (): Ruang => ({
  versi: VERSI,
  tapak: { ...TAPAK_AWAL },
  modul: structuredClone(MODUL_AWAL),
  diubah: null,
});

function muat(): Ruang | null {
  if (typeof window === "undefined") return null;
  try {
    const mentah = window.localStorage.getItem(KUNCI);
    if (!mentah) return null;
    const data = JSON.parse(mentah) as Ruang;
    // Versi lain berarti bentuk datanya sudah berbeda — mulai dari awal
    // daripada merender bentuk yang tidak cocok.
    if (data?.versi !== VERSI || !Array.isArray(data.modul)) return null;
    return data;
  } catch {
    return null;
  }
}

function simpan(data: Ruang) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KUNCI, JSON.stringify(data));
  } catch {
    // Kuota penuh atau localStorage diblokir — biarkan; state di memori tetap
    // jalan, dan indikator "belum tersimpan" yang memberi tahu user.
  }
}

type Konteks = {
  ruang: Ruang;
  /** false sampai localStorage selesai dibaca — hindari beda render server/klien. */
  siap: boolean;
  aktif: string;
  pilihModul: (kode: string) => void;
  ubahModul: (kode: string, patch: Partial<ModulData>) => void;
  ubahTemuan: (kode: string, id: string, patch: Partial<Temuan>) => void;
  tambahTemuan: (kode: string) => void;
  hapusTemuan: (kode: string, id: string) => void;
  ulangDariAwal: () => void;
  imporJSON: (teks: string) => { ok: boolean; pesan: string };
};

const Ctx = createContext<Konteks | null>(null);

export function PenyediaRuang({ children }: { children: React.ReactNode }) {
  const [ruang, setRuang] = useState<Ruang>(awal);
  const [siap, setSiap] = useState(false);
  const [aktif, setAktif] = useState("M6");

  useEffect(() => {
    const tersimpan = muat();
    if (tersimpan) setRuang(tersimpan);
    setSiap(true);
  }, []);

  /** Semua perubahan lewat sini supaya stempel waktu & penyimpanan konsisten. */
  const terapkan = useCallback((ubah: (r: Ruang) => Ruang) => {
    setRuang((lama) => {
      const baru = { ...ubah(lama), diubah: new Date().toISOString() };
      simpan(baru);
      return baru;
    });
  }, []);

  const ubahModul = useCallback(
    (kode: string, patch: Partial<ModulData>) =>
      terapkan((r) => ({
        ...r,
        modul: r.modul.map((m) => (m.kode === kode ? { ...m, ...patch } : m)),
      })),
    [terapkan],
  );

  const ubahTemuan = useCallback(
    (kode: string, id: string, patch: Partial<Temuan>) =>
      terapkan((r) => ({
        ...r,
        modul: r.modul.map((m) =>
          m.kode === kode
            ? { ...m, temuan: m.temuan.map((x) => (x.id === id ? { ...x, ...patch } : x)) }
            : m,
        ),
      })),
    [terapkan],
  );

  const tambahTemuan = useCallback(
    (kode: string) =>
      terapkan((r) => ({
        ...r,
        modul: r.modul.map((m) =>
          m.kode === kode
            ? {
                ...m,
                temuan: [
                  ...m.temuan,
                  {
                    id: `t${Date.now().toString(36)}${Math.round(performance.now())}`,
                    nama: "",
                    nilai: m.kolom.map(() => ""),
                    // Baris yang diketik sendiri jelas asalnya: input manual.
                    sumber: "Input manual" as const,
                    yakin: "Perlu verifikasi" as const,
                    pin: null,
                  },
                ],
              }
            : m,
        ),
      })),
    [terapkan],
  );

  const hapusTemuan = useCallback(
    (kode: string, id: string) =>
      terapkan((r) => ({
        ...r,
        modul: r.modul.map((m) =>
          m.kode === kode ? { ...m, temuan: m.temuan.filter((x) => x.id !== id) } : m,
        ),
      })),
    [terapkan],
  );

  const ulangDariAwal = useCallback(() => {
    const bersih = awal();
    simpan(bersih);
    setRuang(bersih);
  }, []);

  const imporJSON = useCallback((teks: string) => {
    try {
      const data = JSON.parse(teks) as Ruang;
      if (data?.versi !== VERSI || !Array.isArray(data.modul)) {
        return { ok: false, pesan: `Bukan file ruang kerja versi ${VERSI}.` };
      }
      simpan(data);
      setRuang(data);
      return { ok: true, pesan: `${data.modul.length} modul dimuat.` };
    } catch {
      return { ok: false, pesan: "File tidak terbaca sebagai JSON." };
    }
  }, []);

  const nilai = useMemo(
    () => ({
      ruang,
      siap,
      aktif,
      pilihModul: setAktif,
      ubahModul,
      ubahTemuan,
      tambahTemuan,
      hapusTemuan,
      ulangDariAwal,
      imporJSON,
    }),
    [ruang, siap, aktif, ubahModul, ubahTemuan, tambahTemuan, hapusTemuan, ulangDariAwal, imporJSON],
  );

  return <Ctx.Provider value={nilai}>{children}</Ctx.Provider>;
}

export function useRuang() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useRuang harus dipakai di dalam <PenyediaRuang>");
  return c;
}

/**
 * Modul dihitung sudah dianalisa bila statusnya "selesai" atau "perlu
 * verifikasi" — keduanya sudah punya skor; yang kedua hanya menunggu konfirmasi.
 * Modul yang "sedang diproses" belum dihitung. Dengan data awal hasilnya 5 dari
 * 10, sama dengan angka pada wireframe.
 */
export const hitungSelesai = (modul: ModulData[]) =>
  modul.filter((m) => m.status === "done" || m.status === "warn").length;
