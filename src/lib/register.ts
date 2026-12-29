import type { Bit } from './logic'

/** সারির বামেরটি সবচেয়ে বড় ঘর (MSB) */
export type Reg = Bit[]
export const shift = (r: Reg, dir: 'right' | 'left', into: Bit): { r: Reg; out: Bit } => (dir === 'right' ? { r: [into, ...r.slice(0, -1)], out: r.at(-1)! } : { r: [...r.slice(1), into], out: r[0] })

/**
 * রিপল কাউন্টার: এখানে q[0] হলো ডানের FF0 (LSB)। পালসের পর FF গুলো একে একে বদলায়, প্রতি ফ্রেমে একটি।
 * উপরে গুনতে আগেরটির 1→0 এ, নিচে গুনতে 0→1 এ পরেরটি টগল করে।
 */
export function rippleFrames(q: Bit[], dir: 'up' | 'down' = 'up'): Bit[][] {
  const out: Bit[][] = [q]
  for (let i = 0; i < q.length; i++) {
    const p = out.at(-1)!, n = p.map((b, k) => (k === i ? ((1 - b) as Bit) : b))
    out.push(n)
    if (n[i] !== (dir === 'up' ? 0 : 1)) break
  }
  return out
}
/** সিনক্রোনাস কাউন্টারে প্রতিটি FF এর T: নিচের সব Q এর AND */
export const syncT = (q: Bit[]): Bit[] => q.map((_, i) => +q.slice(0, i).every((b) => b === 1) as Bit)
export const syncNext = (q: Bit[]): Bit[] => { const t = syncT(q); return q.map((b, i) => (b ^ t[i]) as Bit) }

export const countOf = (q: Bit[]) => q.reduce<number>((n, b, i) => n + (b << i), 0)
/** মডিউলাস N এর কাউন্টারে কমপক্ষে কয়টি ফ্লিপ-ফ্লপ লাগে */
export const ffNeeded = (N: number) => { let n = 1; while (2 ** n < N) n++; return n }
