import { describe, expect, it } from 'vitest'
import { combinations, equivalent, evaluate, gate, parse, toEnv, toText, variables, type Node } from './logic'
import { cubesToNode, minimalSop, outputs } from './minimize'
import { dual, simplify } from './simplify'

const eq = (a: string, want: string) => { const r = simplify(parse(a)); expect(toText(r.end), `${a}: ${r.steps.map((s) => `${s.law}→${toText(s.after)}`).join('  ')}`).toBe(want) }

describe('সরলীকরণ', () => {
  it('HSC examples reach the expected answer', () => {
    eq('A.A+A.B', 'A'); eq('(A+B).(A+C)', 'A+B.C'); eq("(A+B+C')'.B'.C", "A'.B'.C"); eq("A'.B+A'.B'+A.B", "A'+B")
    eq("A.B.C+A'.B.C+A.B'.C+A'.B'.C", 'C'); eq("(A+B'.(C+A'))'", "A'.B"); eq("A+A'.B", 'A+B'); eq("A.B+B.C+B'.C", 'A.B+C')
    eq('A.(B+C)', 'A.(B+C)'); eq("A.B+A'.C+B.C", "A.B+A'.C"); eq("(A.B)'+A.B", '1'); eq("A.0+1.B", 'B')
  })
  it('every step of 4000 random expressions keeps the value', () => {
    let seed = 7
    const rnd = (n: number) => { seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff; return (seed >> 8) % n }
    const make = (d: number, v: number): Node => {
      const r = rnd(10)
      if (d === 0 || r < 2) return rnd(12) === 0 ? { k: 'const', v: rnd(2) as 0 | 1 } : { k: 'var', n: 'ABCD'[rnd(v)] }
      if (r < 4) return { k: 'not', a: make(d - 1, v) }
      const k = r < 7 ? 'and' : r < 9 ? 'or' : 'xor'
      return { k, a: make(d - 1, v), b: { ...make(d - 1, v), paren: rnd(2) === 1 } } as Node
    }
    let shorter = 0, unsolved = 0, total = 0
    for (let i = 0; i < 4000; i++) {
      const n = make(2 + rnd(3), 2 + rnd(3)), r = simplify(n)
      if (!r.steps.length && r.shorter) unsolved++
      let prev = r.start
      expect(equivalent(n, prev)).toBe(true)
      for (const s of r.steps) {
        expect(equivalent(prev, s.after), `${toText(n)} @ ${s.law}: ${toText(prev)} → ${toText(s.after)}`).toBe(true)
        expect(equivalent(s.from, s.to), `${s.law}: ${toText(s.from)} → ${toText(s.to)}`).toBe(true)
        prev = s.after
      }
      expect(toText(prev)).toBe(toText(r.end))
      if (r.shorter) { shorter++; expect(equivalent(r.shorter, n)).toBe(true) }
      total++
    }
    globalThis.process?.stdout.write(`random ${total}, longer than minimal SOP ${shorter}\n`)
    expect(unsolved).toBe(0)
    expect(shorter / total).toBeLessThan(0.02)
  })
  it('minimal SOP is correct for every 3-variable function', () => {
    const v = ['A', 'B', 'C']
    for (let f = 0; f < 256; f++) { const out = combinations(3).map((_, i) => (f >> i) & 1); expect(outputs(cubesToNode(minimalSop(out, 3), v), v)).toEqual(out) }
  })
  it('dual(f) equals the complement of f with complemented inputs', () => {
    for (const e of ['A+B.C', "A.(B'+0)", "(A+1).B'", 'A⊕B', "(A.B)'+C"]) {
      const n = parse(e), vars = variables(n), d = dual(n)
      for (const b of combinations(vars.length)) expect(evaluate(d, toEnv(vars, b))).toBe(gate('NOT', evaluate(n, toEnv(vars, b.map((x) => (1 - x) as 0 | 1)))))
    }
  })
})
