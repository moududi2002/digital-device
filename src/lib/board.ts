import { gateN, type Bit, type Node, type Op } from './logic'
import type { Net } from './netlist'
import { GH, GW, layout, SCALE } from './layout'

/** বর্তনী বানানোর বোর্ড: গেট, ইনপুট, আউটপুট ও তার */
export interface BNode { id: string; t: 'in' | 'out' | Op; x: number; y: number; name: string; n: number; v?: Bit }
export interface BWire { from: string; to: string; pin: number; pts?: [number, number][] }
export interface Board { nodes: BNode[]; wires: BWire[] }
export type Pt = [number, number]

export const isGate = (n: BNode) => n.t !== 'in' && n.t !== 'out'
/** x,y = গেটের কেন্দ্র */
export const outPin = (n: BNode): Pt => (n.t === 'in' ? [n.x + 24, n.y] : [n.x + GW / 2, n.y])
export function inPin(n: BNode, i: number): Pt {
  if (n.t === 'out') return [n.x - 22, n.y]
  return [n.x - GW / 2 + (n.t === 'NOT' ? 3 : 2), n.y + (n.n === 1 ? 0 : (i / (n.n - 1) - 0.5) * (n.n === 2 ? 32 : 42) * SCALE)]
}
export function wirePath(b: Board, w: BWire): Pt[] {
  if (w.pts) return w.pts
  const s = b.nodes.find((n) => n.id === w.from)!, t = b.nodes.find((n) => n.id === w.to)!
  return route(outPin(s), inPin(t, w.pin), w.pin)
}
export function route([x0, y0]: Pt, [x1, y1]: Pt, pin = 0): Pt[] {
  if (Math.abs(y0 - y1) < 1 && x1 > x0) return [[x0, y0], [x1, y1]]
  if (x1 >= x0 + 18) { const m = Math.max(x0 + 8, Math.min(x1 - 8, (x0 + x1) / 2 + (pin - 0.5) * 9)); return [[x0, y0], [m, y0], [m, y1], [x1, y1]] }
  const my = Math.abs(y0 - y1) > 70 ? (y0 + y1) / 2 : Math.max(y0, y1) + 44
  return [[x0, y0], [x0 + 12, y0], [x0 + 12, my], [x1 - 14 - pin * 7, my], [x1 - 14 - pin * 7, y1], [x1, y1]]
}
export const source = (b: Board, to: string, pin: number) => b.wires.find((w) => w.to === to && w.pin === pin)?.from

/** from থেকে to তে তার দিলে লুপ হবে কি না */
export function makesLoop(b: Board, from: string, to: string): boolean {
  const seen = new Set<string>(), stack = [from]
  while (stack.length) { const x = stack.pop()!; if (x === to) return true; if (!seen.has(x)) { seen.add(x); b.wires.filter((w) => w.to === x).forEach((w) => stack.push(w.from)) } }
  return false
}
export function connect(b: Board, from: string, to: string, pin: number): Board | 'loop' {
  if (makesLoop(b, from, to)) return 'loop'
  return { ...b, wires: [...b.wires.filter((w) => !(w.to === to && w.pin === pin)), { from, to, pin }] }
}

/** প্রতিটি অংশের মান; কোনো ইনপুট খালি থাকলে null */
export function values(b: Board): Map<string, Bit | null> {
  const m = new Map<string, Bit | null>(), node = new Map(b.nodes.map((n) => [n.id, n]))
  const get = (id: string): Bit | null => {
    if (m.has(id)) return m.get(id)!
    const n = node.get(id)!
    let v: Bit | null
    if (n.t === 'in') v = n.v ?? 0
    else {
      const xs = Array.from({ length: n.n }, (_, i) => { const s = source(b, id, i); return s ? get(s) : null })
      v = xs.some((x) => x === null) ? null : n.t === 'out' ? xs[0] : gateN(n.t, xs as Bit[])
    }
    m.set(id, v)
    return v
  }
  b.nodes.forEach((n) => get(n.id))
  return m
}
export function levels(b: Board): Map<string, number> {
  const m = new Map<string, number>()
  const get = (id: string): number => { if (!m.has(id)) { m.set(id, 0); const s = b.wires.filter((w) => w.to === id); m.set(id, s.length ? 1 + Math.max(...s.map((w) => get(w.from))) : 0) } return m.get(id)! }
  b.nodes.forEach((n) => get(n.id))
  return m
}
/** একটি অংশের আউটপুটের বুলিয়ান রাশি; অসম্পূর্ণ হলে null */
export function expression(b: Board, id: string): Node | null {
  const n = b.nodes.find((x) => x.id === id)!
  if (n.t === 'in') return { k: 'var', n: n.name }
  const xs: Node[] = []
  for (let i = 0; i < n.n; i++) { const s = source(b, id, i), e = s ? expression(b, s) : null; if (!e) return null; xs.push(e) }
  if (n.t === 'out') return xs[0]
  if (n.t === 'NOT') return { k: 'not', a: xs[0] }
  const k = n.t === 'AND' || n.t === 'NAND' ? 'and' : n.t === 'OR' || n.t === 'NOR' ? 'or' : 'xor'
  const e = xs.reduce((a, c) => ({ k, a, b: c, ...(k === 'and' ? { dot: true } : {}) }) as Node)
  return n.t === 'NAND' || n.t === 'NOR' || n.t === 'XNOR' ? { k: 'not', a: e } : e
}

/** সমীকরণ থেকে তৈরি বর্তনীকে বোর্ডে বসানো */
export function boardFromNet(net: Net, vals: Record<string, Bit> = {}): Board {
  const L = layout(net), ox = 26, oy = 14
  const nodes: BNode[] = [
    ...L.inputs.map((i): BNode => ({ id: 'in-' + i.id, t: 'in', x: i.x + ox - 8, y: i.y + oy, name: i.id, n: 0, v: i.id === '1' ? 1 : i.id === '0' ? 0 : vals[i.id] ?? 0 })),
    ...L.gates.map((g): BNode => { const q = net.gates.find((x) => x.id === g.id)!; return { id: g.id, t: q.op, x: g.x + GW / 2 + ox, y: g.y + GH / 2 + oy, name: '', n: q.in.length } }),
    ...L.outs.map((o): BNode => ({ id: 'out-' + o.name, t: 'out', x: o.x + 22 + ox, y: o.y + oy, name: o.name, n: 1 })),
  ]
  const isIn = new Set(net.inputs), isOut = new Set(L.outs.map((o) => o.name))
  const shift = (p: Pt[]) => p.map(([x, y]): Pt => [x + ox, y + oy])
  return { nodes, wires: L.links.map((k) => ({ from: isIn.has(k.from) ? 'in-' + k.from : k.from, to: isOut.has(k.to) && !net.gates.some((g) => g.id === k.to) ? 'out-' + k.to : k.to, pin: k.pin, pts: shift(k.pts) })) }
}
export const nextName = (b: Board, t: 'in' | 'out') => (t === 'in' ? 'ABCDEFGH' : 'YZWXVU').split('').find((c) => !b.nodes.some((n) => n.t === t && n.name === c))
