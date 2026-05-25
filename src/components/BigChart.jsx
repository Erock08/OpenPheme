// Großer Aktienchart mit Y-Achsen-Grid, X-Labels und Bauhaus-Rahmen.
// Ist responsiv über viewBox skaliert.
export default function BigChart({ data, positive = true }) {
  const W = 880
  const H = 340
  const padL = 56
  const padR = 16
  const padT = 24
  const padB = 28
  const innerW = W - padL - padR
  const innerH = H - padT - padB

  if (!data || data.length < 2) return null

  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const stepX = innerW / (data.length - 1)

  const points = data.map((v, i) => [
    padL + i * stepX,
    padT + innerH - ((v - min) / range) * innerH,
  ])

  const line = points
    .map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`))
    .join(' ')
  const area = `${line} L${padL + innerW},${padT + innerH} L${padL},${padT + innerH} Z`

  const color = positive ? 'var(--pos)' : 'var(--neg)'
  const fill = positive ? 'rgba(22,124,78,0.10)' : 'rgba(196,43,58,0.10)'

  // Y-Achsen-Ticks: 5 gleichmäßig verteilte Linien + Labels
  const yTicks = 5
  const yValues = Array.from({ length: yTicks }, (_, i) => min + (range * i) / (yTicks - 1))

  // X-Labels statisch (Tagesverlauf in NY-Börsenzeit als sinnvoller Platzhalter)
  const xLabels = ['09:30', '11:00', '12:30', '14:00', '15:30']

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" className="block" aria-hidden="true">
      {/* Y-Grid + Labels */}
      {yValues.map((v, i) => {
        const y = padT + innerH - (i / (yTicks - 1)) * innerH
        return (
          <g key={i}>
            <line
              x1={padL}
              x2={padL + innerW}
              y1={y}
              y2={y}
              stroke="rgba(10,10,10,0.12)"
              strokeDasharray="2 4"
            />
            <text
              x={padL - 10}
              y={y + 4}
              textAnchor="end"
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              fill="var(--muted)"
            >
              {v.toFixed(2)}
            </text>
          </g>
        )
      })}

      {/* X-Labels */}
      {xLabels.map((lbl, i) => {
        const x = padL + (innerW / (xLabels.length - 1)) * i
        return (
          <text
            key={i}
            x={x}
            y={H - 8}
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            fill="var(--muted)"
          >
            {lbl}
          </text>
        )
      })}

      {/* Fläche + Linie */}
      <path d={area} fill={fill} />
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />

      {/* Letzter Punkt als Marker */}
      <circle
        cx={points[points.length - 1][0]}
        cy={points[points.length - 1][1]}
        r="4"
        fill={color}
        stroke="var(--paper)"
        strokeWidth="2"
      />

      {/* Bauhaus-Rahmen ums Chart-Inneres */}
      <rect
        x={padL}
        y={padT}
        width={innerW}
        height={innerH}
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.5"
      />
    </svg>
  )
}
