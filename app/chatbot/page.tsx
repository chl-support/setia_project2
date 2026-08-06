import AppShell from "@/components/AppShell";
import CanvasFrame from "@/components/CanvasFrame";
import { obrolan, pesan } from "@/lib/data";
import styles from "./chatbot.module.css";

export default function Chatbot() {
  return (
    <CanvasFrame id="chatbot" label="Chatbot AI — area chat penuh, riwayat obrolan di panel kiri-dalam">
      <AppShell menu="Chatbot AI" judul="Chatbot AI">
        <div className={styles.layout}>
          <div className={styles.history}>
            <div className={styles.historyHead}>
              <span className={`wf-btn ${styles.newChat}`}>+ Obrolan baru</span>
            </div>
            <div className={styles.historyTitle}>Riwayat</div>
            {obrolan.map((o) => (
              <div key={o.judul} className={`${styles.chat} ${o.aktif ? styles.chatActive : ""}`}>
                <div className={styles.chatTitle}>{o.judul}</div>
                <div className={styles.chatTime}>{o.waktu}</div>
              </div>
            ))}
          </div>

          <div className={styles.thread}>
            <div className={styles.messages}>
              {pesan.map((m, i) => (
                <div
                  key={i}
                  className={`${styles.row} ${m.dari === "user" ? styles.rowUser : ""}`}
                >
                  <div
                    className={`${styles.bubble} ${m.dari === "user" ? styles.bubbleUser : ""}`}
                  >
                    {m.teks}
                    <div className={styles.time}>{m.waktu}</div>
                  </div>
                </div>
              ))}

              {/* status mengetik — bentuknya dikunci di sini, animasinya menyusul */}
              <div className={styles.typing}>
                <span className={styles.dots} aria-hidden>
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                </span>
                AI sedang mengetik…
              </div>
            </div>

            <div className={styles.composer}>
              <div className={styles.composerRow}>
                <textarea
                  className={`wf-field ${styles.input}`}
                  rows={2}
                  placeholder="Tanya apa saja soal tapak, pasar, atau dokumen yang sudah diupload…"
                  aria-label="Tulis pesan"
                />
                <span className="wf-btn wf-btn-md wf-btn-accent">Kirim</span>
              </div>
              <div className="wf-stub">
                <b>Batas tahap wireframe.</b> Kotak ini bisa diketik, tapi jawaban AI belum
                tersambung — perlu <code>OPENAI_API_KEY</code> dan endpoint chat (PRD §8). Percakapan
                di atas adalah contoh.
              </div>
            </div>
          </div>
        </div>
      </AppShell>
    </CanvasFrame>
  );
}
