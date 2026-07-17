export function rng(s: number) {
  const seed = s.toString()
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }

  h ^= h >>> 16
  h = Math.imul(h, 0x85ebca6b)
  h ^= h >>> 13
  h = Math.imul(h, 0xc2b2ae35)
  h ^= h >>> 16

  return (h >>> 0) / 4294967296
}

export function lerp(min: number, max: number, t: number) {
  return min + (max - min) * t
}
export const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x))

export function weightedRandom<T extends string>(weights: Record<T, number>): T | null {
  const totalWeight = (Object.values(weights) as number[]).reduce((a, b) => a + b, 0)
  if (totalWeight <= 0) return null
  let r = Math.random() * totalWeight
  for (const [event, weight] of Object.entries(weights) as [T, number][]) {
    r -= weight
    if (r < 0) return event
  }
  // typescript ko khush karne ke liye
  return Object.keys(weights)[0] as T
}
