import type { Bit } from './logic'

/** null = অনির্ধারিত মান */
export type V = Bit | null
export type FF = 'SR' | 'D' | 'JK' | 'T'
export type In = Record<string, Bit>
export const PINS: Record<FF, string[]> = { SR: ['S', 'R'], D: ['D'], JK: ['J', 'K'], T: ['T'] }

/** একটি ক্লক পালসের পরে Q এর মান, সংজ্ঞা অনুযায়ী */
export function next(type: FF, x: In, q: V): V {
  if (type === 'D') return x.D
  if (type === 'T') return x.T ? (q === null ? null : ((1 - q) as Bit)) : q
  const [set, reset] = type === 'SR' ? [x.S, x.R] : [x.J, x.K]
  if (set && reset) return type === 'SR' || q === null ? null : ((1 - q) as Bit)
  return set ? 1 : reset ? 0 : q
}

export const nand = (...a: V[]): V => (a.includes(0) ? 1 : a.includes(null) ? null : 0)
export const nor = (...a: V[]): V => (a.includes(1) ? 0 : a.includes(null) ? null : 1)
const not = (a: Bit) => (1 - a) as Bit

/** চার NAND এর বর্তনী: a, b ক্লক নিয়ন্ত্রণ করে; q, qn মান ধরে রাখে */
export interface Frame { cp: Bit; a: V; b: V; q: V; qn: V }
const inv = (q: V): V => (q === null ? null : not(q))
export const rest = (q: V): Frame => ({ cp: 0, a: 1, b: 1, q, qn: inv(q) })

/** গেট ধরে ধরে হিসাব: প্রতিটি ফ্রেমে সংকেত ঠিক একটি গেট পার হয়। পালস দুই গেট সময় 1 থাকে */
export function trace(type: FF, x: In, q0: V): Frame[] {
  const out = [rest(q0)]
  for (const cp of [1, 1, 0, 0, 0, 0] as Bit[]) {
    const p = out.at(-1)!
    const [a, b] = type === 'SR' ? [nand(x.S, p.cp), nand(x.R, p.cp)] : type === 'D' ? [nand(x.D, p.cp), nand(not(x.D), p.cp)]
      : type === 'JK' ? [nand(x.J, p.cp, p.qn), nand(x.K, p.cp, p.q)] : [nand(x.T, p.cp, p.qn), nand(x.T, p.cp, p.q)]
    const f: Frame = { cp, a, b, q: nand(p.a, p.qn), qn: nand(p.b, p.q) }
    // দুটি আউটপুট সমান থেকে ধরে রাখার অবস্থায় ফিরলে কোন দিকে পড়বে বলা যায় না
    if (!cp && a === 1 && b === 1 && f.q !== null && f.q === f.qn) f.q = f.qn = null
    out.push(f)
  }
  return out
}

/** ক্লক ছাড়া ল্যাচ। NOR: উপরে R, নিচে S (1 এ কাজ করে)। NAND: উপরে S̅, নিচে R̅ (0 তে কাজ করে) */
export function latch(op: 'NOR' | 'NAND', top: Bit, bottom: Bit, s: { q: V; qn: V }): { q: V; qn: V }[] {
  const g = op === 'NOR' ? nor : nand, idle = op === 'NOR' ? 0 : 1, out = [s]
  for (let i = 0; i < 4; i++) {
    const p = out.at(-1)!
    out.push(top === idle && bottom === idle && p.q === p.qn ? { q: null, qn: null } : { q: g(top, p.qn), qn: g(bottom, p.q) })
  }
  return out
}
