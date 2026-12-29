import { describe, expect, it } from 'vitest'
import { combinations, evaluate, parse, toEnv, type Bit } from './logic'
import { runNet } from './netlist'
import { decoder, decTerm, encoder, encEq, toBits, toNum } from './coder'
import { latch, next, PINS, trace, type FF, type V } from './flipflop'

describe('এনকোডার ও ডিকোডার', () => {
  for (const w of [2, 3] as const) it(`${2 ** w} লাইন, ${w} বিট`, () => {
    const E = encoder(w), D = decoder(w)
    for (let i = 0; i < 2 ** w; i++) {
      const v = runNet(E, Object.fromEntries(E.inputs.map((n, k) => [n, +(k === i) as Bit])))
      expect(E.outs.map((o) => v[o.from])).toEqual(toBits(i, w)); expect(toNum(toBits(i, w))).toBe(i)
      const d = runNet(D, toEnv(['A', 'B', 'C'].slice(0, w), toBits(i, w)))
      expect(D.outs.map((o) => d[o.from])).toEqual(Array.from({ length: 2 ** w }, (_, k) => +(k === i)))
      expect(D.outs.map((o) => o.name)).toEqual(Array.from({ length: 2 ** w }, (_, k) => `D_${k}`))
    }
  })
  it('সমীকরণ', () => { expect(encEq(2)).toEqual(['A = I_2+I_3', 'B = I_1+I_3']); expect(encEq(3)).toEqual(['A = I_4+I_5+I_6+I_7', 'B = I_2+I_3+I_6+I_7', 'C = I_1+I_3+I_5+I_7']); expect(decTerm(5, 3)).toBe("A.B'.C") })
})

describe('ফ্লিপ-ফ্লপ', () => {
  // হাতে লেখা: ইনপুট → [Q=0 হলে পরে, Q=1 হলে পরে]
  const WANT: Record<FF, Record<string, [V, V]>> = {
    SR: { '00': [0, 1], '01': [0, 0], '10': [1, 1], '11': [null, null] }, D: { '0': [0, 0], '1': [1, 1] },
    JK: { '00': [0, 1], '01': [0, 0], '10': [1, 1], '11': [1, 0] }, T: { '0': [0, 1], '1': [1, 0] },
  }
  for (const type of Object.keys(WANT) as FF[]) it(`${type}: সারণি, সংজ্ঞা ও চার NAND এর বর্তনী একই ফল দেয়`, () => {
    for (const bits of combinations(PINS[type].length)) for (const q of [0, 1] as Bit[]) {
      const x = toEnv(PINS[type], bits), want = WANT[type][bits.join('')][q], f = trace(type, x, q), end = f.at(-1)!
      expect(next(type, x, q)).toBe(want)
      expect([end.cp, end.a, end.b, end.q, end.qn], `${type} ${bits} Q=${q}`).toEqual([0, 1, 1, want, want === null ? null : 1 - want])
      expect(f.at(-2)).toEqual(end)
      // ক্লক 0 থাকলে ইনপুট যা-ই হোক কিছু বদলায় না
      expect(f[0].q).toBe(q)
    }
  })
  it('অনির্ধারিত অবস্থা থেকে সেট ও রিসেট করলে আবার নিশ্চিত মান আসে', () => {
    expect(trace('SR', { S: 1, R: 0 }, null).at(-1)!.q).toBe(1); expect(trace('SR', { S: 0, R: 1 }, null).at(-1)!.q).toBe(0); expect(trace('SR', { S: 0, R: 0 }, null).at(-1)!.q).toBe(null)
  })
  it('বৈশিষ্ট্য সমীকরণ', () => {
    const eq: [FF, string][] = [['SR', "S+R'.Q"], ['D', 'D'], ['JK', "J.Q'+K'.Q"], ['T', 'T⊕Q']]
    for (const [type, e] of eq) for (const bits of combinations(PINS[type].length)) for (const q of [0, 1] as Bit[]) {
      const x = toEnv(PINS[type], bits), n = next(type, x, q)
      if (n !== null) expect(evaluate(parse(e), { ...x, Q: q }), `${type} ${bits} ${q}`).toBe(n)
    }
  })
  it('ল্যাচ: NOR এ S, R এবং NAND এ উল্টো ইনপুট', () => {
    for (const q of [0, 1] as Bit[]) {
      const s = { q, qn: (1 - q) as Bit }, nor = (S: Bit, R: Bit) => latch('NOR', R, S, s).at(-1)!, nd = (S: Bit, R: Bit) => latch('NAND', (1 - S) as Bit, (1 - R) as Bit, s).at(-1)!
      for (const f of [nor, nd]) { expect(f(0, 0)).toEqual(s); expect(f(1, 0)).toEqual({ q: 1, qn: 0 }); expect(f(0, 1)).toEqual({ q: 0, qn: 1 }) }
      expect(nor(1, 1)).toEqual({ q: 0, qn: 0 }); expect(nd(1, 1)).toEqual({ q: 1, qn: 1 })
      expect(latch('NOR', 0, 0, nor(1, 1)).at(-1)).toEqual({ q: null, qn: null }); expect(latch('NAND', 1, 0, { q: null, qn: null }).at(-1)).toEqual({ q: 0, qn: 1 })
    }
  })
})
