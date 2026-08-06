import type { Metadata } from "next";
import "../styles/broadsheet.css";
import "../styles/wireframe.css";
import "./canvas.css";

export const metadata: Metadata = {
  title: "Harmoni AI Workspace — wireframe",
  description:
    "Wireframe struktur Harmoni AI Workspace (desktop 1280): Dashboard dan tiga opsi halaman Analisa Lokasi.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
