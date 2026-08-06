import Link from "next/link";
import AppShell from "@/components/AppShell";
import CanvasFrame from "@/components/CanvasFrame";
import { aktivitas, proyek } from "@/lib/data";
import styles from "./dashboard.module.css";

/** 4 kartu menu — PRD §5.1. Analisa Lokasi ditonjolkan sebagai fitur inti. */
const MENU = [
  {
    judul: "Chatbot AI",
    desc: "Tanya apa saja ke asisten; riwayat obrolan tersimpan.",
    href: "/chatbot",
    aksen: false,
  },
  {
    judul: "Knowledge",
    desc: "Tanya-jawab atas dokumen Excel, PDF, dan Word yang diupload.",
    href: "/knowledge",
    aksen: false,
  },
  {
    judul: "Studio Gambar",
    desc: "Buat gambar dari prompt, susun jadi carousel promosi.",
    href: "/studio-gambar",
    aksen: false,
  },
  {
    judul: "Analisa Lokasi",
    desc: "Kelayakan tapak menyeluruh: 10 modul + rangkuman.",
    href: "/analisa-lokasi",
    aksen: true,
  },
] as const;

export default function Dashboard() {
  return (
    <CanvasFrame id="1a">
      <AppShell menu="Dashboard" judul="Dashboard">
        <div className={styles.body}>
          <div>
            <div className={styles.greeting}>Halo, Rian 👋</div>
            <div className={styles.date}>Rabu, 6 Agustus 2026</div>
          </div>

          <div className={styles.menuGrid}>
            {MENU.map((m) => (
              <Link
                key={m.judul}
                href={m.href}
                className={`${styles.menuCard} ${m.aksen ? styles.menuCardAccent : ""}`}
              >
                <div className={styles.menuIcon} />
                <div className={styles.menuTitle}>{m.judul}</div>
                <div className={styles.menuDesc}>{m.desc}</div>
                <span className={`wf-btn ${styles.menuBtn} ${m.aksen ? "wf-btn-accent" : ""}`}>
                  Buka
                </span>
              </Link>
            ))}
          </div>

          <div className={styles.panels}>
            <div className={styles.col}>
              <div className={styles.panelHead}>
                <div className={styles.panelTitle}>Proyek Aktif</div>
                <div className={styles.panelSub}>3 tapak terakhir dianalisa</div>
                <Link href="/analisa-lokasi/proyek" className={styles.panelLink}>
                  Lihat semua →
                </Link>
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

              <Link href="/analisa-lokasi/tapak-baru" className={styles.newSite}>
                + Tapak Baru
              </Link>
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
      </AppShell>
    </CanvasFrame>
  );
}
