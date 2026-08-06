import Link from "next/link";
import CanvasFrame from "@/components/CanvasFrame";
import Sidebar from "@/components/Sidebar";
import { aktivitas, proyek } from "@/lib/data";
import styles from "./dashboard.module.css";

/** 4 kartu menu — PRD §5.1. Hanya Analisa Lokasi yang sudah punya layar. */
const MENU = [
  {
    judul: "Chatbot AI",
    desc: "Tanya apa saja ke asisten; riwayat obrolan tersimpan.",
    href: null,
  },
  {
    judul: "Knowledge",
    desc: "Tanya-jawab atas dokumen Excel, PDF, dan Word yang diupload.",
    href: null,
  },
  {
    judul: "Studio Gambar",
    desc: "Buat gambar dari prompt, susun jadi carousel promosi.",
    href: null,
  },
  {
    judul: "Analisa Lokasi",
    desc: "Kelayakan tapak menyeluruh: 10 modul + rangkuman.",
    href: "/analisa-lokasi",
  },
] as const;

export default function Dashboard() {
  return (
    <CanvasFrame id="1a">
      <div className={styles.screen}>
        <Sidebar aktif="Dashboard" />

        <div className={styles.main}>
          <div className={styles.topbar}>
            <div className={styles.topTitle}>Dashboard</div>
            <div className={styles.topDivider} />
            <div className={styles.projectPicker}>
              Proyek aktif: <span className={styles.projectName}>Western District</span>
              <span className={styles.caret} aria-hidden>
                ▾
              </span>
            </div>
            <div className={styles.user}>
              <div className={styles.avatar} />
              <div className={styles.userName}>Rian</div>
            </div>
          </div>

          <div className={styles.body}>
            <div>
              <div className={styles.greeting}>Halo, Rian 👋</div>
              <div className={styles.date}>Rabu, 6 Agustus 2026</div>
            </div>

            <div className={styles.menuGrid}>
              {MENU.map((m) => {
                const aksen = m.href !== null;
                const isi = (
                  <>
                    <div className={styles.menuIcon} />
                    <div className={styles.menuTitle}>{m.judul}</div>
                    <div className={styles.menuDesc}>{m.desc}</div>
                    <span
                      className={`wf-btn ${styles.menuBtn} ${aksen ? "wf-btn-accent" : ""}`}
                    >
                      Buka
                    </span>
                  </>
                );
                const kelas = `${styles.menuCard} ${aksen ? styles.menuCardAccent : ""}`;
                return m.href ? (
                  <Link key={m.judul} href={m.href} className={kelas}>
                    {isi}
                  </Link>
                ) : (
                  <div key={m.judul} className={kelas}>
                    {isi}
                  </div>
                );
              })}
            </div>

            <div className={styles.panels}>
              <div className={styles.col}>
                <div className={styles.panelHead}>
                  <div className={styles.panelTitle}>Proyek Aktif</div>
                  <div className={styles.panelSub}>3 tapak terakhir dianalisa</div>
                  <span className={styles.panelLink}>Lihat semua →</span>
                </div>

                {proyek.map((p) => (
                  <Link key={p.nama} href="/analisa-lokasi" className={styles.projectRow}>
                    <div className={styles.miniMap}>
                      peta
                      <br />
                      mini
                    </div>
                    <div className={styles.projectInfo}>
                      <div className={styles.projectName2}>{p.nama}</div>
                      <div className={styles.projectMeta}>{p.meta}</div>
                    </div>
                    <div className={styles.progress}>
                      <div className={styles.progressLabels}>
                        <span>{p.progresLabel}</span>
                        <span>{p.status}</span>
                      </div>
                      <div className={`wf-track ${styles.progressTrack}`}>
                        <div className="wf-track-fill" style={{ width: p.lebar }} />
                      </div>
                    </div>
                    <div className={styles.chevron} aria-hidden>
                      ›
                    </div>
                  </Link>
                ))}

                <div className={styles.newSite}>+ Tapak Baru</div>
              </div>

              <div className={styles.col}>
                <div className={styles.panelTitle}>Aktivitas Terakhir</div>
                <div className={styles.activityPanel}>
                  {aktivitas.map((a) => (
                    <div key={a.teks} className={styles.activityRow}>
                      <div className={styles.activityDot} />
                      <div style={{ minWidth: 0 }}>
                        <div className={styles.activityText}>{a.teks}</div>
                        <div className={styles.activityTime}>{a.waktu}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className={styles.activityNote}>Data contoh — akan diisi dari log sistem.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CanvasFrame>
  );
}
