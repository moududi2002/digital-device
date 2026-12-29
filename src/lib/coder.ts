import { parse, type Bit } from './logic'
import { netFromNodes, type Net } from './netlist'

/** বিট সারি থেকে সংখ্যা, বামেরটি সবচেয়ে বড় ঘর */
export const toNum = (b: Bit[]) => b.reduce<number>((n, x) => n * 2 + x, 0)
export const toBits = (n: number, w: number) => Array.from({ length: w }, (_, i) => ((n >> (w - 1 - i)) & 1) as Bit)
const NAMES = ['A', 'B', 'C']

/** 2ⁿ-থেকে-n এনকোডার: যে ইনপুটের নম্বরে বিটটি 1, সেগুলোর OR */
export function encoder(w: 2 | 3): Net {
  const inputs = Array.from({ length: 2 ** w }, (_, i) => `I_${i}`)
  const gates = Array.from({ length: w }, (_, k) => ({ id: `g${k + 1}`, op: 'OR' as const, in: inputs.filter((_, i) => toBits(i, w)[k]) }))
  return { inputs, gates, outs: gates.map((g, k) => ({ name: NAMES[k], from: g.id })) }
}
export const encEq = (w: 2 | 3) => encoder(w).gates.map((g, k) => `${NAMES[k]} = ${g.in.join('+')}`)

/** n-থেকে-2ⁿ ডিকোডারের i নম্বর আউটপুট */
export const decTerm = (i: number, w: 2 | 3) => toBits(i, w).map((b, k) => NAMES[k] + (b ? '' : "'")).join('.')
export const decoder = (w: 2 | 3): Net => netFromNodes(Array.from({ length: 2 ** w }, (_, i) => [`D_${i}`, parse(decTerm(i, w))]))
