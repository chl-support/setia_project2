"use client";

import { useRef, useState } from "react";
import SchematicMap from "@/components/SchematicMap";
import { KEYAKINAN, LABEL_STATUS, SUMBER, type Keyakinan, type Sumber } from "@/lib/modules";
import { useRuang } from "@/lib/store";
import peta from "./peta.module.css";
import styles from "./kerja.module.css";

/** Radius km → fraksi cincin di peta skematik; 8 km dipetakan ke cincin luar. */
const cincin = (km: number | null) => (km ? [Math.min(0.95, (km / 8) * 0.85)] : []);

export default function Kerja() {
  const {
    ruang,
    siap,
    aktif,
    ubahModul,
    ubahTemuan,
    tambahTemuan,
    hapusTemuan,
    ulangDariAwal,
    imporJSON,
  } = useRuang();

  const [sorot, setSorot] = useState<number | null>(null);
  const [tampilTitik, setTampilTitik] = useState(true);
  const [tampilRadius, setTampilRadius] = useState(true);
  const [kabar, setKabar] = useState<string | null>(null);
  const berkas = useRef<HTMLInputElement>(null);

  const m = ruang.modul.find((x) => x.kode === aktif) ?? ruang.modul[0];
  const berpin = m.temuan.filter((x) => x.pin);
  const titik = berpin.map((x) => x.pin!) as [number, number][];
  // Modul tanpa radius dan tanpa titik (M5, M8, M9, M10) tidak punya geografi
  // untuk ditampilkan — petanya disembunyikan dan panel memakai lebar penuh,
  // daripada memajang peta kosong di 58% layar.
  const adaPeta = m.radius !== null || titik.length > 0;

  function unduh(nama: string, isi: string, tipe = "application/json") {
    const url = URL.createObjectURL(new Blob([isi], { type: tipe }));
    const a = document.createElement("a");
    a.href = url;
    a.download = nama;
    a.click();
    URL.revokeObjectURL(url);
  }

  /** Ekspor satu modul sebagai CSV — kolomnya ikut nama kolom modul itu. */
  function eksporModul() {
    const kutip = (s: string) => `"${s.replace(/"/g, '""')}"`;
    const baris = [
      ["Nama", ...m.kolom, "Sumber", "Keyakinan"].map(kutip).join(","),
      ...m.temuan.map((t) =>
        [t.nama, ...t.nilai, t.sumber, t.yakin].map(kutip).join(","),
      ),
    ].join("\n");
    unduh(`${ruang.tapak.nama}-${m.kode}.csv`, baris, "text/csv;charset=utf-8");
  }

  const diubah = ruang.diubah
    ? new Date(ruang.diubah).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })
    : null;

  return (
    <div className={peta.main}>
      {/* — batang alat ruang kerja — */}
      <div className={styles.alat}>
        <span className={`${styles.status} ${diubah ? styles.statusOk : ""}`}>
          {!siap
            ? "Memuat…"
            : diubah
              ? `Tersimpan di browser ini · ${diubah}`
              : "Data contoh — belum ada perubahan"}
        </span>
        <span className={styles.tumbuh} />
        <button
          type="button"
          className="wf-btn wf-btn-sm wf-btn-quiet"
          onClick={() =>
            unduh(
              `${ruang.tapak.nama}-ruang-kerja.json`,
              JSON.stringify(ruang, null, 2),
            )
          }
        >
          Ekspor JSON
        </button>
        <button
          type="button"
          className="wf-btn wf-btn-sm wf-btn-quiet"
          onClick={() => berkas.current?.click()}
        >
          Impor JSON
        </button>
        <button
          type="button"
          className="wf-btn wf-btn-sm wf-btn-quiet"
          onClick={() => {
            if (confirm("Kembalikan semua modul ke data contoh? Perubahan Anda hilang.")) {
              ulangDariAwal();
              setKabar("Dikembalikan ke data contoh.");
            }
          }}
        >
          Mulai ulang
        </button>
        <input
          ref={berkas}
          type="file"
          accept="application/json,.json"
          className={styles.berkas}
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            const hasil = imporJSON(await f.text());
            setKabar(hasil.pesan);
            e.target.value = "";
          }}
        />
        {kabar && <span className={styles.status}>{kabar}</span>}
      </div>

      {/* — header modul — */}
      <div className={peta.header}>
        <div className={peta.title}>
          {m.kode} · {m.nama}
        </div>
        {m.radius !== null && (
          <label className={peta.radius}>
            radius{" "}
            <input
              className={styles.sel}
              style={{ width: 34, textAlign: "right" }}
              value={m.radius}
              inputMode="numeric"
              aria-label="Radius analisa dalam km"
              onChange={(e) => {
                const n = Number(e.target.value.replace(/[^\d]/g, ""));
                ubahModul(m.kode, { radius: Number.isFinite(n) && n > 0 ? n : null });
              }}
            />{" "}
            km
          </label>
        )}
        <div className={peta.headerActions}>
          <select
            className={`wf-btn wf-btn-sm ${styles.selPilih}`}
            value={m.status}
            aria-label="Status modul"
            onChange={(e) => ubahModul(m.kode, { status: e.target.value as typeof m.status })}
          >
            {(Object.keys(LABEL_STATUS) as (keyof typeof LABEL_STATUS)[]).map((s) => (
              <option key={s} value={s}>
                {LABEL_STATUS[s]}
              </option>
            ))}
          </select>
          <button type="button" className="wf-btn wf-btn-sm wf-btn-quiet" onClick={eksporModul}>
            Ekspor CSV
          </button>
        </div>
      </div>

      <div className={peta.split}>
        {/* — peta: cincin dari radius, titik dari temuan — */}
        {adaPeta && (
        <div className={peta.map}>
          <SchematicMap
            width={740}
            height={760}
            rings={tampilRadius ? cincin(m.radius) : []}
            titik={titik}
            sorot={sorot}
            sembunyikanTitik={!tampilTitik}
            onPilihTitik={setSorot}
          />

          <div className={peta.legend}>
            <div className={peta.legendTitle}>Layer</div>
            <label className={styles.layerBaris}>
              <input
                type="checkbox"
                checked={tampilTitik}
                onChange={(e) => setTampilTitik(e.target.checked)}
              />
              Temuan ({berpin.length})
            </label>
            <label className={styles.layerBaris}>
              <input
                type="checkbox"
                checked={tampilRadius}
                onChange={(e) => setTampilRadius(e.target.checked)}
                disabled={m.radius === null}
              />
              {m.radius ? `Radius ${m.radius} km` : "Radius (tak dipakai)"}
            </label>
          </div>

          <div className={peta.mapNote}>peta skematik — penyedia peta belum dipilih</div>
        </div>
        )}

        {/* — panel hasil — */}
        <div className={peta.results}>
          <div className={peta.scoreCard}>
            <div className={styles.skorIsi}>
              <div className={styles.skorPilih}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={m.skor === n}
                    className={`${styles.skorTombol} ${m.skor === n ? styles.skorTombolAktif : ""}`}
                    onClick={() => ubahModul(m.kode, { skor: m.skor === n ? null : n })}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <textarea
                className={`wf-field ${styles.alasan}`}
                rows={2}
                value={m.alasan}
                placeholder="Satu kalimat alasan skor ini…"
                aria-label="Alasan skor"
                onChange={(e) => ubahModul(m.kode, { alasan: e.target.value })}
              />
            </div>
          </div>

          <div>
            <div className={peta.tableTitle}>Temuan {m.kode}</div>
            <div className={`wf-panel ${styles.tabelGulir}`}>
              <div className={styles.tabelIsi}>
              <div
                className="wf-thead"
                style={{ display: "grid", gridTemplateColumns: kolomGrid(m.kolom.length), gap: 8 }}
              >
                <span>Nama</span>
                {m.kolom.map((k) => (
                  <span key={k}>{k}</span>
                ))}
                <span>Sumber</span>
                <span>Keyakinan</span>
                <span />
              </div>

              {m.temuan.map((t, i) => {
                const idxPin = berpin.indexOf(t);
                return (
                  <div
                    key={t.id}
                    className={`wf-trow ${styles.baris} ${
                      idxPin >= 0 && idxPin === sorot ? styles.barisSorot : ""
                    }`}
                    style={{ display: "grid", gridTemplateColumns: kolomGrid(m.kolom.length), gap: 8 }}
                    onClick={() => setSorot(idxPin >= 0 ? idxPin : null)}
                  >
                    <input
                      className={styles.sel}
                      value={t.nama}
                      placeholder="nama temuan"
                      onChange={(e) => ubahTemuan(m.kode, t.id, { nama: e.target.value })}
                    />
                    {m.kolom.map((k, j) => (
                      <input
                        key={k}
                        className={styles.sel}
                        value={t.nilai[j] ?? ""}
                        aria-label={k}
                        onChange={(e) => {
                          const nilai = [...t.nilai];
                          nilai[j] = e.target.value;
                          ubahTemuan(m.kode, t.id, { nilai });
                        }}
                      />
                    ))}
                    <select
                      className={`${styles.sel} ${styles.selPilih}`}
                      value={t.sumber}
                      aria-label="Sumber"
                      onChange={(e) =>
                        ubahTemuan(m.kode, t.id, { sumber: e.target.value as Sumber })
                      }
                    >
                      {SUMBER.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                    <select
                      className={`${styles.sel} ${styles.selPilih}`}
                      value={t.yakin}
                      aria-label="Tingkat keyakinan"
                      onChange={(e) =>
                        ubahTemuan(m.kode, t.id, { yakin: e.target.value as Keyakinan })
                      }
                    >
                      {KEYAKINAN.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className={styles.hapusBaris}
                      title={`Hapus baris ${i + 1}`}
                      aria-label={`Hapus baris ${i + 1}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        hapusTemuan(m.kode, t.id);
                        setSorot(null);
                      }}
                    >
                      ×
                    </button>
                  </div>
                );
              })}
              </div>
            </div>

            <div className={styles.tabelKaki}>
              <button
                type="button"
                className="wf-btn wf-btn-sm"
                onClick={() => tambahTemuan(m.kode)}
              >
                + Tambah baris
              </button>
              <span className="wf-note">
                Klik baris → titiknya disorot di peta. Tiap baris wajib punya sumber & keyakinan
                (PRD §9).
              </span>
            </div>
          </div>

          <div>
            <div className={`wf-h-sm ${peta.notesTitle}`}>Catatan Lapangan</div>
            <textarea
              className="wf-field"
              rows={3}
              value={m.catatan}
              placeholder="Tulis pengamatan survei di sini — ikut terbawa saat ekspor."
              aria-label="Catatan lapangan"
              onChange={(e) => ubahModul(m.kode, { catatan: e.target.value })}
            />
          </div>

          <div className={peta.actions}>
            <button
              type="button"
              className="wf-btn wf-btn-md wf-btn-accent"
              onClick={() =>
                ubahModul(m.kode, { status: m.status === "done" ? "busy" : "done" })
              }
            >
              {m.status === "done" ? "Batal tandai selesai" : "Tandai Selesai"}
            </button>
            <button
              type="button"
              className="wf-btn wf-btn-md wf-btn-quiet"
              onClick={eksporModul}
            >
              Ekspor bagian ini
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Nama + kolom modul + sumber + keyakinan + tombol hapus. */
function kolomGrid(n: number) {
  return `1.5fr ${Array(n).fill("0.9fr").join(" ")} 1fr 1fr 22px`;
}
