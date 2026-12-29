import { parse, type Bit } from './logic'
import { netFromNodes, type Gate, type Net } from './netlist'
import type { Op } from './logic'

const G = (id: string, op: Op, ...ins: string[]): Gate => ({ id, op, in: ins })
const AB = ['A', 'B'], ABC = ['A', 'B', 'C_i']
const half = (S: string, C: string) => [{ name: 'S', from: S }, { name: 'C', from: C }]
const full = (S: string, C: string) => [{ name: 'S', from: S }, { name: 'C_o', from: C }]

/** একই যন্ত্রের নানা বর্তনী। প্রতিটি টেস্টে সাধারণ যোগের সঙ্গে মেলানো হয় */
export const ADDERS = {
  ha: { inputs: AB, gates: [G('s', 'XOR', 'A', 'B'), G('c', 'AND', 'A', 'B')], outs: half('s', 'c') },
  'ha-basic': netFromNodes([['S', parse("A'.B+A.B'")], ['C', parse('A.B')]]),
  'ha-nand': { inputs: AB, gates: [G('g1', 'NAND', 'A', 'B'), G('g2', 'NAND', 'A', 'g1'), G('g3', 'NAND', 'g1', 'B'), G('s', 'NAND', 'g2', 'g3'), G('c', 'NAND', 'g1', 'g1')], outs: half('s', 'c') },
  'ha-nor': { inputs: AB, gates: [G('g1', 'NOR', 'A', 'A'), G('g2', 'NOR', 'B', 'B'), G('g3', 'NOR', 'A', 'B'), G('c', 'NOR', 'g1', 'g2'), G('s', 'NOR', 'c', 'g3')], outs: half('s', 'c') },
  fa: { inputs: ABC, gates: [G('x', 'XOR', 'A', 'B'), G('s', 'XOR', 'x', 'C_i'), G('a1', 'AND', 'A', 'B'), G('a2', 'AND', 'B', 'C_i'), G('a3', 'AND', 'A', 'C_i'), G('c', 'OR', 'a1', 'a2', 'a3')], outs: full('s', 'c') },
  fa2: { inputs: ABC, gates: [G('s1', 'XOR', 'A', 'B'), G('c1', 'AND', 'A', 'B'), G('s', 'XOR', 'C_i', 's1'), G('c2', 'AND', 'C_i', 's1'), G('c', 'OR', 'c2', 'c1')], outs: full('s', 'c') },
  'fa-nand': { inputs: ABC, gates: [G('g1', 'NAND', 'A', 'B'), G('g2', 'NAND', 'A', 'g1'), G('g3', 'NAND', 'g1', 'B'), G('g4', 'NAND', 'g2', 'g3'), G('g5', 'NAND', 'g4', 'C_i'), G('g6', 'NAND', 'g4', 'g5'), G('g7', 'NAND', 'g5', 'C_i'), G('s', 'NAND', 'g6', 'g7'), G('c', 'NAND', 'g5', 'g1')], outs: full('s', 'c') },
  'fa-nor': { inputs: ABC, gates: [G('g1', 'NOR', 'A', 'B'), G('g2', 'NOR', 'A', 'g1'), G('g3', 'NOR', 'g1', 'B'), G('g4', 'NOR', 'g2', 'g3'), G('g5', 'NOR', 'g4', 'C_i'), G('g6', 'NOR', 'g4', 'g5'), G('g7', 'NOR', 'g5', 'C_i'), G('s', 'NOR', 'g6', 'g7'), G('c', 'NOR', 'g5', 'g1')], outs: full('s', 'c') },
} satisfies Record<string, Net>
export type AdderKind = keyof typeof ADDERS

export const fullAdd = (a: Bit, b: Bit, c: Bit) => ({ s: (a ^ b ^ c) as Bit, c: ((a & b) | (b & c) | (a & c)) as Bit })

/** বিট সারি, বামেরটি সবচেয়ে বড় ঘর। c[i] = i নম্বর ঘরে (ডান থেকে) ঢোকা ক্যারি, c[n] = শেষ ক্যারি */
export function ripple(a: Bit[], b: Bit[], c0: Bit = 0) {
  const n = a.length, c: Bit[] = [c0], s: Bit[] = Array(n).fill(0)
  for (let i = 0; i < n; i++) { const r = fullAdd(a[n - 1 - i], b[n - 1 - i], c[i]); s[n - 1 - i] = r.s; c.push(r.c) }
  return { s, c }
}

/** সিরিয়াল অ্যাডারের অবস্থা: তিনটি শিফট রেজিস্টার ও ক্যারি রাখার একটি D ফ্লিপ-ফ্লপ */
export interface Serial { a: (Bit | null)[]; b: (Bit | null)[]; s: (Bit | null)[]; c: Bit; log: { a: Bit; b: Bit; ci: Bit; s: Bit; co: Bit }[] }
export const serialStart = (a: Bit[], b: Bit[]): Serial => ({ a, b, s: a.map(() => null), c: 0, log: [] })
/** এখন ফুল অ্যাডারের মুখে যে তিন বিট আছে তার ফল */
export const serialNow = (x: Serial) => { const a = x.a.at(-1) ?? null, b = x.b.at(-1) ?? null; return a === null || b === null ? null : { a, b, ci: x.c, ...((r) => ({ s: r.s, co: r.c }))(fullAdd(a, b, x.c)) } }
export function serialPulse(x: Serial): Serial {
  const r = serialNow(x)
  if (!r) return x
  const shift = <T,>(v: T[], first: T) => [first, ...v.slice(0, -1)]
  return { a: shift(x.a, null), b: shift(x.b, null), s: shift(x.s, r.s), c: r.co, log: [...x.log, r] }
}
