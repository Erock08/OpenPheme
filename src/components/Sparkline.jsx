// Mini-Sparkline für Indizes und Watchlist.
// Nutzt CSS-Variablen für die Farbgebung — bleibt mit dem Bauhaus-Schema konsistent.
export default function Sparkline({
  data,
  width = 120,
  height = 36,
  positive = true,
  strokeWidth = 1.6,
}) {
  if (!data || data.length < 2) return null

  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const stepX = width / (data.length - 1)

  const points = data.map((v, i) => [
    i * stepX,
    height - ((v - min) / range) * (height - 4) - 2,
  ])

  const line = points
    .map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`))
    .join(' ')
  const area = `${line} L${width},${height} L0,${height} Z`

  const color = positive ? 'var(--pos)' : 'var(--neg)'
  const fill = positive ? 'rgba(22,124,78,0.10)' : 'rgba(196,43,58,0.10)'

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true" className="block">
      <path d={area} fill={fill} />
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}
