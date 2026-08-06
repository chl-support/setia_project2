import Link from "next/link";
import styles from "./IconRail.module.css";

/** Lima item PRD §4 dalam keadaan terkecilkan — hanya ikon, tanpa label. */
const ITEM: { label: string; href: string | null }[] = [
  { label: "Dashboard", href: "/" },
  { label: "Chatbot AI", href: null },
  { label: "Knowledge", href: null },
  { label: "Studio Gambar", href: null },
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
        {ITEM.map((it) => {
          const kelas = `${styles.icon} ${it.label === aktif ? styles.iconActive : ""}`;
          return it.href ? (
            <Link
              key={it.label}
              href={it.href}
              className={kelas}
              title={it.label}
              aria-label={it.label}
              aria-current={it.label === aktif ? "page" : undefined}
            />
          ) : (
            <span key={it.label} className={kelas} title={it.label} />
          );
        })}
      </nav>
    </div>
  );
}
