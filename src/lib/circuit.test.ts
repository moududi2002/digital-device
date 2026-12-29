import { describe, expect, it } from 'vitest'
import { combinations, evaluate, gateN, parse, subExpressions, toEnv, toText, variables, type Bit, type Node, type Op } from './logic'
import { mergeInverters, netFromNode, runNet } from './netlist'
import { GH, GW, layout } from './layout'

let seed = 11
const rnd = (n: number) => { seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff; return (seed >> 8) % n }
const make = (d: number, v: number): Node => {
  const r = rnd(10)
  if (d === 0 || r < 1) return { k: 'var', n: 'ABCDE'[rnd(v)] }
  if (r < 3) return { k: 'not', a: make(d - 1, v) }
  return { k: r < 6 ? 'and' : r < 9 ? 'or' : 'xor', a: make(d - 1, v), b: { ...make(d - 1, v), paren: rnd(2) === 1 } } as Node
}

describe('বর্তনী', () => {
  it('3-input gates', () => {
    const T: Record<string, string> = { AND: '00000001', OR: '01111111', NAND: '11111110', NOR: '10000000', XOR: '01101001', XNOR: '10010110' }
    for (const [op, want] of Object.entries(T)) expect(combinations(3).map((b) => gateN(op as Op, b)).join('')).toBe(want)
  })
  it('sub-expressions end with the whole expression', () => {
    expect(subExpressions(parse("A.B+C'")).map(toText)).toEqual(["C'", 'A.B', "A.B+C'"])
  })
  it('1500 random circuits compute the expression and are drawn without overlaps', () => {
    let shared = 0
    for (let i = 0; i < 1500; i++) {
      const n = make(2 + rnd(3), 2 + rnd(3)), net = netFromNode(n), vars = variables(n)
      for (const b of combinations(vars.length)) { const env = toEnv(vars, b as Bit[]); expect(runNet(net, env)[net.outs[0].from]).toBe(evaluate(n, env)) }
      const L = layout(net)
      for (const a of L.gates) {
        expect(a.y).toBeGreaterThanOrEqual(0)
        for (const b of L.gates) if (a !== b && a.x === b.x) expect(Math.abs(a.y - b.y)).toBeGreaterThanOrEqual(GH)
        // অন্য কোনো তার গেটের ভেতর দিয়ে যায় না
        for (const w of L.wires) for (let k = 1; k < w.pts.length; k++) {
          const [p, q] = [w.pts[k - 1], w.pts[k]], lx = Math.min(p[0], q[0]), hx = Math.max(p[0], q[0]), ly = Math.min(p[1], q[1]), hy = Math.max(p[1], q[1])
          const inside = hx > a.x + 8 && lx < a.x + GW - 1 && hy > a.y && ly < a.y + GH
          expect(inside, `${toText(n)}: wire ${w.net} crosses ${a.id}`).toBe(false)
        }
      }
      // ভিন্ন দুটি সংকেতের তার একই রেখায় পড়ে না
      const seg = L.wires.flatMap((w) => w.pts.slice(1).map((q, k) => ({ net: w.net, p: w.pts[k], q })))
      for (let a = 0; a < seg.length; a++) for (let b = a + 1; b < seg.length; b++) {
        const s = seg[a], t = seg[b]
        if (s.net === t.net) continue
        const o = (i: 0 | 1, j: 0 | 1) => s.p[i] === s.q[i] && t.p[i] === t.q[i] && Math.abs(s.p[i] - t.p[i]) < 2 && Math.min(Math.max(s.p[j], s.q[j]), Math.max(t.p[j], t.q[j])) - Math.max(Math.min(s.p[j], s.q[j]), Math.min(t.p[j], t.q[j])) > 1
        if (o(0, 1) || o(1, 0)) { shared++; a = seg.length; break }
      }
    }
    process.stdout.write(`circuits with two signals drawn on one line: ${shared}\n`)
    expect(shared).toBe(0)
  })
})

import { boardFromNet, connect, expression, makesLoop, values, type Board } from './board'
describe('বর্তনী বানানোর বোর্ড', () => {
  it('equation → board → equation keeps the value, and live values agree', () => {
    for (let i = 0; i < 600; i++) {
      const n = make(2 + rnd(3), 2 + rnd(3)), vars = variables(n), b = boardFromNet(i % 2 ? mergeInverters(netFromNode(n)) : netFromNode(n)), out = b.nodes.find((x) => x.t === 'out')!
      const e = expression(b, out.id)!
      for (const bits of combinations(vars.length)) {
        const env = toEnv(vars, bits as Bit[])
        expect(evaluate(e, env)).toBe(evaluate(n, env))
        const live: Board = { ...b, nodes: b.nodes.map((x) => (x.t === 'in' ? { ...x, v: env[x.name] } : x)) }
        expect(values(live).get(out.id)).toBe(evaluate(n, env))
      }
      for (const w of b.wires) expect(w.pts!.length).toBeGreaterThan(1)
    }
  })
  it('loops are refused, a new wire replaces the old one, open pins give null', () => {
    const g = (id: string) => ({ id, t: 'AND' as const, x: 0, y: 0, name: '', n: 2 })
    let b: Board = { nodes: [{ id: 'a', t: 'in', x: 0, y: 0, name: 'A', n: 0, v: 1 }, g('p'), g('q')], wires: [] }
    b = connect(b, 'a', 'p', 0) as Board; b = connect(b, 'p', 'q', 0) as Board
    expect(values(b).get('p')).toBe(null); expect(expression(b, 'q')).toBe(null)
    expect(connect(b, 'q', 'p', 1)).toBe('loop'); expect(connect(b, 'p', 'p', 1)).toBe('loop'); expect(makesLoop(b, 'a', 'q')).toBe(false)
    b = connect(b, 'a', 'q', 0) as Board
    expect(b.wires.filter((w) => w.to === 'q').length).toBe(1)
  })
})
