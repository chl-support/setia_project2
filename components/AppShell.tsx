import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import styles from "./AppShell.module.css";

/**
 * Rangka bersama untuk layar yang memakai sidebar penuh: Dashboard dan keempat
 * menu inti. Layar Analisa Lokasi (1b/1c) memakai rel sempit, bukan rangka ini.
 */
export default function AppShell({
  menu,
  judul,
  children,
}: {
  /** Item sidebar yang sedang aktif. */
  menu: string;
  /** Judul yang tampil di topbar. */
  judul: string;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.screen}>
      <Sidebar aktif={menu} />
      <div className={styles.main}>
        <Topbar judul={judul} />
        {children}
      </div>
    </div>
  );
}
