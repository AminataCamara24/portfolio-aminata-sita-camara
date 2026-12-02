// Répartit n points de façon régulière sur une sphère (spirale de Fibonacci).
// Utilisé par le nuage 3D de compétences.
export function pointsFibonacci(n) {
  const points = []
  const or = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = n === 1 ? 0 : 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const a = or * i
    points.push({ x: Math.cos(a) * r, y, z: Math.sin(a) * r })
  }
  return points
}

/** Fait tourner un point autour des axes X puis Y. */
export function tourner({ x, y, z }, ax, ay) {
  const cy = Math.cos(ax), sy = Math.sin(ax)
  const y1 = y * cy - z * sy
  const z1 = y * sy + z * cy
  const cx = Math.cos(ay), sx = Math.sin(ay)
  return { x: x * cx + z1 * sx, y: y1, z: -x * sx + z1 * cx }
}
