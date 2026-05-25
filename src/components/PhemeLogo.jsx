// Offizielles OpenPheme-Logo: drei gestapelte Bauhaus-Mappen +
// klassische Herold-Trompete (vgl. Direction A aus der Design-Vorlage).
export default function PhemeLogo({ size = 36, onDark = false }) {
  const ink = onDark ? '#FAF7EF' : '#0A0A0A'

  // Wiederverwendbarer Mappen-Pfad: links oben mit Reiter, sonst rechteckig.
  const Folder = ({ x, y, w, h, color }) => (
    <g transform={`translate(${x},${y})`}>
      <path
        d={`M0 5 L13 5 L17 0 L${w} 0 L${w} ${h} L0 ${h} Z`}
        fill={color}
        stroke={ink}
        strokeWidth="2"
        strokeLinejoin="miter"
      />
    </g>
  )

  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      aria-label="OpenPheme"
      className="block shrink-0"
    >
      {/* Drei Mappen: gelb → rot → blau, leicht versetzt gestapelt */}
      <Folder x={10} y={46} w={70} h={54} color="#F4C430" />
      <Folder x={18} y={54} w={74} h={54} color="#E63946" />
      <Folder x={26} y={62} w={78} h={54} color="#2347E5" />

      {/* Klassische Trompete (Pheme als Götterbotin), diagonal nach oben rechts */}
      <g transform="translate(40, 52) rotate(-24)">
        <path
          d="M 4 -2 L 48 -2 C 56 -3, 64 -6, 70 -10 L 76 -12 L 76 12 L 70 10 C 64 6, 56 3, 48 2 L 4 2 Z"
          fill="#F4C430"
          stroke={ink}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Mundstück */}
        <circle cx="2" cy="0" r="3.6" fill="#F4C430" stroke={ink} strokeWidth="1.6" />
        {/* Andeutung des gerollten Rands */}
        <ellipse cx="74" cy="0" rx="1.6" ry="11" fill="none" stroke={ink} strokeWidth="1" opacity="0.45" />
        {/* Dunkler Bell-Innenraum für Tiefe */}
        <ellipse cx="76" cy="0" rx="2" ry="11" fill={ink} opacity="0.55" />
      </g>
    </svg>
  )
}
