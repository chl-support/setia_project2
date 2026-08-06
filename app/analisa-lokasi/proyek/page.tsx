import Link from "next/link";
import AppShell from "@/components/AppShell";
import CanvasFrame from "@/components/CanvasFrame";
import { daftarProyek } from "@/lib/data";
import styles from "./proyek.module.css";

const KELAS_STATUS = {
  Draft: styles.draft,
  Dianalisa: styles.dianalisa,
  Final: styles.final,
} as const;

export default function DaftarProyek() {
  return (
    <CanvasFrame
      id="daftar-proyek"
      label="Analisa Lokasi lapis 1 — Daftar Proyek: tabel tapak yang pernah dianalisa"
    >
      <AppShell menu="Analisa Lokasi" judul="Analisa Lokasi">
        <div className="wf-page">
          <div className="wf-page-head">
            <div className="wf-h-lg">Daftar Proyek</div>
            <div className="wf-note">{daftarProyek.length} tapak</div>
            <span className="wf-spacer" />
            <Link href="/analisa-lokasi/tapak-baru" className="wf-btn wf-btn-accent">
              + Tapak Baru
            </Link>
          </div>

          <div className="wf-panel">
            <div className={`wf-thead ${styles.row}`}>
              <span>Nama proyek</span>
              <span>Kota / kabupaten</span>
              <span>Luas</span>
              <span>Tanggal</span>
              <span>Progress modul</span>
              <span>Status</span>
            </div>
            {daftarProyek.map((p) => (
              <div key={p.nama} className={`wf-trow ${styles.row}`}>
                <span>
                  <Link href="/analisa-lokasi" className={styles.name}>
                    {p.nama}
                  </Link>
                </span>
                <span>{p.kota}</span>
                <span>{p.luas}</span>
                <span>{p.tanggal}</span>
                <span className={styles.progress}>
                  <span className={`wf-track ${styles.track}`}>
                    <span className="wf-track-fill" style={{ width: p.lebar, display: "block" }} />
                  </span>
                  <span className={styles.count}>{p.modul}</span>
                </span>
                <span>
                  <span className={`wf-badge ${KELAS_STATUS[p.status]}`}>{p.status}</span>
                </span>
              </div>
            ))}
          </div>

          <div className="wf-note">
            Klik nama tapak untuk masuk ke halaman proyek — peta di kiri, 10 modul di kanan.
          </div>

          <div className="wf-stub">
            <b>Batas tahap wireframe.</b> Daftar ini data contoh; tapak sungguhan datang dari tabel{" "}
            <code>projects</code> di Neon Postgres via <code>DATABASE_URL</code> (PRD §8). Semua
            baris menuju ke tapak yang sama karena baru satu halaman proyek yang dibuat.
          </div>
        </div>
      </AppShell>
    </CanvasFrame>
  );
}
