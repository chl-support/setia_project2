import AppShell from "@/components/AppShell";
import CanvasFrame from "@/components/CanvasFrame";
import { dokumen, kutipan } from "@/lib/data";
import styles from "./knowledge.module.css";

/** Proyek yang bisa dipilih di dropdown "Kaitkan ke proyek" (PRD §5.3). */
const PROYEK = ["—", "Western District", "Harmoni Riverside", "Lestari Hills"];

export default function Knowledge() {
  return (
    <CanvasFrame
      id="knowledge"
      label="Knowledge — pustaka dokumen + tanya-jawab RAG dengan sumber kutipan"
    >
      <AppShell menu="Knowledge" judul="Knowledge">
        <div className="wf-page">
          <div className="wf-page-head">
            <div className="wf-h-lg">Pustaka Dokumen</div>
            <div className="wf-note">Excel · PDF · Word</div>
            <span className="wf-spacer" />
            <span className="wf-btn wf-btn-accent">+ Upload dokumen</span>
          </div>

          <div className={styles.split}>
            <div>
              <div className="wf-panel">
                <div className={`wf-thead ${styles.row}`}>
                  <span>Nama file</span>
                  <span>Tipe</span>
                  <span>Ukuran</span>
                  <span>Tanggal</span>
                  <span>Proyek</span>
                  <span>Status</span>
                  <span />
                </div>
                {dokumen.map((d) => (
                  <div key={d.nama} className={`wf-trow ${styles.row}`}>
                    <span className={styles.fileName} title={d.nama}>
                      {d.nama}
                    </span>
                    <span>{d.tipe}</span>
                    <span>{d.ukuran}</span>
                    <span>{d.tanggal}</span>
                    <span>
                      <select
                        className="wf-field"
                        defaultValue={d.proyek}
                        aria-label={`Kaitkan ${d.nama} ke proyek`}
                        style={{ padding: "3px 24px 3px 6px", fontSize: 11 }}
                      >
                        {PROYEK.map((p) => (
                          <option key={p}>{p}</option>
                        ))}
                      </select>
                    </span>
                    <span>
                      <span
                        className={`wf-badge ${d.status === "Diproses ✓" ? styles.done : styles.busy}`}
                      >
                        {d.status}
                      </span>
                      {d.modul !== "—" && <span className={styles.modul}>{d.modul}</span>}
                    </span>
                    <span className={styles.del} title="Hapus dokumen">
                      Hapus
                    </span>
                  </div>
                ))}
              </div>

              <div className="wf-note" style={{ marginTop: 8 }}>
                Dokumen yang tertaut otomatis jadi bahan analisa modul terkait — sertifikat ke M5,
                brosur kompetitor ke M6.
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <div className="wf-h" style={{ marginBottom: 8 }}>
                  Tanya Dokumen
                </div>
                <div className={styles.ask}>
                  <div className={styles.askRow}>
                    <input
                      className="wf-field"
                      placeholder="Berapa harga tipe 45/90 di Grand Sentosa?"
                      aria-label="Pertanyaan untuk dokumen"
                    />
                    <span className="wf-btn">Tanya</span>
                  </div>

                  <div className={styles.answer}>
                    Grand Sentosa memasarkan tipe Anggrek 45/90 di harga Rp 690 jt sebagai harga
                    perdana, belum termasuk biaya KPR. Harga tanah di sekitar tapak tercatat Rp 1,85
                    jt/m² pada transaksi Mei 2026.
                  </div>

                  <div className={styles.sourcesTitle}>Sumber</div>
                  {kutipan.map((k) => (
                    <div key={k.dokumen} className={styles.source}>
                      <span className={styles.sourceDoc}>{k.dokumen}</span> · {k.halaman}
                      <br />“{k.teks}”
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="wf-h" style={{ marginBottom: 8 }}>
                  Empty state
                </div>
                <div className={styles.empty}>
                  <div className={styles.emptyArt} />
                  <div className={styles.emptyText}>
                    Belum ada dokumen.
                    <br />
                    Upload dulu untuk mulai bertanya.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="wf-stub">
            <b>Batas tahap wireframe.</b> Upload, hapus, dan tanya-jawab belum tersambung — perlu
            Vercel Blob (<code>BLOB_READ_WRITE_TOKEN</code>) untuk file dan{" "}
            <code>OPENAI_API_KEY</code> untuk embedding RAG (PRD §8). Dropdown proyek bisa dipilih
            tapi belum tersimpan.
          </div>
        </div>
      </AppShell>
    </CanvasFrame>
  );
}
