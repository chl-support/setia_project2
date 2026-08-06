/**
 * Grafik posisi harga vs kompetitor (PRD §M8: "harga usulan kita di antara
 * sebaran kompetitor"). Port langsung dari `scatterSvg()` di mockup.
 */

/** [luas bangunan m², harga jt] */
const PTS: [number, number][] = [
  [45, 520],
  [52, 610],
  [60, 720],
  [38, 430],
  [70, 880],
  [55, 640],
  [48, 560],
  [64, 790],
];

const USULAN: [number, number] = [50, 590];

const x = (v: number) => 34 + ((v - 30) / 50) * 250;
const y = (v: number) => 150 - ((v - 380) / 560) * 120;

export default function PriceScatter() {
  return (
    <svg
      viewBox="0 0 310 180"
      width="100%"
      style={{ display: "block" }}
      role="img"
      aria-label="Sebaran harga kompetitor terhadap luas bangunan, dengan posisi usulan kita"
    >
      <line x1={34} y1={150} x2={296} y2={150} stroke="rgba(32,30,29,.3)" />
      <line x1={34} y1={20} x2={34} y2={150} stroke="rgba(32,30,29,.3)" />

      {PTS.map((p, i) => (
        <circle
          key={`p${i}`}
          cx={x(p[0])}
          cy={y(p[1])}
          r={4}
          fill="none"
          stroke="rgba(32,30,29,.55)"
          strokeWidth={1.4}
        />
      ))}

      <circle
        cx={x(USULAN[0])}
        cy={y(USULAN[1])}
        r={7}
        fill="rgba(214,0,108,.15)"
        stroke="#d6006c"
        strokeWidth={2}
      />
      <text
        x={x(USULAN[0]) + 11}
        y={y(USULAN[1]) + 4}
        fill="#201e1d"
        style={{ font: '600 10px "Source Serif 4",serif' }}
      >
        Usulan kita
      </text>

      <text
        x={165}
        y={170}
        textAnchor="middle"
        fill="rgba(32,30,29,.5)"
        style={{ font: '400 9.5px "Source Serif 4",serif' }}
      >
        luas bangunan (m²)
      </text>
      <text
        x={8}
        y={88}
        transform="rotate(-90 8 88)"
        textAnchor="middle"
        fill="rgba(32,30,29,.5)"
        style={{ font: '400 9.5px "Source Serif 4",serif' }}
      >
        harga (jt)
      </text>
    </svg>
  );
}
