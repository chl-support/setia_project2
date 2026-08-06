import { Fragment } from "react";
import Link from "next/link";
import CanvasFrame from "@/components/CanvasFrame";
import ModuleRail from "@/components/ModuleRail";
import PriceScatter from "@/components/PriceScatter";
import SchematicMap from "@/components/SchematicMap";
import { asumsi, mix, sensitivitas } from "@/lib/data";
import styles from "./mejaKerja.module.css";

export default function MejaKerja() {
  return (
    <CanvasFrame id="1c">
      <div className={styles.screen}>
        <ModuleRail />

        <div className={styles.main}>
          <div className={styles.header}>
            <Link href="/analisa-lokasi" className={styles.crumb}>
              Analisa Lokasi › Western District ›
            </Link>
            <div className={styles.title}>M8 · Tipe Rumah & Harga Pasar</div>
            <div className={styles.headerRight}>
              <div className={styles.prereq}>Prasyarat M6 ✓ · M7 ✓</div>
              <span className="wf-btn wf-btn-sm">Analisa Ulang</span>
            </div>
          </div>

          <div className={styles.banner}>
            <span className={styles.bannerLead}>⚠ Perlu verifikasi.</span> Harga kompetitor berasal
            dari draf AI dan brosur yang diupload; centang tiap baris setelah dicek.
          </div>

          <div className={styles.content}>
            <div className={styles.work}>
              <div>
                <div className={styles.blockHead}>
                  <div className="wf-h">Rekomendasi Product Mix</div>
                  <div className={styles.blockSub}>420 unit · 14,2 ha</div>
                </div>
                <div className="wf-panel">
                  <div className={`wf-thead ${styles.row}`}>
                    <span>Tipe</span>
                    <span>LT/LB</span>
                    <span>Unit</span>
                    <span>%</span>
                    <span>Harga jual</span>
                    <span>Rp/m²</span>
                    <span>Keyakinan</span>
                  </div>
                  {mix.map((r) => (
                    <div key={r.tipe} className={`wf-trow ${styles.row}`}>
                      <span>{r.tipe}</span>
                      <span>{r.lt}</span>
                      <span>{r.unit}</span>
                      <span>{r.pct}</span>
                      <span>{r.harga}</span>
                      <span>{r.perm}</span>
                      <span className="wf-badge-wrap">
                        <span className="wf-badge">{r.yakin}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.charts}>
                <div className={styles.chartCard}>
                  <div className={`wf-h-sm ${styles.chartTitle}`}>
                    Grafik posisi harga vs kompetitor
                  </div>
                  <PriceScatter />
                </div>
                <div className={styles.chartCard}>
                  <div className={`wf-h-sm ${styles.chartTitle}`}>Analisa sensitivitas</div>
                  <div className={styles.sens}>
                    <span className={styles.sensHead}>Skenario</span>
                    <span className={styles.sensHead}>Margin</span>
                    <span className={styles.sensHead}>Status</span>
                    {sensitivitas.map((s) => (
                      <Fragment key={s.skenario}>
                        <span>{s.skenario}</span>
                        <span>{s.margin}</span>
                        <span className={s.tipis ? styles.tipis : styles.aman}>{s.status}</span>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className={`wf-h-sm ${styles.notesTitle}`}>Catatan Lapangan</div>
                <div className={`wf-notes ${styles.notesBox}`}>
                  Tulis pengamatan survei di sini…
                </div>
              </div>
            </div>

            <div className={styles.side}>
              <div className={styles.sideMap}>
                <SchematicMap width={290} height={170} rings={[0.8]} pins={4} label={false} />
                <Link href="/analisa-lokasi" className={styles.expandMap}>
                  Perbesar peta
                </Link>
              </div>

              <div className={styles.sideBody}>
                <div className="wf-h">Panel Asumsi</div>

                {asumsi.map((a) => (
                  <div key={a.label}>
                    <div className={styles.assumeRow}>
                      <span className={styles.assumeLabel}>{a.label}</span>
                      <span className={styles.assumeValue}>{a.nilai}</span>
                    </div>
                    <div className={styles.slider}>
                      <div className={styles.sliderFill} style={{ width: a.lebar }} />
                      <div className={styles.sliderKnob} style={{ left: a.lebar }} />
                    </div>
                  </div>
                ))}

                <span className={`wf-btn ${styles.recalc}`}>Hitung ulang</span>

                <div className={styles.kprTitle}>Simulasi KPR</div>
                <div className={styles.kprBody}>
                  DP 10% · tenor 15 th · 8,5%
                  <br />
                  <span className={styles.kprFigure}>Cicilan ± Rp 6,1 jt/bln</span>
                  <br />≤ 30% pendapatan Rp 20,3 jt
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CanvasFrame>
  );
}
