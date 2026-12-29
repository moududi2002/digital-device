import { describe, expect, it } from 'vitest'
import { combinations, evaluate, parse, toEnv, type Bit } from './logic'
import { runNet, type Net } from './netlist'
import { ADDERS, fullAdd, ripple, serialNow, serialPulse, serialStart } from './adder'
import { toBits, toNum } from './coder'

describe('অ্যাডার', () => {
  for (const [k, raw] of Object.entries(ADDERS)) it(`${k}: আউটপুট সাধারণ যোগের সমান`, () => {
    const net: Net = raw
    for (const r of combinations(net.inputs.length)) {
      const v = runNet(net, toEnv(net.inputs, r)), [s, c] = net.outs.map((o) => v[o.from])
      expect(2 * c + s, `${k} ${r}`).toBe(r.reduce<number>((x, y) => x + y, 0))
    }
    const only = /nand|nor/.exec(k)?.[0]
    if (only) { expect(net.gates.every((g) => g.op === only.toUpperCase() && g.in.length === 2)).toBe(true); expect(net.gates.length).toBe(k.startsWith('ha') ? 5 : 9) }
  })
  it('সমীকরণ', () => {
    for (const r of combinations(3)) { const e = toEnv(['A', 'B', 'C_i'], r), f = fullAdd(r[0], r[1], r[2]); expect(evaluate(parse('A⊕B⊕C_i'), e)).toBe(f.s); expect(evaluate(parse('A.B+B.C_i+A.C_i'), e)).toBe(f.c); expect(evaluate(parse('A.B+C_i.(A⊕B)'), e)).toBe(f.c) }
  })
  it('শুধু NAND বা শুধু NOR দিয়ে হাফ অ্যাডারে ৪টি গেট যথেষ্ট নয়', () => {
    for (const nor of [false, true]) {
      const g = (a: number, b: number) => 15 & ~(nor ? a | b : a & b)
      const reach = (have: number[], left: number): boolean => {
        if (have.includes(6) && have.includes(1)) return true
        if (!left) return false
        for (let i = 0; i < have.length; i++) for (let j = i; j < have.length; j++) { const f = g(have[i], have[j]); if (!have.includes(f) && reach([...have, f], left - 1)) return true }
        return false
      }
      expect(reach([3, 5], 4)).toBe(false); expect(reach([3, 5], 5)).toBe(true)
    }
  })
  it('৪ বিটের প্যারালাল ও সিরিয়াল: সব ২৫৬ জোড়া', () => {
    for (let a = 0; a < 16; a++) for (let b = 0; b < 16; b++) {
      const A = toBits(a, 4), B = toBits(b, 4), p = ripple(A, B)
      expect(toNum([p.c[4], ...p.s])).toBe(a + b)
      let x = serialStart(A, B)
      for (let i = 0; i < 4; i++) { expect(serialNow(x)!.ci).toBe(p.c[i]); x = serialPulse(x) }
      expect(toNum([x.c, ...(x.s as Bit[])])).toBe(a + b); expect(serialNow(x)).toBe(null); expect(serialPulse(x)).toBe(x)
    }
  })
})
