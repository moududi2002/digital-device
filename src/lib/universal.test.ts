import { describe, expect, it } from 'vitest'
import { combinations, equivalent, evaluate, parse, toEnv, toText, variables, type Bit, type Node } from './logic'
import { runNet } from './netlist'
import { betterStart, convert, gateExprs, universalNet, type Uni } from './universal'
import { MIN_GATES, XOR4 } from '../content/universal'

let seed = 5
const rnd = (n: number) => { seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff; return (seed >> 8) % n }
const make = (d: number, v: number): Node => {
  const r = rnd(10)
  if (d === 0 || r < 1) return { k: 'var', n: 'ABCD'[rnd(v)] }
  if (r < 3) return { k: 'not', a: make(d - 1, v) }
  return { k: r < 6 ? 'and' : r < 9 ? 'or' : 'xor', a: make(d - 1, v), b: { ...make(d - 1, v), paren: rnd(2) === 1 } } as Node
}

describe('সর্বজনীন গেট', () => {
  for (const mode of ['NAND', 'NOR'] as Uni[]) {
    it(`${mode}: gate counts of the book circuits`, () => {
      const n = (e: string) => universalNet(convert(parse(e), mode).end, mode).gates.length
      const want = mode === 'NAND' ? { "A'": 1, 'A.B': 2, 'A+B': 3, "(A+B)'": 4, 'A⊕B': 5, "(A⊕B)'": 5 } : { "A'": 1, 'A+B': 2, 'A.B': 3, "(A.B)'": 4, 'A⊕B': 6, "(A⊕B)'": 6 }
      for (const [e, k] of Object.entries(want)) expect(n(e), e).toBe(k)
    })
    it(`${mode}: 2500 random expressions, every step and the circuit agree with the original`, () => {
      for (let i = 0; i < 2500; i++) {
        const n = make(2 + rnd(3), 2 + rnd(3)), r = convert(n, mode)
        for (const s of r.steps) expect(equivalent(n, s.after), `${toText(n)} ${s.law} ${toText(s.after)}`).toBe(true)
        const net = universalNet(r.end, mode), ex = gateExprs(net)
        expect(net.gates.every((g) => g.op === mode)).toBe(true)
        const vars = variables(n)
        for (const b of combinations(vars.length)) { const env = toEnv(vars, b as Bit[]), v = runNet(net, env); expect(v[net.outs[0].from]).toBe(evaluate(n, env)); for (const g of net.gates) expect(evaluate(ex[g.id], env)).toBe(v[g.id]) }
      }
    })
    it(`${mode}: the stated minimum gate counts are truly minimal`, () => {
      // দুই ইনপুটের গেট দিয়ে সব সম্ভাব্য বর্তনী খুঁজে দেখা; সত্যক মান 4 বিটে, A=0011 B=0101
      const g = (a: number, b: number) => 15 - (mode === 'NAND' ? a & b : a | b)
      const best = new Map<number, number>()
      let level = new Set(['3,5'])
      for (let d = 1; d <= 5; d++) {
        const next = new Set<string>()
        for (const s of level) { const xs = s.split(',').map(Number); for (const a of xs) for (const b of xs) { const y = g(a, b); if (!xs.includes(y)) { if (!best.has(y)) best.set(y, d); next.add([...xs, y].sort((p, q) => p - q).join()) } } }
        level = next
      }
      const T: Record<string, number> = { NOT: 12, AND: 1, OR: 7, NAND: 14, NOR: 8, XOR: 6, XNOR: 9 }
      for (const [op, k] of Object.entries(MIN_GATES[mode])) expect(best.get(T[op]), op).toBe(k)
    })
  }
  it('the suggested rewrite is equivalent and matches the book answers', () => {
    const g = (e: string, m: Uni) => { const n = parse(e), b = betterStart(n, m); if (b) expect(equivalent(n, b.from), e).toBe(true); return b?.gates ?? universalNet(convert(n, m).end, m).gates.length }
    expect(g('(A+B).C', 'NAND')).toBe(3); expect(g("A.B'+C", 'NAND')).toBe(4); expect(g("A.B+A'.C", 'NAND')).toBe(4); expect(g("A.B+A'.C", 'NOR')).toBe(4); expect(g('A.B+C.D', 'NAND')).toBe(3)
    for (let i = 0; i < 400; i++) { const n = make(3, 4); for (const m of ['NAND', 'NOR'] as Uni[]) { const b = betterStart(n, m); if (b) expect(equivalent(n, b.from)).toBe(true) } }
  })
  it('hand-made XOR/XNOR circuits with 4 gates', () => {
    for (const [e, net] of [['A⊕B', XOR4.NAND], ["(A⊕B)'", XOR4.NOR]] as const) for (const [A, B] of combinations(2)) expect(runNet(net, { A, B })[net.outs[0].from]).toBe(evaluate(parse(e), { A, B }))
  })
})
