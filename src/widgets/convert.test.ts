import { describe, expect, it } from 'vitest'
import { combinations, evaluate, parse, toEnv, type Op } from '../lib/logic'
import { runNet, type Net } from '../lib/netlist'
import { SWAPS } from './Convert'

/** সব সম্ভাব্য গেট বসিয়ে দেখা: কমপক্ষে কয়টি বদলাতে হয় */
describe('গেট বদলের ধাঁধা', () => {
  const least = (net: Net, target: string) => {
    const e = parse(target), rows = combinations(net.inputs.length).map((r) => toEnv(net.inputs, r))
    const ops: Op[] = ['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'], two = net.gates.filter((g) => g.op !== 'NOT')
    let best = Infinity
    for (let i = 0; i < ops.length ** two.length; i++) {
      const pick = new Map(two.map((g, k) => [g.id, ops[Math.floor(i / ops.length ** k) % ops.length]]))
      const n: Net = { ...net, gates: net.gates.map((g) => ({ ...g, op: pick.get(g.id) ?? g.op })) }
      if (rows.every((env) => runNet(n, env)[n.outs[0].from] === evaluate(e, env))) best = Math.min(best, two.filter((g) => pick.get(g.id) !== g.op).length)
    }
    return best
  }
  it('প্রতিটির সমাধান আছে', () => { expect(SWAPS.map((s) => least(s.net, s.target))).toEqual([1, 1, 1]) })
})
