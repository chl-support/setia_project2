import CanvasFrame from "@/components/CanvasFrame";
import IconRail from "@/components/IconRail";
import ModuleList from "@/components/ModuleList";
import SchematicMap from "@/components/SchematicMap";
import { kompetitor } from "@/lib/data";
import styles from "./peta.module.css";

/** Layer peta yang bisa dinyalakan/dimatikan (PRD §5.5.1, §6). */
const LAYER = [
  { on: true, label: "Kompetitor (12)" },
  { on: false, label: "Fasilitas kawasan" },
  { on: false, label: "Simpul transportasi" },
  { on: true, label: "Radius 8 km" },
];

export default function AnalisaLokasiPeta() {
  return (
    <CanvasFrame id="1b">
      <div className={styles.screen}>
        <IconRail aktif="Analisa Lokasi" />
        <ModuleList />

        <div className={styles.main}>
          <div className={styles.header}>
            <div className={styles.title}>M6 · Competing Development</div>
            <div className={styles.radius}>radius 8 km</div>
            <div className={styles.headerActions}>
              <span className="wf-btn wf-btn-sm">Analisa Ulang</span>
              <span className="wf-btn wf-btn-sm wf-btn-quiet">Ekspor</span>
            </div>
          </div>

          <div className={styles.split}>
            <div className={styles.map}>
              <SchematicMap width={740} height={760} rings={[0.55, 0.85]} />

              <div className={styles.legend}>
                <div className={styles.legendTitle}>Layer</div>
                {/* satu simpul teks, seperti mockup — memisah "■" dari labelnya
                    mengubah pembentukan glif dan menggeser teks sepersekian piksel */}
                {LAYER.map((l) => (
                  <div key={l.label}>{`${l.on ? "■" : "□"} ${l.label}`}</div>
                ))}
              </div>

              <div className={styles.mapNote}>peta skematik — placeholder penyedia peta</div>
            </div>

            <div className={styles.results}>
              <div className={styles.scoreCard}>
                <div className={styles.scoreRing}>3</div>
                <div className={styles.scoreText}>
                  <span className={styles.scoreLead}>Skor Posisi Kompetitif 3/5.</span> Pasar
                  menengah padat di koridor utara; celah pada tipe 45/90 dengan harga di bawah Rp
                  700 jt.
                </div>
              </div>

              <div>
                <div className={styles.tableTitle}>Tabel Perbandingan Kompetitor</div>
                <div className="wf-panel">
                  <div className={`wf-thead ${styles.row}`}>
                    <span>Proyek</span>
                    <span>Jarak</span>
                    <span>Tipe</span>
                    <span>Harga</span>
                    <span>Sumber</span>
                  </div>
                  {kompetitor.map((k) => (
                    <div key={k.nama} className={`wf-trow ${styles.row}`}>
                      <span>{k.nama}</span>
                      <span>{k.jarak}</span>
                      <span>{k.tipe}</span>
                      <span>{k.harga}</span>
                      <span className="wf-badge-wrap">
                        <span className="wf-badge">{k.sumber}</span>
                      </span>
                    </div>
                  ))}
                </div>
                <div className={`wf-note ${styles.tableNote}`}>
                  Klik baris → titiknya berkedip di peta.
                </div>
              </div>

              <div className={styles.swot}>
                <div className={styles.swotCard}>
                  <div className={`wf-h-sm ${styles.swotTitle}`}>Kekuatan pesaing</div>
                  <div className={styles.swotBody}>
                    Akses tol · Merek pengembang nasional · Clubhouse jadi
                  </div>
                </div>
                <div className={styles.swotCard}>
                  <div className={`wf-h-sm ${styles.swotTitle}`}>Kelemahan pesaing</div>
                  <div className={styles.swotBody}>
                    Kavling sempit · Serah terima molor · Tanpa sekolah dekat
                  </div>
                </div>
              </div>

              <div>
                <div className={`wf-h-sm ${styles.notesTitle}`}>Catatan Lapangan</div>
                <div className={`wf-notes ${styles.notesBox}`}>
                  Tulis pengamatan survei di sini — ikut terbawa saat ekspor.
                </div>
              </div>

              <div className={styles.actions}>
                <span className="wf-btn wf-btn-md wf-btn-accent">Tandai Selesai</span>
                <span className="wf-btn wf-btn-md wf-btn-quiet">Ekspor bagian ini</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CanvasFrame>
  );
}
