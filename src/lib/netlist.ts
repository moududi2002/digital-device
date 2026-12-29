import { gateN, type Bit, type Env, type Node, type Op } from './logic'

/** বর্তনী: প্রতিটি গেটের ইনপুট হয় একটি চলক/ধ্রুবক, নয়তো আগের কোনো গেট */
export interface Gate { id: string; op: Op; in: string[] }
export interface Net { inputs: string[]; gates: Gate[]; outs: { name: string; from: string }[] }

export const isConst = (s: string) => s === '0' || s === '1'

/** রাশি থেকে বর্তনী। একই ছোট রাশি একবারই তৈরি হয় */
export function netFromNode(n: Node, name = 'Y', maxIn = 3): Net {
  const gates: Gate[] = [], made = new Map<string, string>(), inputs = new Set<string>()
  const add = (op: Op, ins: string[]) => {
    const key = op + ':' + (op === 'NOT' ? ins : [...ins].sort()).join()
    let id = made.get(key)
    if (!id) { id = `g${gates.length + 1}`; made.set(key, id); gates.push({ id, op, in: ins }) }
    return id
  }
  const flat = (x: Node, k: 'and' | 'or' | 'xor', top = true): Node[] => (x.k === k && (top || !x.paren) ? [...flat(x.a, k, false), ...flat(x.b, k, false)] : [x])
  const walk = (x: Node): string => {
    if (x.k === 'const') { inputs.add(String(x.v)); return String(x.v) }
    if (x.k === 'var') { inputs.add(x.n); return x.n }
    if (x.k === 'not') return add('NOT', [walk(x.a)])
    const op = x.k.toUpperCase() as Op
    let ins = flat(x, x.k).map(walk)
    const lim = x.k === 'xor' ? 2 : maxIn
    while (ins.length > lim) ins = [add(op, ins.slice(0, lim)), ...ins.slice(lim)]
    return add(op, ins)
  }
  const from = walk(n)
  return { inputs: [...inputs].sort((a, b) => (isConst(a) ? 1 : 0) - (isConst(b) ? 1 : 0) || a.localeCompare(b)), gates, outs: [{ name, from }] }
}

export function runNet(net: Net, env: Env): Record<string, Bit> {
  const v: Record<string, Bit> = {}
  for (const i of net.inputs) v[i] = isConst(i) ? (+i as Bit) : env[i] ?? 0
  for (const g of net.gates) v[g.id] = gateN(g.op, g.in.map((x) => v[x]))
  return v
}
