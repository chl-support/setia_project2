import Link from "next/link";
import styles from "./Sidebar.module.css";

/**
 * Lima item sidebar — DIKUNCI oleh PRD §4, jangan ditambah atau dikurangi.
 * `href` null berarti layarnya belum ada wireframe-nya; itemnya tetap tampil
 * (strukturnya dikunci) tapi belum bisa diklik.
 */
const ITEM: { label: string; href: string | null }[] = [
  { label: "Dashboard", href: "/" },
  { label: "Chatbot AI", href: null },
  { label: "Knowledge", href: null },
  { label: "Studio Gambar", href: null },
  { label: "Analisa Lokasi", href: "/analisa-lokasi" },
];

export default function Sidebar({ aktif }: { aktif: string }) {
  return (
    <div className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.mark} />
        <div className={styles.name}>Harmoni</div>
        <div className={styles.collapse} aria-hidden>
          «
        </div>
      </div>

      <nav className={styles.nav} aria-label="Navigasi utama">
        {ITEM.map((it) => {
          const kelas = `${styles.item} ${it.label === aktif ? styles.itemActive : ""}`;
          const isi = (
            <>
              <div className={styles.icon} />
              {it.label}
            </>
          );
          return it.href ? (
            <Link
              key={it.label}
              href={it.href}
              className={kelas}
              aria-current={it.label === aktif ? "page" : undefined}
            >
              {isi}
            </Link>
          ) : (
            <div key={it.label} className={kelas}>
              {isi}
            </div>
          );
        })}
      </nav>

      <div className={styles.foot}>5 item sidebar — dikunci oleh PRD §4</div>
    </div>
  );
}
