import type { Net } from './netlist'

/** স্তরভিত্তিক বিন্যাস: ইনপুট বামে, আউটপুট ডানে; তার শুধু আড়াআড়ি ও খাড়া চলে, গেটের উপর দিয়ে যায় না */
export const SCALE = 0.7
export const GW = 86 * SCALE, GH = 64 * SCALE
const PAD = 14, TRACK = 9

interface N { id: string; level: number; h: number; y: number; ins: { from: N; dy: number }[]; kind: 'in' | 'gate' | 'pass' | 'out' }
export interface Wire { net: string; level: number; d: string; pts: [number, number][] }
export interface Laid {
  w: number; h: number; levels: number
  gates: { id: string; x: number; y: number; level: number }[]
  inputs: { id: string; x: number; y: number }[]
  outs: { name: string; from: string; x: number; y: number }[]
  wires: Wire[]
  dots: { net: string; level: number; x: number; y: number }[]
  /** প্রতিটি সংযোগের পুরো পথ: কোন উৎস থেকে কোন গেটের কত নম্বর পিনে */
  links: { from: string; to: string; pin: number; pts: [number, number][] }[]
}
const pinDy = (i: number, n: number) => (n === 1 ? 0 : (i / (n - 1) - 0.5) * (n === 2 ? 32 : 42) * SCALE)

/** ন্যূনতম দূরত্ব রেখে কাঙ্ক্ষিত অবস্থানের সবচেয়ে কাছে বসানো (isotonic regression) */
function place(ns: N[], want: number[]) {
  const off: number[] = [0]
  for (let i = 1; i < ns.length; i++) off.push(off[i - 1] + (ns[i - 1].h + ns[i].h) / 2 + PAD)
  const blocks: { sum: number; n: number }[] = []
  want.forEach((w, i) => {
    blocks.push({ sum: w - off[i], n: 1 })
    while (blocks.length > 1 && blocks.at(-2)!.sum / blocks.at(-2)!.n >= blocks.at(-1)!.sum / blocks.at(-1)!.n) { const b = blocks.pop()!; blocks.at(-1)!.sum += b.sum; blocks.at(-1)!.n += b.n }
  })
  let i = 0
  for (const b of blocks) for (let k = 0; k < b.n; k++, i++) ns[i].y = b.sum / b.n + off[i]
}

export function layout(net: Net): Laid {
  const level = new Map<string, number>(net.inputs.map((i) => [i, 0]))
  for (const g of net.gates) level.set(g.id, 1 + Math.max(...g.in.map((x) => level.get(x)!)))
  const last = Math.max(0, ...level.values()) + 1
  const cols: N[][] = Array.from({ length: last + 1 }, () => [])
  const node = new Map<string, N>(), chain = new Map<string, N>()
  const make = (id: string, l: number, h: number, kind: N['kind']): N => { const n: N = { id, level: l, h, y: 0, ins: [], kind }; cols[l].push(n); return n }
  for (const i of net.inputs) node.set(i, make(i, 0, 20, 'in'))
  /** সূত্রের তারটি l স্তর পর্যন্ত নিয়ে আসে */
  const reach = (src: string, l: number): N => {
    const s = node.get(src)!
    if (s.level === l) return s
    const key = `${src}@${l}`
    let p = chain.get(key)
    if (!p) { const prev = reach(src, l - 1); p = make(src, l, 5, 'pass'); p.ins = [{ from: prev, dy: 0 }]; chain.set(key, p) }
    return p
  }
  for (const g of net.gates) {
    const n = make(g.id, level.get(g.id)!, GH, 'gate'); node.set(g.id, n)
    n.ins = g.in.map((x, i) => ({ from: reach(x, n.level - 1), dy: pinDy(i, g.in.length) }))
  }
  const outs = net.outs.map((o) => { const n = make(o.name, last, net.outs.length > 1 ? 66 : 46, 'out'); n.ins = [{ from: reach(o.from, last - 1), dy: 0 }]; return n })
  const users = new Map<N, { to: N; dy: number }[]>()
  for (const c of cols) for (const n of c) for (const i of n.ins) users.set(i.from, [...(users.get(i.from) ?? []), { to: n, dy: i.dy }])

  // তারের কাটাকাটি কমাতে ক্রম সাজানো
  const mean = (xs: number[], d: number) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : d)
  const crossings = () => {
    let c = 0
    for (const col of cols) {
      const e = col.flatMap((n, i) => n.ins.map((x) => ({ a: cols[n.level - 1].indexOf(x.from), b: i + x.dy / 100 })))
      for (let i = 0; i < e.length; i++) for (let j = i + 1; j < e.length; j++) if ((e[i].a - e[j].a) * (e[i].b - e[j].b) < 0) c++
    }
    return c
  }
  let best = cols.map((c) => [...c]), bestC = crossings()
  for (let it = 0; it < 10 && bestC > 0; it++) {
    const down = it % 2 === 0
    const pos = (n: N) => cols[n.level].indexOf(n)
    const order = down ? cols.slice(1) : cols.slice(0, -1).reverse()
    for (const c of order) {
      const k = new Map(c.map((n, i) => [n, down ? mean(n.ins.map((x) => pos(x.from)), i) : mean((users.get(n) ?? []).map((u) => pos(u.to) + u.dy / 100), i)]))
      c.sort((a, b) => k.get(a)! - k.get(b)!)
    }
    const now = crossings()
    if (now < bestC) { bestC = now; best = cols.map((c) => [...c]) }
  }
  best.forEach((c, i) => { cols[i] = c })
  for (const c of cols) place(c, c.map((_, i) => i * 60))
  for (let it = 0; it < 24; it++) {
    for (const c of cols.slice(1)) place(c, c.map((n) => mean(n.ins.map((x) => x.from.y - x.dy), n.y)))
    for (const c of cols.slice(0, -1).reverse()) place(c, c.map((n) => mean([...(users.get(n) ?? []).map((u) => u.to.y + u.dy), ...(it < 20 ? n.ins.map((x) => x.from.y - x.dy) : [])], n.y)))
  }
  const top = Math.min(...cols.flat().map((n) => n.y - n.h / 2))
  for (const n of cols.flat()) n.y = Math.round((n.y - top + 8) * 2) / 2

  // তার বসানো
  const seg = new Map<string, [number, number][]>()
  const segKey = (n: N, pin: number) => `${n.kind}:${n.id}@${n.level}#${pin}`
  let wires: Wire[] = [], dots: Laid['dots'] = [], x = 30, X: number[] = [0]
  const route = (): N | null => {
  let stuck: N | null = null
  wires = []; dots = []; x = 30; X = [0]
  for (let l = 1; l <= last; l++) {
    const nets = new Map<N, { y: number; key: string }[]>()
    for (const n of cols[l]) n.ins.forEach((i, pin) => nets.set(i.from, [...(nets.get(i.from) ?? []), { y: n.y + i.dy, key: segKey(n, pin) }]))
    const bent = [...nets].filter(([s, ps]) => ps.some((p) => Math.abs(p.y - s.y) > 0.01)).map(([s, ps]) => ({ s, ps, dir: Math.sign(mean(ps.map((p) => p.y), 0) - s.y) }))
    bent.sort((a, b) => a.dir - b.dir || (a.dir > 0 ? b.s.y - a.s.y : a.s.y - b.s.y))
    // একই উচ্চতায় দুটি তার যেন গায়ে গায়ে না পড়ে
    const before = (a: (typeof bent)[0], b: (typeof bent)[0]) => a !== b && b.ps.some((p) => Math.abs(p.y - a.s.y) < 4)
    const seq: typeof bent = [], left = [...bent]
    while (left.length) {
      const i = left.findIndex((b) => !left.some((a) => before(a, b)))
      if (i < 0) stuck ??= left[0].s // দুটি তার একে অপরের আগে যেতে চায়
      seq.push(...left.splice(Math.max(0, i), 1))
    }
    const x0 = x, x1 = x + Math.max(26, 20 + (seq.length + 1) * TRACK)
    nets.forEach((ps, s) => {
      const k = seq.findIndex((b) => b.s === s), tx = x0 + 10 + (k + 1) * TRACK
      for (const p of ps) {
        const end = x1 + (cols[l].some((n) => n.kind === 'gate' && Math.abs(p.y - n.y) < n.h / 2) ? 7 : 0)
        const pts: [number, number][] = Math.abs(p.y - s.y) < 0.01 ? [[x0, s.y], [end, p.y]] : [[x0, s.y], [tx, s.y], [tx, p.y], [end, p.y]]
        seg.set(p.key, pts)
        wires.push({ net: s.id, level: l, pts, d: 'M' + pts.map((q) => q.join(' ')).join('L') })
      }
      if (ps.length > 1 && k >= 0) {
        const ys = [...new Set([...ps.map((p) => p.y), s.y])], lo = Math.min(...ys), hi = Math.max(...ys)
        for (const y of ys) if (+(y === s.y) + +ps.some((p) => p.y === y) + +(y > lo) + +(y < hi) >= 3) dots.push({ net: s.id, level: l, x: tx, y })
      }
    })
    X.push(x1)
    x = x1 + (l === last ? 40 : GW)
    // পাশ কাটিয়ে যাওয়া তার গেটের কলামটি সোজা পার হয়
    if (l < last) for (const n of cols[l]) if (n.kind === 'pass') wires.push({ net: n.id, level: l, pts: [[x1, n.y], [x, n.y]], d: `M${x1} ${n.y}L${x} ${n.y}` })
  }
  return stuck
  }
  // আটকে গেলে উৎস গেটটি সামান্য সরিয়ে আবার চেষ্টা; ফাঁক PAD এর চেয়ে কম সরানো হয়
  const moved = new Map<N, number>()
  for (let it = 0, s = route(); s && it < 12; it++, s = route()) { const k = (moved.get(s) ?? 0) + 1; if (k > 2) break; moved.set(s, k); s.y += 5 }
  const path = (n: N, pin: number): [number, number][] => { const own = seg.get(segKey(n, pin))!, f = n.ins[pin].from; return f.kind === 'pass' ? [...path(f, 0), ...own] : own }
  const links = cols.flat().filter((n) => n.kind === 'gate' || n.kind === 'out').flatMap((n) => n.ins.map((i, pin) => { let s = i.from; while (s.kind === 'pass') s = s.ins[0].from; return { from: s.id, to: n.id, pin, pts: path(n, pin) } }))
  return {
    links,
    w: x + 6, h: Math.max(...cols.flat().map((n) => n.y + (n.kind === 'out' ? 38 : n.h / 2))) + 8, levels: last, wires, dots,
    gates: cols.flat().filter((n) => n.kind === 'gate').map((n) => ({ id: n.id, x: X[n.level], y: n.y - GH / 2, level: n.level })),
    inputs: cols[0].map((n) => ({ id: n.id, x: 14, y: n.y })),
    outs: outs.map((n, i) => ({ name: n.id, from: net.outs[i].from, x: X[last], y: n.y })),
  }
}
