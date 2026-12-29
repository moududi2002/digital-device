/**
 * বুলিয়ান ইঞ্জিন: বইয়ের প্রতিটি সমীকরণ, সত্যক সারণি ও সিমুলেটর এই একটি ফাইলের হিসাব ব্যবহার করে।
 * লেখার নিয়ম:  +  OR,   .  *  বা পাশাপাশি  AND,   A' বা ~A বা !A  NOT,   ^ ⊕  XOR
 */
export type Bit = 0 | 1
export type Op = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR'
export type Env = Record<string, Bit>

export type Node =
  | { k: 'const'; v: Bit; paren?: boolean }
  | { k: 'var'; n: string; paren?: boolean }
  | { k: 'not'; a: Node; paren?: boolean }
  | { k: 'and' | 'or' | 'xor'; a: Node; b: Node; dot?: boolean; paren?: boolean }

export function gate(op: Op, a: Bit, b: Bit = 0): Bit {
  switch (op) {
    case 'AND': return (a & b) as Bit
    case 'OR': return (a | b) as Bit
    case 'NOT': return (1 - a) as Bit
    case 'NAND': return (1 - (a & b)) as Bit
    case 'NOR': return (1 - (a | b)) as Bit
    case 'XOR': return (a ^ b) as Bit
    case 'XNOR': return (1 - (a ^ b)) as Bit
  }
}

export type ParseCode = 'empty' | 'char' | 'end' | 'bracket' | 'operand'
export class ParseError extends Error {
  constructor(public code: ParseCode, public at: number, public ch = '') { super(`${code}@${at}`) }
}

export function parse(src: string): Node {
  let i = 0
  const ws = () => { while (src[i] === ' ') i++ }
  const peek = () => { ws(); return src[i] }
  const isStart = (c?: string) => !!c && /[A-Za-z01(~!]/.test(c)
  const factor = (): Node => {
    const c = peek()
    if (c === undefined) throw new ParseError('end', i)
    let n: Node
    if (c === '~' || c === '!') { i++; return { k: 'not', a: factor() } }
    if (c === '(') {
      const at = i
      i++
      n = { ...or(), paren: true }
      if (peek() !== ')') throw src[i] === undefined ? new ParseError('bracket', at) : new ParseError('char', i, src[i])
      i++
    } else if (c === '0' || c === '1') { i++; n = { k: 'const', v: +c as Bit } }
    else if (/[A-Za-z]/.test(c)) {
      i++
      let name = c.toUpperCase()
      if (src[i] === '_') { const m = /^_([A-Za-z0-9]+)/.exec(src.slice(i)); if (m) { name += m[0]; i += m[0].length } }
      n = { k: 'var', n: name }
    } else throw new ParseError(/[+.*·^⊕')’]/.test(c) ? 'operand' : 'char', i, c)
    while (peek() === "'" || src[i] === '’') { i++; n = { k: 'not', a: n } }
    return n
  }
  const and = (): Node => {
    let n = factor()
    for (;;) {
      const c = peek()
      if (c === '.' || c === '*' || c === '·') { i++; n = { k: 'and', a: n, b: factor(), dot: true } }
      else if (isStart(c)) n = { k: 'and', a: n, b: factor() }
      else return n
    }
  }
  const xor = (): Node => {
    let n = and()
    while (peek() === '^' || src[i] === '⊕') { i++; n = { k: 'xor', a: n, b: and() } }
    return n
  }
  const or = (): Node => {
    let n = xor()
    while (peek() === '+') { i++; n = { k: 'or', a: n, b: xor() } }
    return n
  }
  if (!src.trim()) throw new ParseError('empty', 0)
  const n = or()
  if (peek() !== undefined) throw new ParseError('char', i, src[i])
  return n
}

export function evaluate(n: Node, env: Env): Bit {
  switch (n.k) {
    case 'const': return n.v
    case 'var': return env[n.n] ?? 0
    case 'not': return gate('NOT', evaluate(n.a, env))
    case 'and': return gate('AND', evaluate(n.a, env), evaluate(n.b, env))
    case 'or': return gate('OR', evaluate(n.a, env), evaluate(n.b, env))
    case 'xor': return gate('XOR', evaluate(n.a, env), evaluate(n.b, env))
  }
}

export function variables(n: Node, acc = new Set<string>()): string[] {
  if (n.k === 'var') acc.add(n.n)
  else if (n.k !== 'const') { variables(n.a, acc); if (n.k !== 'not') variables(n.b, acc) }
  return [...acc].sort()
}

/** n টি চলকের 2ⁿ টি বিন্যাস, 0 থেকে বাইনারি ক্রমে */
export function combinations(n: number): Bit[][] {
  return Array.from({ length: 2 ** n }, (_, r) => Array.from({ length: n }, (_, c) => ((r >> (n - 1 - c)) & 1) as Bit))
}
export const toEnv = (vars: string[], bits: Bit[]): Env => Object.fromEntries(vars.map((v, i) => [v, bits[i]]))

export function equivalent(a: Node, b: Node): boolean {
  const vars = [...new Set([...variables(a), ...variables(b)])]
  return combinations(vars.length).every((bits) => evaluate(a, toEnv(vars, bits)) === evaluate(b, toEnv(vars, bits)))
}

const rank = { or: 1, xor: 2, and: 3, not: 4, var: 5, const: 5 }
/** এই অবস্থানে বন্ধনী লাগবে কি না */
export const needsParen = (child: Node, parent: 'and' | 'or' | 'xor', right = false) =>
  !!child.paren && child.k !== 'var' && child.k !== 'const' && child.k !== 'not' ||
  rank[child.k] < rank[parent] || (right && rank[child.k] === rank[parent])

export function toText(n: Node): string {
  if (n.k === 'const') return String(n.v)
  if (n.k === 'var') return n.n
  if (n.k === 'not') return n.a.k === 'var' || n.a.k === 'const' || n.a.k === 'not' ? toText(n.a) + "'" : `(${toText(n.a)})'`
  const s = (c: Node, r = false) => (needsParen(c, n.k, r) ? `(${toText(c)})` : toText(c))
  return s(n.a) + { and: '.', or: '+', xor: '⊕' }[n.k] + s(n.b, true)
}

export function substitute(n: Node, env: Env): Node {
  if (n.k === 'const') return n
  if (n.k === 'var') return { k: 'const', v: env[n.n] ?? 0 }
  if (n.k === 'not') return { ...n, a: substitute(n.a, env) }
  return { ...n, a: substitute(n.a, env), b: substitute(n.b, env), ...(n.k === 'and' ? { dot: true } : {}) }
}

export interface EvalStep { op: 'NOT' | 'AND' | 'XOR' | 'OR'; a: Bit; b?: Bit; r: Bit; after: Node }
/** মান বসানোর পর অগ্রাধিকার মেনে এক ধাপে একটি করে অপারেশন */
export function evalSteps(start: Node): EvalStep[] {
  const out: EvalStep[] = []
  let cur = start
  const order = ['not', 'and', 'xor', 'or'] as const
  while (cur.k !== 'const') {
    let hit: Omit<EvalStep, 'after'> | null = null
    const walk = (n: Node, kind: string): Node => {
      if (hit || n.k === 'const' || n.k === 'var') return n
      const a = walk(n.a, kind)
      if (hit) return { ...n, a } as Node
      if (n.k === 'not') {
        if (kind === 'not' && n.a.k === 'const') { const r = gate('NOT', n.a.v); hit = { op: 'NOT', a: n.a.v, r }; return { k: 'const', v: r } }
        return { ...n, a }
      }
      const b = walk(n.b, kind)
      if (!hit && kind === n.k && n.a.k === 'const' && n.b.k === 'const') {
        const op = n.k.toUpperCase() as 'AND' | 'OR' | 'XOR'
        const r = gate(op, n.a.v, n.b.v)
        hit = { op, a: n.a.v, b: n.b.v, r }
        return { k: 'const', v: r }
      }
      return { ...n, a, b }
    }
    for (const kind of order) { const next = walk(cur, kind); if (hit) { cur = next; break } }
    if (!hit) throw new Error('unbound variable')
    out.push({ ...(hit as Omit<EvalStep, 'after'>), after: cur })
  }
  return out
}

/** দুই বা তার বেশি ইনপুটের গেট */
export function gateN(op: Op, xs: Bit[]): Bit {
  const all = xs.every(Boolean), any = xs.some(Boolean), odd = xs.reduce<number>((n, x) => n ^ x, 0)
  const v = { AND: all, OR: any, NOT: !xs[0], NAND: !all, NOR: !any, XOR: !!odd, XNOR: !odd }[op]
  return v ? 1 : 0
}

/** রাশির ভেতরের ছোট রাশিগুলো, হিসাবের ক্রমে; শেষটি পুরো রাশি */
export function subExpressions(n: Node): Node[] {
  const out: Node[] = [], seen = new Set<string>()
  const walk = (x: Node) => {
    if (x.k === 'const' || x.k === 'var') return
    walk(x.a)
    if (x.k !== 'not') walk(x.b)
    const key = toText(x)
    if (!seen.has(key)) { seen.add(key); out.push({ ...x, paren: false }) }
  }
  walk(n)
  // আগে সব পূরক, তারপর বাকিগুলো; নির্ভরতা ঠিক থাকে, কারণ শুধু চলকের পূরকই সামনে আসে
  const simple = out.filter((x) => x.k === 'not' && x.a.k === 'var'), rest = out.filter((x) => !simple.includes(x))
  return [...simple, ...rest]
}
