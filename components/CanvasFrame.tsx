import Link from "next/link";
import styles from "./CanvasFrame.module.css";

/** Keempat opsi wireframe Analisa Lokasi, urut sesuai kanvas desain. */
export const OPSI = [
  { id: "1a", href: "/", label: "Dashboard — 4 kartu menu + panel Proyek Aktif" },
  {
    id: "1b",
    href: "/analisa-lokasi",
    label: "Analisa Lokasi — pola PRD: peta 60% kiri + panel hasil 40% kanan",
  },
  {
    id: "1c",
    href: "/analisa-lokasi/meja-kerja",
    label: "Analisa Lokasi — meja kerja padat: rel modul bernomor, peta jadi panel yang bisa dikecilkan",
  },
  {
    id: "1d",
    href: "/analisa-lokasi/dosir",
    label: "Analisa Lokasi — dosir kelayakan: satu halaman gulir untuk manajemen, indeks modul menempel",
  },
] as const;

export type OpsiId = (typeof OPSI)[number]["id"];

const OPSI_ID = OPSI.map((o) => o.id) as readonly string[];

/**
 * Membingkai satu layar dengan chrome kanvas desain.
 *
 * Layar 1a–1d adalah opsi wireframe yang dibandingkan satu sama lain, jadi
 * deretan penanda di bawah menandai mana yang sedang dilihat. Layar lain
 * (Chatbot, Knowledge, Studio Gambar, Daftar Proyek, Form Tapak Baru) memakai
 * bingkai yang sama dengan label sendiri — deretan penanda tetap tampil supaya
 * jalan kembali ke perbandingan wireframe selalu ada.
 */
export default function CanvasFrame({
  id,
  label,
  children,
}: {
  id: string;
  /** Wajib untuk layar di luar 1a–1d; untuk 1a–1d diambil dari OPSI. */
  label?: string;
  children: React.ReactNode;
}) {
  const opsi = OPSI.find((o) => o.id === id);
  const judul = label ?? opsi?.label ?? "";

  return (
    <section className={styles.turn}>
      <div className={styles.thd}>
        <span className={styles.tid}>1</span>
        <span className={styles.tname}>
          Harmoni AI Workspace — wireframe struktur (desktop 1280, Bahasa Indonesia)
        </span>
      </div>

      <nav className={styles.switcher} aria-label="Pilih wireframe Analisa Lokasi">
        {OPSI.map((o) => (
          <Link
            key={o.id}
            href={o.href}
            className={`${styles.oid} ${o.id === id ? styles.oidActive : ""}`}
            aria-current={o.id === id ? "page" : undefined}
          >
            {o.id}
          </Link>
        ))}
      </nav>

      <div className={styles.opt}>
        <div className={styles.olabel}>
          {OPSI_ID.includes(id) && <span className={`${styles.oid} ${styles.oidActive}`}>{id}</span>}
          {judul}
        </div>
        <div className={styles.card} data-screen={id}>
          {children}
        </div>
      </div>
    </section>
  );
}
