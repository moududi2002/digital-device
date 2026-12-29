import { toText, variables, type Node } from './logic'
import type { Gate, Net } from './netlist'
import { cubesToNode, minimalSop, outputs } from './minimize'
import { simplify } from './simplify'

/** যেকোনো রাশিকে শুধু NAND বা শুধু NOR এ রূপান্তর: ধাপসহ রাশি এবং বর্তনী */
export type Uni = 'NAND' | 'NOR'
export type UniLaw = 'xor' | 'xnor' | 'cancel' | 'double' | 'demorgan' | 'const'
export interface UniStep { law: UniLaw; after: Node }

type T = { k: 'c'; v: 0 | 1 } | { k: 'v'; n: string } | { k: 'n'; a: T } | { k: 'x'; a: T; b: T } | { k: 'a' | 'o'; xs: T[] }
const not = (a: T): T => ({ k: 'n', a })
const list = (k: 'a' | 'o', xs: T[]): T => ({ k, xs: xs.flatMap((x) => (x.k === k ? x.xs : [x])) })
function from(n: Node): T {
  if (n.k === 'const') return { k: 'c', v: n.v }
  if (n.k === 'var') return { k: 'v', n: n.n }
  if (n.k === 'not') return not(from(n.a))
  if (n.k === 'xor') return { k: 'x', a: from(n.a), b: from(n.b) }
  return list(n.k === 'and' ? 'a' : 'o', [from(n.a), from(n.b)])
}
function to(t: T): Node {
  if (t.k === 'c') return { k: 'const', v: t.v }
  if (t.k === 'v') return { k: 'var', n: t.n }
  if (t.k === 'n') return { k: 'not', a: to(t.a) }
  if (t.k === 'x') return { k: 'xor', a: to(t.a), b: to(t.b) }
  const k = t.k
  return t.xs.map(to).reduce((a, b) => (k === 'a' ? { k: 'and', a, b, dot: true } : { k: 'or', a, b }))
}

/** বাইরে থেকে ভেতরে প্রথম মিলটি বদলায়; under = ঠিক উপরে NOT আছে কি না */
function rewrite(t: T, f: (t: T, under: boolean) => T | null, under = false): T | null {
  const h = f(t, under)
  if (h) return h
  if (t.k === 'n') { const a = rewrite(t.a, f, true); return a && not(a) }
  if (t.k === 'x') {
    const a = rewrite(t.a, f); if (a) return { ...t, a }
    const b = rewrite(t.b, f); return b && { ...t, b }
  }
  if (t.k === 'a' || t.k === 'o') for (let i = 0; i < t.xs.length; i++) { const x = rewrite(t.xs[i], f); if (x) return { k: t.k, xs: t.xs.map((y, m) => (m === i ? x : y)) } }
  return null
}

export function convert(n: Node, mode: Uni): { steps: UniStep[]; end: Node } {
  const good = mode === 'NAND' ? 'a' : 'o', bad = mode === 'NAND' ? 'o' : 'a'
  let cur = from(n)
  const steps: UniStep[] = []
  /** একই সূত্র যতবার লাগে একই ধাপে লাগানো হয় */
  const all = (law: UniLaw, f: (t: T, under: boolean) => T | null) => {
    let any = false
    for (let i = 0; i < 60; i++) { const r = rewrite(cur, f); if (!r) break; cur = r; any = true }
    if (any) steps.push({ law, after: to(cur) })
    return any
  }
  const cancel = () => all('cancel', (t) => (t.k === 'n' && t.a.k === 'n' && (t.a.a.k === 'v' || t.a.a.k === 'n' || t.a.a.k === 'c' || t.a.a.k === bad) ? t.a.a : null))
  all('const', (t) => (t.k === 'n' && t.a.k === 'c' ? { k: 'c', v: (1 - t.a.v) as 0 | 1 } : null))
  all('xnor', (t) => (t.k === 'n' && t.a.k === 'x' ? { k: 'o', xs: [list('a', [t.a.a, t.a.b]), list('a', [not(t.a.a), not(t.a.b)])] } : null))
  all('xor', (t) => (t.k === 'x' ? { k: 'o', xs: [list('a', [not(t.a), t.b]), list('a', [t.a, not(t.b)])] } : null))
  cancel()
  for (let i = 0; i < 80; i++) {
    // দাগের নিচে ভুল অপারেশন থাকলে ডি-মরগ্যান
    if (all('demorgan', (t) => (t.k === 'n' && t.a.k === bad ? { k: good, xs: t.a.xs.map(not) } : null))) { cancel(); continue }
    // দাগ ছাড়া ভুল অপারেশন: উপরে দুটি দাগ
    if (all('double', (t, under) => (t.k === bad && !under ? not(not(t)) : null))) continue
    // সঠিক অপারেশন কিন্তু উপরে দাগ নেই
    if (all('double', (t, under) => (t.k === good && !under ? not(not(t)) : null))) continue
    break
  }
  return { steps, end: to(cur) }
}

/** রূপান্তরিত রাশি থেকে বর্তনী। একই অংশ একবারই বানানো হয়; NOT মানে দুই ইনপুট জোড়া দেওয়া একটি গেট */
export function universalNet(end: Node, mode: Uni, name = 'Y'): Net {
  const gates: Gate[] = [], made = new Map<string, string>(), inputs = new Set<string>()
  const good = mode === 'NAND' ? 'a' : 'o'
  const add = (ins: string[]) => {
    const key = [...ins].sort().join()
    let id = made.get(key)
    if (!id) { id = `g${gates.length + 1}`; made.set(key, id); gates.push({ id, op: mode, in: ins }) }
    return id
  }
  const walk = (t: T): string => {
    if (t.k === 'c') { inputs.add(String(t.v)); return String(t.v) }
    if (t.k === 'v') { inputs.add(t.n); return t.n }
    if (t.k !== 'n') throw new Error('not in ' + mode + ' form')
    if (t.a.k !== good) { const x = walk(t.a); return add([x, x]) }
    let ins = [...new Set(t.a.xs.map(walk))]
    while (ins.length > 4) { const g = add(ins.slice(0, 4)); ins = [add([g, g]), ...ins.slice(4)] }
    return add(ins.length === 1 ? [ins[0], ins[0]] : ins)
  }
  const f = walk(from(end))
  return { inputs: [...inputs].sort(), gates, outs: [{ name, from: f }] }
}

/** প্রতিটি গেটের আউটপুটের রাশি */
export function gateExprs(net: Net): Record<string, Node> {
  const e: Record<string, Node> = {}
  const get = (x: string): Node => e[x] ?? (x === '0' || x === '1' ? { k: 'const', v: +x as 0 | 1 } : { k: 'var', n: x })
  for (const g of net.gates) {
    if (new Set(g.in).size === 1 && g.op !== 'NOT' && (g.op === 'NAND' || g.op === 'NOR')) { e[g.id] = { k: 'not', a: get(g.in[0]) }; continue }
    if (g.op === 'NOT') { e[g.id] = { k: 'not', a: get(g.in[0]) }; continue }
    const k = g.op === 'NAND' || g.op === 'AND' ? 'and' : g.op === 'NOR' || g.op === 'OR' ? 'or' : 'xor'
    const body = g.in.map(get).reduce((a, b) => ({ k, a, b, ...(k === 'and' ? { dot: true } : {}) }) as Node)
    e[g.id] = g.op === 'NAND' || g.op === 'NOR' || g.op === 'XNOR' ? { k: 'not', a: body } : body
  }
  return e
}
export const sameText = (a: Node, b: Node) => toText(a) === toText(b)

/** একই মানের অন্য কোনো আকার থেকে শুরু করলে কম গেট লাগে কি না: সরল রূপ, গুণের যোগ, যোগের গুণ */
export function betterStart(n: Node, mode: Uni): { from: Node; gates: number } | null {
  const vars = variables(n), out = outputs(n, vars), count = (x: Node) => universalNet(convert(x, mode).end, mode).gates.length
  const sop = cubesToNode(minimalSop(out, vars.length), vars)
  // যোগের গুণ: পূরকের SOP এর উপর ডি-মরগ্যান
  const cubes = minimalSop(out.map((x) => 1 - x), vars.length)
  const sums = cubes.map((c) => c.flatMap((v, i): Node[] => (v === null ? [] : v ? [{ k: 'not', a: { k: 'var', n: vars[i] } }] : [{ k: 'var', n: vars[i] }])))
  const pos: Node[] = sums.length && sums.every((x) => x.length) ? [sums.map((x) => x.reduce((a, b) => ({ k: 'or', a, b }))).reduce((a, b) => ({ k: 'and', a, b, dot: true }))] : []
  const now = count(n)
  const best = [simplify(n).end, sop, ...pos].map((from) => ({ from, gates: count(from) })).reduce((a, b) => (b.gates < a.gates ? b : a))
  return best.gates < now ? best : null
}
