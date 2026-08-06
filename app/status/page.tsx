import { runChecks, type CheckStatus } from "@/lib/health";
import styles from "./status.module.css";

/**
 * Browser-readable view of the same checks `/api/health` returns, so the setup
 * can be verified without reading raw JSON. Not product UI — this is a setup
 * screen, and it deliberately stays outside the wireframe canvas chrome.
 */
export const dynamic = "force-dynamic";

const LABEL: Record<CheckStatus, string> = {
  ok: "JALAN",
  missing: "BELUM DISET",
  error: "GAGAL",
};

export default async function StatusPage() {
  const checks = await runChecks();
  const ok = checks.every((c) => c.status === "ok");

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Status koneksi layanan</h1>
      <p className={styles.lede}>
        Setiap baris diuji langsung ke layanannya saat halaman ini dibuka — bukan
        sekadar mengecek environment variable-nya ada. Sumber: PRD §8.
      </p>

      <p className={ok ? styles.summaryOk : styles.summaryBad}>
        {ok
          ? "Semua layanan terhubung."
          : "Ada layanan yang belum siap — lihat detail di bawah."}
      </p>

      <ul className={styles.list}>
        {checks.map((c) => (
          <li key={c.service} className={styles.item}>
            <div className={styles.head}>
              <span className={styles.service}>{c.service}</span>
              <span className={styles[c.status]}>{LABEL[c.status]}</span>
            </div>
            <code className={styles.env}>{c.envVar}</code>
            <p className={styles.detail}>{c.detail}</p>
          </li>
        ))}
      </ul>

      <p className={styles.foot}>
        Versi JSON: <code>/api/health</code>
      </p>
    </main>
  );
}
