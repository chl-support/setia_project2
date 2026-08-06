import Link from "next/link";
import styles from "./CanvasFrame.module.css";

/** Keempat opsi wireframe, urut sesuai kanvas desain. */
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

/**
 * Membingkai satu layar wireframe dengan chrome kanvas desain, dan menyediakan
 * perpindahan antar keempat opsi.
 */
export default function CanvasFrame({ id, children }: { id: OpsiId; children: React.ReactNode }) {
  const aktif = OPSI.find((o) => o.id === id)!;

  return (
    <section className={styles.turn}>
      <div className={styles.thd}>
        <span className={styles.tid}>1</span>
        <span className={styles.tname}>
          Harmoni AI Workspace — wireframe struktur (desktop 1280, Bahasa Indonesia)
        </span>
      </div>

      <nav className={styles.switcher} aria-label="Pilih wireframe">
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
          <span className={`${styles.oid} ${styles.oidActive}`}>{aktif.id}</span>
          {aktif.label}
        </div>
        <div className={styles.card} data-screen={id}>
          {children}
        </div>
      </div>

      <p className={styles.next}>
        Belum dibangun: layar Chatbot AI, Knowledge, Studio Gambar, Daftar Proyek dan Form Tapak Baru
        (PRD §5.2–5.4, §5.5.0) — belum ada wireframe-nya.
      </p>
    </section>
  );
}
