"use client";

import Link from "next/link";
import { hitungSelesai, useRuang } from "@/lib/store";
import type { Status } from "@/lib/modules";
import daftar from "@/components/ModuleList.module.css";
import styles from "./kerja.module.css";

/** Warna cincin penanda status — sama dengan wireframe. */
function tanda(st: Status) {
  const warna = st === "warn" ? "#d6006c" : st === "idle" ? "rgba(32,30,29,.35)" : "#0088b0";
  const isi =
    st === "done" ? "#0088b0" : st === "warn" ? "rgba(214,0,108,.25)" : "transparent";
  return { borderColor: warna, background: isi };
}

/**
 * Daftar langkah vertikal sepuluh modul — sekarang jadi navigasi sungguhan.
 * Garis tepi kiri menandai modul yang sedang dibuka; lingkaran menandai status.
 */
export default function ModulNav() {
  const { ruang, aktif, pilihModul } = useRuang();
  const selesai = hitungSelesai(ruang.modul);
  const persen = `${(selesai / ruang.modul.length) * 100}%`;

  return (
    <div className={daftar.panel}>
      <div className={daftar.head}>
        <div className={daftar.site}>{ruang.tapak.nama}</div>
        <div className={daftar.meta}>
          {ruang.tapak.lokasi} · {ruang.tapak.luas} · {ruang.tapak.statusTanah}
        </div>
        <div className={daftar.progressLabels}>
          <span>
            {selesai} dari {ruang.modul.length} modul
          </span>
          <span>{selesai === ruang.modul.length ? "Final" : "Dianalisa"}</span>
        </div>
        <div className={`wf-track ${daftar.progressTrack}`}>
          <div className="wf-track-fill" style={{ width: persen }} />
        </div>
      </div>

      <div className={daftar.list}>
        {ruang.modul.map((m) => (
          <button
            key={m.kode}
            type="button"
            onClick={() => pilihModul(m.kode)}
            aria-current={m.kode === aktif ? "true" : undefined}
            className={`${daftar.item} ${styles.navItem} ${
              m.kode === aktif ? styles.navAktif : ""
            }`}
            style={{ borderLeftColor: m.kode === aktif ? "#0088b0" : "transparent" }}
          >
            {/* div, bukan span: .sub memakai margin-top yang tidak berlaku inline */}
            <div className={daftar.dot} style={tanda(m.status)} />
            <div className={daftar.body}>
              <div className={daftar.name}>
                {m.kode} · {m.nama}
              </div>
              <div className={daftar.sub}>
                {m.radius ? `radius ${m.radius} km · ` : ""}
                {m.status === "done"
                  ? "selesai"
                  : m.status === "busy"
                    ? "diproses"
                    : m.status === "warn"
                      ? "perlu verifikasi"
                      : "belum"}
              </div>
            </div>
            <div className={daftar.score}>{m.skor ?? "—"}</div>
          </button>
        ))}

        <Link href="/analisa-lokasi/dosir" className={daftar.summary}>
          Ringkasan Kelayakan Tapak
        </Link>
      </div>
    </div>
  );
}
