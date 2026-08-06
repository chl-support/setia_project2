import CanvasFrame from "@/components/CanvasFrame";
import IconRail from "@/components/IconRail";
import { PenyediaRuang } from "@/lib/store";
import ModulNav from "./ModulNav";
import Kerja from "./Kerja";
import styles from "./peta.module.css";

/**
 * Ruang kerja Analisa Lokasi — pola PRD §3: peta di kiri, panel hasil di kanan,
 * keduanya saling menyorot. Berbeda dengan 1c/1d yang masih wireframe beku,
 * halaman ini sudah bisa diisi: skor, tabel temuan, radius, dan catatan
 * tersimpan di browser (lihat lib/store.tsx).
 */
export default function AnalisaLokasi() {
  return (
    <CanvasFrame
      id="1b"
      label="Analisa Lokasi — ruang kerja interaktif: peta kiri + panel hasil kanan, data bisa diubah"
    >
      <div className={styles.screen}>
        <PenyediaRuang>
          <IconRail aktif="Analisa Lokasi" />
          <ModulNav />
          <Kerja />
        </PenyediaRuang>
      </div>
    </CanvasFrame>
  );
}
