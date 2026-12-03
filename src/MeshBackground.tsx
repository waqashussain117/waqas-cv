import { useMemo } from 'react'

// A jittered-grid triangulation: a nod to mesh generation, drawn as a faint wireframe.
function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export default function MeshBackground() {
  const { lines, nodes } = useMemo(() => {
    const rand = mulberry32(117)
    const cols = 16
    const rows = 8
    const w = 1200
    const h = 600
    const dx = w / cols
    const dy = h / rows
    const pts: [number, number][][] = []
    for (let r = 0; r <= rows; r++) {
      const row: [number, number][] = []
      for (let c = 0; c <= cols; c++) {
        const edge = r === 0 || c === 0 || r === rows || c === cols
        const jx = edge ? 0 : (rand() - 0.5) * dx * 0.7
        const jy = edge ? 0 : (rand() - 0.5) * dy * 0.7
        // gently fold the surface like a bedding plane
        const fold = Math.sin((c / cols) * Math.PI * 1.4) * 40 * (r / rows)
        row.push([c * dx + jx, r * dy + jy + fold])
      }
      pts.push(row)
    }
    const segs: string[] = []
    for (let r = 0; r <= rows; r++) {
      for (let c = 0; c <= cols; c++) {
        const p = pts[r][c]
        if (c < cols) segs.push(`M${p[0]},${p[1]}L${pts[r][c + 1][0]},${pts[r][c + 1][1]}`)
        if (r < rows) segs.push(`M${p[0]},${p[1]}L${pts[r + 1][c][0]},${pts[r + 1][c][1]}`)
        if (r < rows && c < cols) {
          const q = (r + c) % 2 === 0 ? pts[r + 1][c + 1] : pts[r + 1][c]
          const s = (r + c) % 2 === 0 ? p : pts[r][c + 1]
          segs.push(`M${s[0]},${s[1]}L${q[0]},${q[1]}`)
        }
      }
    }
    return { lines: segs.join(''), nodes: pts.flat() }
  }, [])

  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full text-teal-700/15 dark:text-teal-300/10"
    >
      <defs>
        <linearGradient id="fade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0" />
          <stop offset="0.5" stopColor="white" stopOpacity="1" />
        </linearGradient>
        <mask id="m">
          <rect width="1200" height="640" fill="url(#fade)" />
        </mask>
      </defs>
      <g mask="url(#m)">
        <path d={lines} fill="none" stroke="currentColor" strokeWidth="1" />
        {nodes.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.8" fill="currentColor" />
        ))}
      </g>
    </svg>
  )
}
