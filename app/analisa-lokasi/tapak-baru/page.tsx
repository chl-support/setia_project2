import Link from "next/link";
import AppShell from "@/components/AppShell";
import CanvasFrame from "@/components/CanvasFrame";
import SchematicMap from "@/components/SchematicMap";
import { RADIUS_DEFAULT, SEGMEN, STATUS_TANAH } from "@/lib/data";
import styles from "./tapakBaru.module.css";

export default function TapakBaru() {
  return (
    <CanvasFrame
      id="tapak-baru"
      label="Analisa Lokasi lapis 2 — Form Tapak Baru: satu form pendek, sumber kebenaran semua modul"
    >
      <AppShell menu="Analisa Lokasi" judul="Analisa Lokasi">
        <div className="wf-page">
          <div className="wf-page-head">
            <div className="wf-h-lg">Tapak Baru</div>
            <div className="wf-note">Isi sekali — dipakai oleh sepuluh modul</div>
            <span className="wf-spacer" />
            <Link href="/analisa-lokasi/proyek" className="wf-btn wf-btn-sm wf-btn-quiet">
              Batal
            </Link>
          </div>

          <div className={styles.split}>
            <div className={styles.group}>
              <div className={`wf-h ${styles.groupTitle}`}>Identitas</div>

              <div>
                <label className="wf-label" htmlFor="nama">
                  Nama proyek
                </label>
                <input id="nama" className="wf-field" placeholder="mis. Western District" />
              </div>

              <div>
                <label className="wf-label" htmlFor="alamat">
                  Alamat
                </label>
                <input id="alamat" className="wf-field" placeholder="Jalan, desa/kelurahan" />
              </div>

              <div>
                <label className="wf-label" htmlFor="kota">
                  Kota / kabupaten
                </label>
                <input id="kota" className="wf-field" placeholder="mis. Kab. Bandung Barat" />
              </div>

              <div className={`wf-h ${styles.groupTitle}`} style={{ marginTop: 8 }}>
                Lahan
              </div>

              <div className={styles.pair}>
                <div>
                  <label className="wf-label" htmlFor="luas">
                    Luas lahan (m²)
                  </label>
                  <input id="luas" className="wf-field" inputMode="numeric" placeholder="142000" />
                </div>
                <div>
                  <label className="wf-label" htmlFor="status">
                    Status tanah
                  </label>
                  <select id="status" className="wf-field" defaultValue="HGB">
                    {STATUS_TANAH.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="wf-label" htmlFor="kontur">
                  Bentuk / kontur lahan <span style={{ fontWeight: 400 }}>(opsional)</span>
                </label>
                <input
                  id="kontur"
                  className="wf-field"
                  placeholder="mis. relatif datar, kemiringan 3% ke selatan"
                />
              </div>
            </div>

            <div className={styles.group}>
              <div className={`wf-h ${styles.groupTitle}`}>Titik lokasi</div>

              <div>
                <div className={styles.mapBox}>
                  <SchematicMap width={480} height={210} rings={[0.55]} pins={0} />
                  <div className={styles.dropHint}>Klik peta untuk menjatuhkan pin</div>
                </div>
                <div className={styles.coordRow}>
                  <input
                    className="wf-field"
                    placeholder="atau tempel koordinat: -6.8721, 107.5083"
                    aria-label="Koordinat tapak"
                  />
                  <span className="wf-btn wf-btn-sm wf-btn-quiet">Tempel</span>
                </div>
              </div>

              <div className={`wf-h ${styles.groupTitle}`} style={{ marginTop: 8 }}>
                Rencana kasar
              </div>

              <div className={styles.pair}>
                <div>
                  <label className="wf-label" htmlFor="unit">
                    Jumlah unit target
                  </label>
                  <input id="unit" className="wf-field" inputMode="numeric" placeholder="420" />
                </div>
                <div>
                  <label className="wf-label" htmlFor="segmen">
                    Segmen target
                  </label>
                  <select id="segmen" className="wf-field" defaultValue="Menengah">
                    {SEGMEN.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={`wf-h ${styles.groupTitle}`} style={{ marginTop: 8 }}>
                Radius analisa
              </div>

              <div className={styles.radius}>
                {RADIUS_DEFAULT.map((r) => (
                  <div key={r.label}>
                    <span className="wf-label">{r.label}</span>
                    <div className={styles.radiusField}>
                      <input
                        className="wf-field"
                        defaultValue={r.nilai}
                        inputMode="numeric"
                        aria-label={`Radius ${r.label}`}
                      />
                      <span className={styles.unit}>km</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="wf-note">
                Terisi otomatis dengan default 5 / 8 / 10 km — tetap bisa diubah.
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <span className="wf-btn wf-btn-md wf-btn-accent">Simpan & mulai analisa</span>
            <Link href="/analisa-lokasi/proyek" className="wf-btn wf-btn-md wf-btn-quiet">
              Batal
            </Link>
          </div>

          <div className="wf-stub">
            <b>Batas tahap wireframe.</b> Semua kolom sudah bisa diisi, tapi Simpan belum menulis ke
            mana pun — perlu tabel <code>projects</code> di Neon Postgres (PRD §8, dengan PostGIS
            untuk titik tapak). Peta masih skematik: penyedia peta belum diputuskan, jadi pin belum
            bisa dijatuhkan sungguhan.
          </div>
        </div>
      </AppShell>
    </CanvasFrame>
  );
}
