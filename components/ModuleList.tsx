import Link from "next/link";
import { modul } from "@/lib/data";
import styles from "./ModuleList.module.css";

/**
 * Kepala tapak + daftar langkah vertikal 10 modul, ditutup tautan ke
 * Ringkasan Kelayakan Tapak (halaman ke-11, PRD §5.5.11).
 */
export default function ModuleList() {
  return (
    <div className={styles.panel}>
      <div className={styles.head}>
        <div className={styles.site}>Western District</div>
        <div className={styles.meta}>Kab. Bandung Barat · 14,2 ha · HGB</div>
        <div className={styles.progressLabels}>
          <span>5 dari 10 modul</span>
          <span>Dianalisa</span>
        </div>
        <div className={`wf-track ${styles.progressTrack}`}>
          <div className="wf-track-fill" style={{ width: "50%" }} />
        </div>
      </div>

      <div className={styles.list}>
        {modul.map((m) => (
          <div key={m.kode} className={styles.item} style={{ borderLeftColor: m.garis }}>
            <div className={styles.dot} style={{ borderColor: m.warna, background: m.isi }} />
            <div className={styles.body}>
              <div className={styles.name}>
                {m.kode} · {m.nama}
              </div>
              <div className={styles.sub}>{m.sub}</div>
            </div>
            <div className={styles.score}>{m.skor}</div>
          </div>
        ))}

        <Link href="/analisa-lokasi/dosir" className={styles.summary}>
          Ringkasan Kelayakan Tapak
        </Link>
      </div>
    </div>
  );
}
