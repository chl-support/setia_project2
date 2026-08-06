import Link from "next/link";
import styles from "./Sidebar.module.css";

/** Lima item sidebar — DIKUNCI oleh PRD §4, jangan ditambah atau dikurangi. */
const ITEM: { label: string; href: string }[] = [
  { label: "Dashboard", href: "/" },
  { label: "Chatbot AI", href: "/chatbot" },
  { label: "Knowledge", href: "/knowledge" },
  { label: "Studio Gambar", href: "/studio-gambar" },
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
        {ITEM.map((it) => (
          <Link
            key={it.label}
            href={it.href}
            className={`${styles.item} ${it.label === aktif ? styles.itemActive : ""}`}
            aria-current={it.label === aktif ? "page" : undefined}
          >
            <div className={styles.icon} />
            {it.label}
          </Link>
        ))}
      </nav>

      <div className={styles.foot}>5 item sidebar — dikunci oleh PRD §4</div>
    </div>
  );
}
