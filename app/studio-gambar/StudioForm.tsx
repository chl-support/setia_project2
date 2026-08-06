"use client";

import { useState } from "react";
import { JUMLAH_SLIDE, RASIO, slide } from "@/lib/data";
import styles from "./studio.module.css";

/** Rasio pilihan → nilai CSS aspect-ratio untuk kotak gambar. */
const ASPEK: Record<string, string> = {
  "1:1": "1 / 1",
  "4:5": "4 / 5",
  "16:9": "16 / 9",
};

export default function StudioForm() {
  const [jumlah, setJumlah] = useState<number>(4);
  const [rasio, setRasio] = useState<string>("4:5");

  // Slide contoh diulang bila user minta lebih banyak dari yang tersedia;
  // kartu terakhir selalu memakai keadaan "membuat" supaya polanya terlihat.
  const kartu = Array.from({ length: jumlah }, (_, i) => ({
    ...slide[i % slide.length],
    state: i === jumlah - 1 ? ("membuat" as const) : ("jadi" as const),
  }));

  return (
    <>
      <div className={styles.form}>
        <div>
          <label className="wf-label" htmlFor="prompt">
            Prompt
          </label>
          <textarea
            id="prompt"
            className="wf-field"
            rows={3}
            placeholder="Deskripsikan gambar yang mau dibuat…"
            defaultValue="Rumah tipe 45/90 fasad modern tropis, taman depan, cuaca cerah, gaya fotografi arsitektur"
          />
        </div>

        <div className={styles.options}>
          <div>
            <span className="wf-label">Jumlah slide</span>
            <div className="wf-choice">
              {JUMLAH_SLIDE.map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={n === jumlah}
                  onClick={() => setJumlah(n)}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="wf-label">Rasio</span>
            <div className="wf-choice">
              {RASIO.map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={r === rasio}
                  onClick={() => setRasio(r)}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <span className={`wf-btn wf-btn-md wf-btn-accent ${styles.generate}`}>Generate</span>
        </div>
      </div>

      <div className="wf-page-head">
        <div className="wf-h-lg">Hasil</div>
        <div className={styles.counter}>
          {jumlah} slide · rasio {rasio}
        </div>
        <span className="wf-spacer" />
        <span className="wf-btn wf-btn-sm wf-btn-quiet">Unduh semua</span>
      </div>

      <div className={styles.carousel}>
        {kartu.map((s, i) => {
          const memuat = s.state === "membuat";
          return (
            <div key={i} className={styles.slide}>
              <div
                className={`${styles.thumb} ${memuat ? styles.thumbLoading : ""}`}
                style={{ aspectRatio: ASPEK[rasio] }}
              >
                {memuat ? "" : `slide ${i + 1}`}
              </div>
              <div className={styles.slideBody}>
                <div className={styles.slideTitle}>{memuat ? "Membuat gambar…" : s.judul}</div>
                {/* gambar yang belum jadi tidak bisa diunduh atau dibuat ulang */}
                {!memuat && (
                  <div className={styles.slideActions}>
                    <span className={`wf-btn wf-btn-quiet ${styles.slideBtn}`}>Unduh</span>
                    <span className={`wf-btn wf-btn-quiet ${styles.slideBtn}`}>Buat ulang</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
