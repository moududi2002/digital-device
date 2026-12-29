import { equivalent, variables, type Bit, type Node } from './logic'
import { cubeLiterals, cubesToNode, minimalSop, outputs } from './minimize'

/**
 * ধাপে ধাপে সরলীকরণ। প্রতি ধাপে একটি মাত্র সূত্র, এবং কোন অংশে তা প্রয়োগ হলো (from → to) রাখা হয়।
 * ভেতরে একই অপারেশনের পদগুলো একটি তালিকায় থাকে (xs), যাতে পাশাপাশি না থাকা পদও মেলানো যায়।
 */
export type LawId = 'xor' | 'assoc' | 'comm' | 'not01' | 'invol' | 'null' | 'ident' | 'idem' | 'compl' | 'absorb' | 'absorb2' | 'demorgan' | 'factor' | 'dist2' | 'expand' | 'addvar'
export interface Step { law: LawId; from: Node; to: Node; after: Node }
export interface Result { start: Node; steps: Step[]; end: Node; /** SOP আকারে এর চেয়ে ছোট রূপ থাকলে */ shorter?: Node }

type L = { k: 'a' | 'o'; xs: T[] }
type T = { k: 'c'; v: Bit } | { k: 'v'; n: string } | { k: 'n'; a: T } | { k: 'x'; a: T; b: T } | L

const C = (v: Bit): T => ({ k: 'c', v })
const not = (a: T): T => ({ k: 'n', a })
/** একই অপারেশনের ভেতরের তালিকা মিলিয়ে দেয়; একটি পদ হলে শুধু সেটিই */
const join = (k: 'a' | 'o', xs: T[]): T => {
  const f = xs.flatMap((x) => (x.k === k ? x.xs : [x]))
  return f.length === 1 ? f[0] : { k, xs: f }
}
const key = (t: T): string =>
  t.k === 'c' ? `${t.v}` : t.k === 'v' ? t.n : t.k === 'n' ? `!${key(t.a)}` : t.k === 'x' ? `(${[key(t.a), key(t.b)].sort().join('^')})` : `(${t.xs.map(key).sort().join(t.k === 'a' ? '.' : '+')})`
const same = (a: T, b: T) => key(a) === key(b)
const opposite = (a: T, b: T) => (a.k === 'n' && same(a.a, b)) || (b.k === 'n' && same(b.a, a))
const factors = (t: T, k: 'a' | 'o') => (t.k === k ? t.xs : [t])
const has = (xs: T[], t: T) => xs.some((x) => same(x, t))
const minus = (xs: T[], ys: T[]) => xs.filter((x) => !has(ys, x))
const subset = (xs: T[], ys: T[]) => xs.every((x) => has(ys, x))

function fromNode(n: Node, keep = true): T {
  if (n.k === 'const') return C(n.v)
  if (n.k === 'var') return { k: 'v', n: n.n }
  if (n.k === 'not') return not(fromNode(n.a))
  if (n.k === 'xor') return { k: 'x', a: fromNode(n.a), b: fromNode(n.b) }
  const k = n.k === 'and' ? 'a' : 'o'
  const xs = [n.a, n.b].flatMap((c): T[] => { const t = fromNode(c); return t.k === k && !(keep && c.paren) ? t.xs : [t] })
  return { k, xs }
}
export function toNode(t: T): Node {
  if (t.k === 'c') return { k: 'const', v: t.v }
  if (t.k === 'v') return { k: 'var', n: t.n }
  if (t.k === 'n') return { k: 'not', a: toNode(t.a) }
  if (t.k === 'x') return { k: 'xor', a: toNode(t.a), b: toNode(t.b) }
  const k = t.k
  return t.xs.map((x): Node => (x.k === k ? { ...toNode(x), paren: true } : toNode(x))).reduce((a, b) => (k === 'a' ? { k: 'and', a, b, dot: true } : { k: 'or', a, b }))
}

interface Hit { law: LawId; from: T; to: T; out: T }
type Rule = (t: T) => Hit | null
const whole = (law: LawId, from: T, to: T): Hit => ({ law, from, to, out: to })
/** তালিকার i ও j নম্বর পদ মিলে `to` হলো */
const pair = (t: L, i: number, j: number, law: LawId, to: T): Hit => {
  const xs = t.xs.flatMap((x, m) => (m === i ? (to.k === t.k ? to.xs : [to]) : m === j ? [] : [x]))
  return { law, from: { k: t.k, xs: [t.xs[i], t.xs[j]] }, to, out: join(t.k, xs) }
}
const pairs = (f: (t: L, i: number, j: number) => Hit | null): Rule => (t) => {
  if (t.k !== 'a' && t.k !== 'o') return null
  for (let i = 0; i < t.xs.length; i++) for (let j = i + 1; j < t.xs.length; j++) { const h = f(t, i, j); if (h) return h }
  return null
}
const near = (t: L, i: number, j: number): Hit | null => {
  if (j === i + 1) return null
  const xs = t.xs.filter((_, m) => m !== j); xs.splice(i + 1, 0, t.xs[j])
  const out = { k: t.k, xs }
  return { law: 'comm', from: t, to: out, out }
}

const R: Record<string, Rule> = {
  assoc: (t) => ((t.k === 'a' || t.k === 'o') && t.xs.some((x) => x.k === t.k) ? whole('assoc', t, join(t.k, t.xs)) : null),
  xor: (t) => (t.k === 'x' ? whole('xor', t, { k: 'o', xs: [join('a', [not(t.a), t.b]), join('a', [t.a, not(t.b)])] }) : null),
  not01: (t) => (t.k === 'n' && t.a.k === 'c' ? whole('not01', t, C((1 - t.a.v) as Bit)) : null),
  invol: (t) => (t.k === 'n' && t.a.k === 'n' ? whole('invol', t, t.a.a) : null),
  consts: (t) => {
    if (t.k !== 'a' && t.k !== 'o') return null
    const i = t.xs.findIndex((x) => x.k === 'c')
    if (i < 0) return null
    const v = (t.xs[i] as { v: Bit }).v
    if (v === (t.k === 'a' ? 0 : 1)) return whole('null', t, C(v))
    const rest = join(t.k, t.xs.filter((_, m) => m !== i))
    return whole('ident', t, rest)
  },
  idem: pairs((t, i, j) => (same(t.xs[i], t.xs[j]) ? near(t, i, j) ?? pair(t, i, j, 'idem', t.xs[i]) : null)),
  compl: pairs((t, i, j) => (opposite(t.xs[i], t.xs[j]) ? near(t, i, j) ?? pair(t, i, j, 'compl', C(t.k === 'a' ? 0 : 1)) : null)),
  absorb: pairs((t, i, j) => {
    const inner = t.k === 'a' ? 'o' : 'a', a = factors(t.xs[i], inner), b = factors(t.xs[j], inner)
    return subset(a, b) ? pair(t, i, j, 'absorb', t.xs[i]) : subset(b, a) ? pair(t, i, j, 'absorb', t.xs[j]) : null
  }),
  /** x.y + x.y' = x.(y+y')  এবং দ্বৈত রূপ */
  factor: pairs((t, i, j) => {
    const inner = t.k === 'a' ? 'o' : 'a', a = factors(t.xs[i], inner), b = factors(t.xs[j], inner)
    const ra = minus(a, b), rb = minus(b, a), common = a.filter((x) => has(b, x))
    if (!common.length || ra.length !== 1 || rb.length !== 1 || !opposite(ra[0], rb[0])) return null
    return pair(t, i, j, inner === 'a' ? 'factor' : 'dist2', { k: inner, xs: [...common, { k: t.k, xs: [ra[0], rb[0]] }] })
  }),
  /** x + x'.y = x + y  এবং দ্বৈত রূপ */
  absorb2: pairs((t, i, j) => {
    const inner = t.k === 'a' ? 'o' : 'a'
    for (const [p, q] of [[i, j], [j, i]]) {
      const a = factors(t.xs[p], inner), b = factors(t.xs[q], inner)
      for (const l of a) {
        const neg = b.find((x) => opposite(x, l))
        if (neg && b.length > 1 && subset(minus(a, [l]), b)) {
          const nb = join(inner, b.filter((x) => x !== neg)), xs = p < q ? [t.xs[p], nb] : [nb, t.xs[p]]
          return pair(t, i, j, 'absorb2', { k: t.k, xs })
        }
      }
    }
    return null
  }),
  demorgan: (t) => (t.k === 'n' && (t.a.k === 'a' || t.a.k === 'o') ? whole('demorgan', t, { k: t.a.k === 'a' ? 'o' : 'a', xs: t.a.xs.map(not) }) : null),
  /** (x+y).(x+z) = x + y.z */
  dist2: pairs((t, i, j) => {
    if (t.k !== 'a' || t.xs[i].k !== 'o' || t.xs[j].k !== 'o') return null
    const a = factors(t.xs[i], 'o'), b = factors(t.xs[j], 'o'), common = a.filter((x) => has(b, x))
    if (!common.length) return null
    return pair(t, i, j, 'dist2', { k: 'o', xs: [...common, join('a', [join('o', minus(a, b)), join('o', minus(b, a))])] })
  }),
  expand: (t) => {
    if (t.k !== 'a') return null
    const i = t.xs.findIndex((x) => x.k === 'o')
    if (i < 0) return null
    const j = t.xs.findIndex((x, m) => m > i && x.k === 'o')
    const o = factors(t.xs[i], 'o'), rest = t.xs.filter((_, m) => m !== i)
    if (j < 0) return whole('expand', t, { k: 'o', xs: o.map((x) => join('a', [...t.xs.slice(0, i), x, ...t.xs.slice(i + 1)])) })
    const p = factors(t.xs[j], 'o'), other = rest.filter((x) => x !== t.xs[j])
    const prod: T = { k: 'o', xs: o.flatMap((x) => p.map((y) => join('a', [x, y]))) }
    const from: T = { k: 'a', xs: [t.xs[i], t.xs[j]] }
    return { law: 'expand', from, to: prod, out: other.length ? { k: 'a', xs: [...other, prod] } : prod }
  },
}
const REDUCE = ['assoc', 'xor', 'not01', 'invol', 'consts', 'idem', 'compl', 'absorb', 'factor', 'absorb2', 'demorgan', 'dist2']

/** গাছের বাইরের দিক থেকে প্রথম মিল */
function apply(t: T, rule: Rule): Hit | null {
  const h = rule(t)
  if (h) return h
  if (t.k === 'n') { const r = apply(t.a, rule); return r && { ...r, out: not(r.out) } }
  if (t.k === 'x') {
    const a = apply(t.a, rule); if (a) return { ...a, out: { ...t, a: a.out } }
    const b = apply(t.b, rule); return b && { ...b, out: { ...t, b: b.out } }
  }
  if (t.k === 'a' || t.k === 'o') for (let i = 0; i < t.xs.length; i++) {
    const r = apply(t.xs[i], rule)
    if (r) {
      const nx = r.out, k = t.k
      return { ...r, out: { k, xs: t.xs.flatMap((x, m) => (m === i ? (nx.k === k && t.xs[i].k !== k ? nx.xs : [nx]) : [x])) } }
    }
  }
  return null
}

/** বাড়তি পদ: T = T.x + T.x', আর দুটি অংশই অন্য দুই পদে মিলিয়ে যায় */
function redundant(t: T): Hit[] | null {
  if (t.k !== 'o') return null
  for (let i = 0; i < t.xs.length; i++) {
    const term = factors(t.xs[i], 'a'), others = t.xs.filter((_, m) => m !== i)
    for (const o of others) for (const l of factors(o, 'a')) {
      if (has(term, l) || term.some((x) => opposite(x, l))) continue
      const neg: T = l.k === 'n' ? l.a : not(l), withL = [...term, l], withN = [...term, neg]
      if (!subset(factors(o, 'a'), withL)) continue
      const o2 = others.find((x) => x !== o && subset(factors(x, 'a'), withN))
      if (!o2) continue
      const put = (y: T[]) => join('o', t.xs.flatMap((x, m) => (m === i ? y : [x])))
      const grown: T = { k: 'a', xs: [...term, { k: 'o', xs: [l, neg] }] }, two = [join('a', withL), join('a', withN)]
      return [
        { law: 'addvar', from: t.xs[i], to: grown, out: put([grown]) },
        { law: 'expand', from: grown, to: { k: 'o', xs: two }, out: put(two) },
        { law: 'absorb', from: { k: 'o', xs: [o, two[0]] }, to: o, out: put([two[1]]) },
        { law: 'absorb', from: { k: 'o', xs: [o2, two[1]] }, to: o2, out: put([]) },
      ]
    }
  }
  return null
}

const size = (t: T): number => (t.k === 'c' ? 0 : t.k === 'v' ? 1 : t.k === 'n' ? size(t.a) : t.k === 'x' ? size(t.a) + size(t.b) : t.xs.reduce((n, x) => n + size(x), 0))
const LIMIT = 90

function run(start: T, expand: boolean): { steps: Step[]; end: T } | null {
  const steps: Step[] = []
  let cur = start
  const push = (h: Hit) => { cur = h.out; steps.push({ law: h.law, from: toNode(h.from), to: toNode(h.to), after: toNode(h.out) }) }
  for (;;) {
    if (steps.length > LIMIT || size(cur) > 160) return null
    let h: Hit | null = null
    for (const r of REDUCE) if ((h = apply(cur, R[r]))) break
    if (!h && expand) h = apply(cur, R.expand)
    if (h) { push(h); continue }
    const more = redundant(cur)
    if (!more) return { steps, end: cur }
    more.forEach(push)
  }
}

export function simplify(n: Node): Result {
  const t = fromNode(n), start = toNode(t)
  const all = [run(t, false), run(t, true)].filter((x) => x !== null)
  if (!all.length) return { start, steps: [], end: start }
  const best = all.reduce((a, b) => (size(b.end) < size(a.end) ? b : a))
  const end = toNode(best.end), vars = variables(n)
  const min = minimalSop(outputs(n, vars), vars.length), res: Result = { start, steps: best.steps, end }
  if (cubeLiterals(min) < size(best.end)) res.shorter = cubesToNode(min, vars)
  return res
}

/** বর্তনীতে কয়টি দুই-ইনপুট গেট ও NOT লাগবে */
export function gateCount(n: Node): number {
  if (n.k === 'const' || n.k === 'var') return 0
  if (n.k === 'not') return 1 + gateCount(n.a)
  return 1 + gateCount(n.a) + gateCount(n.b)
}

/** দ্বৈত রূপ: + ↔ . এবং 0 ↔ 1, চলক ও পূরক অপরিবর্তিত */
export function dual(n: Node): Node {
  if (n.k === 'const') return { k: 'const', v: (1 - n.v) as Bit }
  if (n.k === 'var') return n
  if (n.k === 'not') return { k: 'not', a: dual(n.a) }
  if (n.k === 'xor') return { k: 'not', a: { k: 'xor', a: dual(n.a), b: dual(n.b) } } // XOR এর দ্বৈত XNOR
  return n.k === 'and' ? { k: 'or', a: dual(n.a), b: dual(n.b) } : { k: 'and', a: dual(n.a), b: dual(n.b), dot: true }
}
export const check = (r: Result) => equivalent(r.start, r.end)
