import AppShell from "@/components/AppShell";
import CanvasFrame from "@/components/CanvasFrame";
import StudioForm from "./StudioForm";

export default function StudioGambar() {
  return (
    <CanvasFrame
      id="studio-gambar"
      label="Studio Gambar — prompt + jumlah slide + rasio, hasil tampil sebagai carousel"
    >
      <AppShell menu="Studio Gambar" judul="Studio Gambar">
        <div className="wf-page">
          <StudioForm />

          <div className="wf-stub">
            <b>Batas tahap wireframe.</b> Jumlah slide dan rasio sudah bisa diubah — kotak gambar
            ikut berganti bentuk. Yang belum: tombol Generate belum memanggil model gambar, perlu{" "}
            <code>OPENAI_API_KEY</code> (<code>gpt-image-1</code>, PRD §8). Kartu terakhir sengaja
            ditahan di keadaan memuat supaya polanya terlihat.
          </div>
        </div>
      </AppShell>
    </CanvasFrame>
  );
}
