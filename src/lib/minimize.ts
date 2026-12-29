import { combinations, evaluate, toEnv, type Node } from './logic'

/** সত্যক মান থেকে ক্ষুদ্রতম SOP (Quine–McCluskey)। প্রতিটি পদ: প্রতি চলকে 1, 0 অথবা null (চলকটি নেই) */
export type Cube = (0 | 1 | null)[]
const covers = (c: Cube, bits: number[]) => c.every((v, i) => v === null || v === bits[i])
export const cubeLiterals = (cs: Cube[]) => cs.reduce((n, c) => n + c.filter((v) => v !== null).length, 0)

export function minimalSop(out: number[], n: number): Cube[] {
  const rows = combinations(n), ones = rows.filter((_, i) => out[i])
  if (!ones.length) return []
  let level = new Map<string, Cube>(ones.map((r) => [r.join(), [...r]]))
  const primes: Cube[] = []
  while (level.size) {
    const next = new Map<string, Cube>(), used = new Set<string>(), list = [...level]
    list.forEach(([ka, a], i) => list.slice(i + 1).forEach(([kb, b]) => {
      const d = a.flatMap((v, k) => (v !== b[k] ? [k] : []))
      if (d.length === 1 && a[d[0]] !== null && b[d[0]] !== null) { const c = [...a]; c[d[0]] = null; next.set(c.join(), c); used.add(ka); used.add(kb) }
    }))
    for (const [k, c] of list) if (!used.has(k)) primes.push(c)
    level = next
  }
  // সব সারি ঢাকে এমন সবচেয়ে ছোট বাছাই
  let best: Cube[] = primes, cost = Infinity
  const pick = (left: number[][], got: Cube[], c: number) => {
    if (c >= cost) return
    if (!left.length) { best = got; cost = c; return }
    const target = left.map((r) => primes.filter((p) => covers(p, r))).reduce((a, b) => (b.length < a.length ? b : a))
    for (const p of target) pick(left.filter((r) => !covers(p, r)), [...got, p], c + p.filter((v) => v !== null).length + 0.01)
  }
  pick(ones, [], 0)
  return best
}
export const outputs = (n: Node, vars: string[]) => combinations(vars.length).map((b) => evaluate(n, toEnv(vars, b)))

export function cubesToNode(cs: Cube[], vars: string[]): Node {
  if (!cs.length) return { k: 'const', v: 0 }
  const terms = cs.map((c) => {
    const lits = c.flatMap((v, i): Node[] => (v === null ? [] : v ? [{ k: 'var', n: vars[i] }] : [{ k: 'not', a: { k: 'var', n: vars[i] } }]))
    return lits.length ? lits.reduce((a, b) => ({ k: 'and', a, b, dot: true })) : ({ k: 'const', v: 1 } as Node)
  })
  return terms.reduce((a, b) => ({ k: 'or', a, b }))
}
