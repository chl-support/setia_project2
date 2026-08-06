import Link from "next/link";
import { modul } from "@/lib/data";
import styles from "./ModuleRail.module.css";

export default function ModuleRail() {
  return (
    <div className={styles.rail}>
      <div className={styles.brand}>
        <Link href="/" className={styles.mark} aria-label="Dashboard" />
      </div>

      {modul.map((m) => (
        <div key={m.kode} className={styles.item} style={{ background: m.relBg }}>
          <div className={styles.code}>{m.kode}</div>
          <div className={styles.dot} style={{ borderColor: m.warna, background: m.isi }} />
          <div className={styles.score}>{m.skor}</div>
        </div>
      ))}

      <Link href="/analisa-lokasi/dosir" className={styles.summary}>
        RING
        <br />
        KASAN
      </Link>
    </div>
  );
}
