import Link from "next/link";
import CanvasFrame from "@/components/CanvasFrame";
import RadarChart from "@/components/RadarChart";
import SchematicMap from "@/components/SchematicMap";
import { modul } from "@/lib/data";
import styles from "./dosir.module.css";

/**
 * Daftar Risiko Utama — diambil dari Daftar Merah M5 dan temuan bertanda ⚠️
 * di modul lain (PRD §5.5.11).
 */
const RISIKO = [
  {
    lead: "Daftar Merah M5 —",
    teks: "sebagian bidang terindikasi LSD (Lahan Sawah Dilindungi); perlu konfirmasi ke dinas pertanian sebelum akuisisi.",
    tinggi: true,
  },
  {
    lead: "M2 —",
    teks: "jalan akses 6 m, di bawah ROW minimum; butuh pembebasan lahan pelebaran.",
    tinggi: true,
  },
  {
    lead: "M6 —",
    teks: "tiga proyek pesaing memasukkan 900 unit ke pasar yang sama pada 2027.",
    tinggi: false,
  },
];

const LANGKAH = [
  "Verifikasi zonasi & LSD ke DPUPR",
  "Survei lapangan lebar jalan akses",
  "Uji sondir & daya dukung tanah",
  "Konfirmasi pricelist tiga pesaing utama",
  "Rapat keputusan akuisisi — 20 Agustus",
];

export default function Dosir() {
  return (
    <CanvasFrame id="1d">
      <div className={styles.screen}>
        <div className={styles.index}>
          <div>
            <div className={styles.kicker}>Laporan tapak</div>
            <div className={styles.site}>Western District</div>
            <div className={styles.siteMeta}>
              Kab. Bandung Barat
              <br />
              14,2 ha · 420 unit · HGB
            </div>
          </div>

          <div className={styles.toc}>
            <div className={styles.tocTitle}>Isi laporan</div>
            {modul.map((m) => (
              <Link key={m.kode} href="/analisa-lokasi" className={styles.tocRow}>
                <span className={styles.tocCode}>{m.kode}</span>
                <span className={styles.tocName}>{m.nama}</span>
                <span className={styles.tocScore}>{m.skor}</span>
              </Link>
            ))}
            <div className={styles.tocSummary}>Ringkasan Kelayakan</div>
          </div>

          <div className={styles.indexFoot}>
            <span className={`wf-btn wf-btn-accent ${styles.exportBtn}`}>Ekspor Laporan PDF</span>
            <div className={styles.verified}>62% data sudah terverifikasi</div>
          </div>
        </div>

        <div className={styles.report}>
          <div className={styles.hero}>
            <div className={styles.heroText}>
              <div className={styles.heroKicker}>Ringkasan Kelayakan Tapak</div>
              <div className={styles.verdict}>Lanjutkan dengan catatan</div>
              <div className={styles.heroBody}>
                Tapak berada di koridor pertumbuhan aktif 1,2 km dari rencana exit tol, dengan pasar
                menengah yang padat namun menyisakan celah di tipe 45/90. Risiko utama ada pada
                status LSD sebagian bidang dan lebar jalan akses 6 m yang menuntut pelebaran.
              </div>
            </div>
            <div className={styles.scoreBox}>
              <div className={styles.scoreLabel}>Skor gabungan</div>
              <div className={styles.scoreValue}>3,6</div>
              <div className={styles.scoreLabel}>dari 5 · bobot dapat diatur</div>
            </div>
          </div>

          <div className={styles.figures}>
            <div>
              <div className={`wf-h ${styles.figTitle}`}>Radar delapan sumbu</div>
              <RadarChart />
            </div>
            <div>
              <div className={`wf-h ${styles.figTitle}`}>Peta tapak & radius analisa</div>
              <div className={styles.mapBox}>
                <SchematicMap width={480} height={250} rings={[0.5, 0.78]} pins={6} />
              </div>
              <div className={`wf-note ${styles.mapNote}`}>
                Skematik. Diekspor sebagai gambar statis ke PDF.
              </div>
            </div>
          </div>

          <div>
            <div className={`wf-h ${styles.scoresTitle}`}>Skor per modul</div>
            <div className={styles.scores}>
              {modul.map((m) => (
                <div key={m.kode} className={styles.scoreRow}>
                  <span className={styles.rowCode}>{m.kode}</span>
                  <span className={styles.rowName}>{m.nama}</span>
                  <span className={styles.rowWhy}>{m.alasan}</span>
                  <span className={styles.rowScore}>{m.skor}</span>
                  <span className={styles.rowBar}>
                    <span className={styles.rowBarFill} style={{ width: m.bar }} />
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.tail}>
            <div>
              <div className={`wf-h ${styles.blockTitle}`}>Daftar Risiko Utama</div>
              <div className={styles.risks}>
                {RISIKO.map((r) => (
                  <div
                    key={r.lead}
                    className={`${styles.risk} ${r.tinggi ? styles.riskHigh : ""}`}
                  >
                    <span className={styles.riskLead}>{r.lead}</span>
                    {` ${r.teks}`}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className={`wf-h ${styles.blockTitle}`}>Langkah Berikutnya</div>
              <div className={styles.steps}>
                {LANGKAH.map((l) => (
                  <div key={l}>{`☐ ${l}`}</div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.disclaimer}>
            Hasil AI bukan rujukan hukum. Angka regulasi wajib dikonfirmasi ke dinas terkait sebelum
            dipakai sebagai dasar keputusan.
          </div>
        </div>
      </div>
    </CanvasFrame>
  );
}
