/**
 * Peta skematik — bukan geo sungguhan.
 *
 * Port langsung dari `mapSvg()` di mockup. Wireframe ini sengaja menggambar
 * jalan dan blok secara deterministik dari indeks, bukan dari data koordinat:
 * penyedia peta belum diputuskan (PRD §8) dan koordinat Western District belum
 * ada. Ganti komponen ini dengan peta sungguhan saat penyedia dipilih —
 * antarmuka propsnya (radius sebagai `rings`, jumlah pin) sudah menyerupai
 * kebutuhan peta radius pada PRD §6.
 */

const ROADS = [
  "M0 300 L640 250",
  "M0 470 L640 430",
  "M120 0 L200 600",
  "M420 0 L380 600",
  "M0 120 L300 0",
  "M330 300 L640 520",
  "M0 560 L640 590",
];

/** Titik kompetitor sebagai fraksi dari kotak peta. */
const PINS: [number, number][] = [
  [0.22, 0.28],
  [0.68, 0.22],
  [0.74, 0.62],
  [0.3, 0.76],
  [0.58, 0.82],
  [0.12, 0.55],
  [0.85, 0.44],
  [0.44, 0.18],
];

type Props = {
  width: number;
  height: number;
  /** Cincin radius analisa, sebagai fraksi dari sisi terpendek. */
  rings?: number[];
  /** Berapa pin bawaan yang digambar; semua bila tidak diisi. */
  pins?: number;
  /** Tulisan "Tapak" di samping penanda tapak. */
  label?: boolean;
  /**
   * Titik hasil analisa sebagai fraksi [x, y]. Bila diisi, menggantikan pin
   * bawaan — dipakai halaman Analisa Lokasi supaya peta memetakan temuan
   * sungguhan, bukan hiasan (PRD §3).
   */
  titik?: [number, number][];
  /** Indeks titik yang sedang disorot dari tabel temuan. */
  sorot?: number | null;
  /** Sembunyikan semua titik — dipakai saklar layer. */
  sembunyikanTitik?: boolean;
  onPilihTitik?: (i: number) => void;
};

export default function SchematicMap({
  width: w,
  height: h,
  rings = [1],
  pins,
  label = true,
  titik,
  sorot = null,
  sembunyikanTitik = false,
  onPilihTitik,
}: Props) {
  const cx = w * 0.46;
  const cy = h * 0.5;
  const s = w / 640;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      style={{ display: "block" }}
      role="img"
      aria-label="Peta skematik tapak dengan radius analisa dan titik kompetitor"
    >
      <rect width={w} height={h} fill="#efedea" />

      {/* petak lahan / blok */}
      {Array.from({ length: 26 }, (_, i) => (
        <rect
          key={`b${i}`}
          x={((i * 97) % (w - 60)) + 10}
          y={((i * 143) % (h - 50)) + 8}
          width={26 + (i % 4) * 16}
          height={18 + (i % 3) * 12}
          fill="none"
          stroke="rgba(32,30,29,.13)"
          strokeWidth={1}
        />
      ))}

      <g>
        {ROADS.map((d, i) => (
          <path
            key={i}
            d={d}
            transform={`scale(${s} ${h / 600})`}
            fill="none"
            stroke="rgba(32,30,29,.3)"
            strokeWidth={i < 2 ? 3 : 1.6}
          />
        ))}
      </g>

      {rings.map((r, i) => (
        <circle
          key={`r${i}`}
          cx={cx}
          cy={cy}
          r={r * Math.min(w, h) * 0.36}
          fill="rgba(0,136,176,.05)"
          stroke="#0088b0"
          strokeWidth={1}
          strokeDasharray="5 5"
        />
      ))}

      {!sembunyikanTitik &&
        (titik ?? PINS.slice(0, pins ?? PINS.length)).map((p, i) => {
          const disorot = titik != null && i === sorot;
          return (
            <circle
              key={`p${i}`}
              cx={p[0] * w}
              cy={p[1] * h}
              r={disorot ? 8 : 4.5}
              fill={disorot ? "rgba(214,0,108,.2)" : "#f3f2f2"}
              stroke={disorot ? "#d6006c" : "#201e1d"}
              strokeWidth={disorot ? 2.5 : 1.5}
              style={onPilihTitik ? { cursor: "pointer" } : undefined}
              onClick={onPilihTitik ? () => onPilihTitik(i) : undefined}
            />
          );
        })}

      {/* penanda tapak */}
      <rect
        x={cx - 13}
        y={cy - 13}
        width={26}
        height={26}
        fill="rgba(214,0,108,.12)"
        stroke="#d6006c"
        strokeWidth={2}
      />
      {label && (
        <text x={cx + 20} y={cy + 4} fill="#201e1d" style={{ font: '600 12px "Source Serif 4", serif' }}>
          Tapak
        </text>
      )}
    </svg>
  );
}
