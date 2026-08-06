import styles from "./Topbar.module.css";

export default function Topbar({ judul }: { judul: string }) {
  return (
    <div className={styles.topbar}>
      <div className={styles.title}>{judul}</div>
      <div className={styles.divider} />
      <div className={styles.picker}>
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
  );
}
