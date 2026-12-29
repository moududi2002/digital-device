import { describe, expect, it } from 'vitest'
import { combinations, equivalent, evalSteps, evaluate, gate, parse, substitute, toEnv, toText, variables, type Bit, type Op } from '../lib/logic'
import { PAGES } from './book'
import { TOPICS } from './toc'
import { LAWS } from './laws'
import { PROOFS } from './proofs'
import { MIN_GATES } from './universal'
import { LAWTABLE } from './lawtable'
import { MODEL } from './model'
import { BREAKS } from '../widgets/Laws'

// ইঞ্জিন থেকে স্বাধীনভাবে হাতে লেখা সত্যক সারণি: ইনপুট ক্রম 00, 01, 10, 11
const TABLE: Record<Op, string> = { AND: '0001', OR: '0111', NAND: '1110', NOR: '1000', XOR: '0110', XNOR: '1001', NOT: '1100' }

describe('লজিক ইঞ্জিন', () => {
  for (const [op, want] of Object.entries(TABLE)) it(`${op} gate`, () => expect(combinations(2).map(([a, b]) => gate(op as Op, a, b)).join('')).toBe(want))
  it('precedence and syntax', () => {
    const same = (a: string, b: string) => expect(equivalent(parse(a), parse(b)), `${a} ≡ ${b}`).toBe(true)
    same('A+B.C', 'A+(B.C)'); same("AB'", "A.(B')"); same("~A.B", "(A').B"); same('A^B', "A.B'+A'.B")
    same("(A.B)'", "A'+B'"); same("(A+B)'", "A'.B'"); same("A''", 'A')
    expect(equivalent(parse('(A+B).C'), parse('A+B.C'))).toBe(false)
  })
  it('rejects bad input', () => { for (const x of ['', 'A+', '(A.B', '+A', 'A)', 'A#B', 'A..B', '2']) expect(() => parse(x), x).toThrow() })
  it('toText round-trips, and every step keeps the value', () => {
    for (const e of ["A.B+C'", "(A+B).C'", "((A+B)'.C)'", "A.(B.C)+(A⊕B)", "A'.B+A.B'", "(A+(B+C))'"]) {
      const n = parse(e), vars = variables(n)
      expect(equivalent(parse(toText(n)), n)).toBe(true)
      for (const bits of combinations(vars.length)) {
        const env = toEnv(vars, bits as Bit[]), steps = evalSteps(substitute(n, env))
        for (const st of steps) expect(evaluate(st.after, {})).toBe(evaluate(n, env))
        expect(steps.at(-1)!.after.k).toBe('const')
      }
    }
  })
})

describe('বইয়ের বিষয়বস্তু', () => {
  const strings: [string, string][] = []
  const walk = (v: unknown, id: string) => {
    if (typeof v === 'string') strings.push([id, v])
    else if (Array.isArray(v)) v.forEach((x) => walk(x, id))
    else if (v && typeof v === 'object') Object.values(v).forEach((x) => walk(x, id))
  }
  PAGES.forEach((p) => walk(p.blocks, p.id))
  walk(Object.values(LAWS).map((l) => l.why), 'laws')
  walk(MODEL.map((q) => [q.q, q.o, q.w]), 'model')

  it('মডেল টেস্ট: ২৫টি প্রশ্ন, চারটি আলাদা উত্তর, আর সমতার প্রশ্নে কেবল একটি ঠিক', () => {
    expect(MODEL.length).toBe(25)
    let n = 0
    for (const q of MODEL) {
      expect(new Set(q.o.map((o) => o[1])).size, q.q[1]).toBe(4); expect(new Set(q.o.map((o) => o[0])).size, q.q[1]).toBe(4); expect(q.o[q.a]).toBeDefined(); expect(q.topic).toBeLessThanOrEqual(47)
      const e = [...q.q[1].matchAll(/\$(.+?)\$/g)].map((m) => m[1])
      if (!/simplify|equals/i.test(q.q[1]) || e.length !== 1) continue
      q.o.forEach((o, i) => expect(equivalent(parse(e[0]), parse(o[1].replaceAll('$', ''))), `${q.q[1]} ${o[1]}`).toBe(i === q.a)); n++
    }
    expect(n).toBeGreaterThan(5)
    for (let i = 0; i < 4; i++) expect(MODEL.filter((q) => q.a === i).length).toBeGreaterThan(4)
  })

  it('every formula marked as an identity is true, and so is every constant equation', () => {
    let n = 0
    for (const [id, str] of strings) for (const [m] of str.matchAll(/\$.+?\$|§.+?§/g)) {
      const sides = m.slice(1, -1).split('=').map((x) => { try { return parse(x) } catch { return null } })
      if (sides.some((x) => !x)) { expect(m[0], `${id}: ${m}`).toBe('$'); continue }
      const constant = sides.every((x) => variables(x!).length === 0)
      if (sides.length > 1 && (m[0] === '§' || constant)) for (let i = 1; i < sides.length; i++) { expect(equivalent(sides[0]!, sides[i]!), `${id}: ${m}`).toBe(true); n++ }
    }
    expect(n).toBeGreaterThan(60)
  })
  it('worked solutions, laws, table proofs and De Morgan steps keep the value', () => {
    const chain = (xs: string[], id: string) => xs.slice(1).forEach((x, i) => expect(equivalent(parse(xs[i]), parse(x)), `${id}: ${xs[i]} → ${x}`).toBe(true))
    for (const p of PAGES) for (const b of p.blocks ?? []) if (b.t === 'prf') chain(b.x.map(([e]) => e), p.id)
    for (const [id, l] of Object.entries(LAWS)) l.form.forEach((f) => chain(f.split('='), id))
    for (const [id, g] of Object.entries(LAWTABLE)) for (const r of g.rows) r.f.flat().forEach((f) => chain(f.split('='), id))
    for (const x of Object.values(PROOFS).flat()) chain([x.l, x.r], 'proof')
    for (const b of BREAKS.flat()) chain([b.from, b.to], 'bar')
  })
  it('in "which equals / simplify" questions only the marked option is equivalent', () => {
    let n = 0
    for (const p of PAGES) for (const b of p.blocks ?? []) if (b.t === 'mcq') for (const q of b.x) {
      const e = [...q.q[1].matchAll(/\$(.+?)\$/g)].map((m) => m[1])
      const opts = q.o.map((o) => /^\$?([^$=]+)\$?$/.exec(o[1])?.[1])
      if (e.length !== 1 || !/simplify|equals/.test(q.q[1])) continue
      const src = parse(e[0].replace(/^F = /, ''))
      opts.forEach((o, i) => { let x; try { x = parse(o!) } catch { return } expect(equivalent(src, x), `${p.id}: ${q.q[1]} option ${o}`).toBe(i === q.a) })
      n++
    }
    expect(n).toBeGreaterThan(9)
  })
  it('printed truth tables match the engine', () => {
    const cells = (id: string) => PAGES.find((p) => p.id === id)!.blocks!.flatMap((b) => (b.t === 'tbl' && b.mono ? [b] : []))[0]
    const g = cells('rev-3')
    for (const r of g.rows) g.head.slice(2).forEach((h, i) => expect(+r[i + 2][0], h[0]).toBe(gate(h[0] as Op, +r[0][0] as Bit, +r[1][0] as Bit)))
    const e = cells('12-2')
    for (const r of e.rows) { const env = toEnv(['A', 'B', 'C'], r.slice(0, 3).map((x) => +x[0] as Bit)); ["C'", 'A.B', "A.B+C'"].forEach((x, i) => expect(+r[i + 3][0]).toBe(evaluate(parse(x), env))) }
  })
  it('stated gate counts match the searched minimum', () => {
    const b = PAGES.find((p) => p.id === 'rev-4')!.blocks!.find((x) => x.t === 'tbl')!
    if (b.t !== 'tbl') throw new Error()
    for (const r of b.rows) { const op = r[0][0] as keyof typeof MIN_GATES.NAND; expect([+r[1][1], +r[2][1]], op).toEqual([MIN_GATES.NAND[op], MIN_GATES.NOR[op]]) }
  })
  it('markers are balanced', () => { for (const [id, x] of strings) for (const c of ['$', '§']) expect(x.split(c).length % 2, `${id}: ${x}`).toBe(1) })
  it('quizzes have four options and a valid answer; ids are unique; page count is even', () => {
    for (const p of PAGES) for (const b of p.blocks ?? []) if (b.t === 'mcq') for (const q of b.x) { expect(q.o.length).toBe(4); expect(q.o[q.a]).toBeDefined() }
    expect(new Set(PAGES.map((p) => p.id)).size).toBe(PAGES.length)
    expect(PAGES.length % 2).toBe(0)
    expect(TOPICS.length).toBe(47)
  })
})
