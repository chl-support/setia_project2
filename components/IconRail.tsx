import Link from "next/link";
import styles from "./IconRail.module.css";

/** Lima item PRD §4 dalam keadaan terkecilkan — hanya ikon, tanpa label. */
const ITEM: { label: string; href: string }[] = [
  { label: "Dashboard", href: "/" },
  { label: "Chatbot AI", href: "/chatbot" },
  { label: "Knowledge", href: "/knowledge" },
  { label: "Studio Gambar", href: "/studio-gambar" },
  { label: "Analisa Lokasi", href: "/analisa-lokasi" },
];

export default function IconRail({ aktif }: { aktif: string }) {
  return (
    <div className={styles.rail}>
      <div className={styles.mark} />
      <nav
        style={{ display: "contents" }}
        aria-label="Navigasi utama"
      >
        {ITEM.map((it) => (
          <Link
            key={it.label}
            href={it.href}
            className={`${styles.icon} ${it.label === aktif ? styles.iconActive : ""}`}
            title={it.label}
            aria-label={it.label}
            aria-current={it.label === aktif ? "page" : undefined}
          />
        ))}
      </nav>
    </div>
  );
}
