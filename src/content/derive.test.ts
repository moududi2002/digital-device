import { describe, expect, it } from 'vitest'
import { evaluate, gateN, parse, toEnv, type Op } from '../lib/logic'
import { ADDERS } from '../lib/adder'
import { decoder, encoder } from '../lib/coder'
import { runNet, type Net } from '../lib/netlist'
import { CASES, derive, maxterm, minterm, type Case } from './derive'

describe('সারণি থেকে SOP ও POS', () => {
  for (const [id, raw] of Object.entries(CASES)) it(`${id}: প্রতিটি ধাপ সারণির সঙ্গে মেলে`, () => {
    const c: Case = raw, d = derive(c)
    for (const { r, y } of d.rows) {
      const env = toEnv(c.inputs, r)
      for (const e of [d.sop, d.pos, ...c.sop.map((x) => x[0]), ...c.pos.map((x) => x[0])]) expect(evaluate(parse(e), env), `${id}: ${e} @ ${r}`).toBe(y)
      // মিনটার্ম কেবল নিজের সারিতে 1, ম্যাক্সটার্ম কেবল নিজের সারিতে 0
      for (const o of d.rows) { const same = +(o.r.join() === r.join()); expect(evaluate(parse(minterm(c.inputs, r)), toEnv(c.inputs, o.r))).toBe(same); expect(evaluate(parse(maxterm(c.inputs, r)), toEnv(c.inputs, o.r))).toBe(1 - same) }
    }
    if (c.sop.length) expect(c.sop.at(-1)![0]).toBe(c.eq)
  })
  it('আউটপুটগুলো আসল গেট ও যন্ত্রের সঙ্গে মেলে', () => {
    for (const op of ['NOT', 'OR', 'AND', 'NAND', 'NOR', 'XOR', 'XNOR'] as Op[]) for (const { r, y } of derive(CASES[op as 'OR'])!.rows) expect(gateN(op, r), op).toBe(y)
    const dev: [string, Net, number][] = [['ha-S', ADDERS.ha, 0], ['ha-C', ADDERS.ha, 1], ['fa-S', ADDERS.fa, 0], ['fa-C', ADDERS.fa, 1], ['enc-A', encoder(2), 0], ['enc-B', encoder(2), 1], ...[0, 1, 2, 3].map((i): [string, Net, number] => [`dec-${i}`, decoder(2), i])]
    for (const [id, net, k] of dev) { const c: Case = CASES[id as 'ha-S']; for (const { r, y } of derive(c).rows) expect(runNet(net, toEnv(c.inputs, r))[net.outs[k].from], id).toBe(y) }
  })
})
