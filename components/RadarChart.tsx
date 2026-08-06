/**
 * Radar delapan sumbu untuk Ringkasan Kelayakan Tapak (PRD §5.5.11).
 * Port langsung dari `radarSvg()` di mockup.
 */

const AXES = [
  "Potensi lokasi",
  "Aksesibilitas",
  "Konektivitas",
  "Lingkungan",
  "Legal",
  "Kompetitif",
  "Fasilitas",
  "Pasar",
];

const VALS = [4, 3, 4, 3, 2, 3, 4, 4];

const CX = 175;
const CY = 155;
const RAD = 96;

/** Titik pada sumbu ke-i untuk nilai v (skala 1–5). */
function pt(i: number, v: number): [number, number] {
  const a = (Math.PI * 2 * i) / 8 - Math.PI / 2;
  return [CX + Math.cos(a) * RAD * (v / 5), CY + Math.sin(a) * RAD * (v / 5)];
}

export default function RadarChart() {
  return (
    <svg
      viewBox="0 0 350 310"
      width="100%"
      style={{ display: "block" }}
      role="img"
      aria-label="Radar delapan sumbu skor kelayakan tapak"
    >
      {[1, 2, 3, 4, 5].map((step) => (
        <polygon
          key={`g${step}`}
          fill="none"
          stroke="rgba(32,30,29,.16)"
          strokeWidth={1}
          points={AXES.map((_, i) => pt(i, step).join(",")).join(" ")}
        />
      ))}

      {AXES.map((a, i) => {
        const e = pt(i, 5);
        const t = pt(i, 6.35);
        return (
          <g key={i}>
            <line x1={CX} y1={CY} x2={e[0]} y2={e[1]} stroke="rgba(32,30,29,.16)" />
            <text
              x={t[0]}
              y={t[1] + 3}
              textAnchor="middle"
              style={{ font: '400 9.5px "Source Serif 4", serif' }}
              fill="rgba(32,30,29,.6)"
            >
              {a}
            </text>
          </g>
        );
      })}

      <polygon
        points={VALS.map((v, i) => pt(i, v).join(",")).join(" ")}
        fill="rgba(0,136,176,.15)"
        stroke="#0088b0"
        strokeWidth={2}
      />
      {VALS.map((v, i) => {
        const p = pt(i, v);
        return <circle key={`d${i}`} cx={p[0]} cy={p[1]} r={3} fill="#0088b0" />;
      })}
    </svg>
  );
}
