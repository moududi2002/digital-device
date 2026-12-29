import { useMemo, useState } from 'react'
import { combinations, equivalent, evaluate, parse, toEnv, toText, variables, type Bit, type Env, type Node, type Op } from '../lib/logic'
import { mergeInverters, netFromNode, netFromNodes, runNet, type Net } from '../lib/netlist'
import { layout } from '../lib/layout'
import { cubesToNode, minimalSop } from '../lib/minimize'
import { gateExprs } from '../lib/universal'
import { simplify } from '../lib/simplify'
import { num, useLang, useT, type Tx } from '../lib/i18n'
import { Expr, Fmt } from '../components/Fmt'
import { Circuit } from './Circuit'
import { Tabs } from './GateSim'
import { Field, useExpr } from './Laws'
import { Toggle } from './parts'

const order = (net: Net) => [...layout(net).gates].sort((a, b) => a.level - b.level || a.y - b.y).map((g) => g.id)
const useRun = (init: Env = { A: 1, B: 0, C: 1, D: 0 }) => { const [env, set] = useState<Env>(init); const [run, setRun] = useState(0); return { env, run, flip: (k: string, v: Bit) => { set({ ...env, [k]: v }); setRun(run + 1) }, play: () => setRun((r) => r + 1) } }

/** build: সমীকরণ থেকে গেট একটি একটি করে বসে। trace: বর্তনী থেকে প্রতিটি গেটের রাশি একে একে বের হয় */
export function StepCircuit({ dir, list }: { dir: 'build' | 'trace'; list: string[] }) {
  const t = useT(), lang = useLang()
  const [i, setI] = useState(0)
  const [k, setK] = useState(dir === 'build' ? 1 : 0)
  const { env, run, flip } = useRun()
  const node = parse(list[i]), net = useMemo(() => mergeInverters(netFromNode(parse(list[i]))), [i, list])
  const ids = useMemo(() => order(net), [net]), ex = useMemo(() => gateExprs(net), [net]), no = Object.fromEntries(ids.map((g, x) => [g, x + 1]))
  const done = k >= ids.length, simple = useMemo(() => simplify(node).end, [list[i]]) // eslint-disable-line
  const nameOf = (s: string) => (no[s] ? `G${no[s]}` : s)
  return (
    <div className="uni">
      <div className="samples pick">{list.map((e, x) => <button type="button" key={e} aria-pressed={x === i} onClick={() => { setI(x); setK(dir === 'build' ? 1 : 0) }}>{dir === 'build' ? <Expr node={parse(e)} /> : t(`বর্তনী ${num(x + 1, lang)}`, `Circuit ${x + 1}`)}</button>)}</div>
      {done && <div className="toggles row">{variables(node).map((v) => <Toggle key={v} label={v} value={env[v] ?? 0} onChange={(b) => flip(v, b)} />)}</div>}
      <Circuit net={net} env={env} run={run} numbers={no} show={dir === 'build' && !done ? ids.slice(0, k) : undefined} />
      <ol className="gsteps">{ids.slice(0, k).map((g) => { const q = net.gates.find((x) => x.id === g)!; return <li key={g}><b>G{no[g]}</b><span>{q.op}({q.in.map(nameOf).join(', ')})</span><i>=</i><Expr node={ex[g]} /></li> })}</ol>
      {!done ? <div className="toggles row"><button type="button" className="btn" onClick={() => setK(k + 1)}>{dir === 'build' ? t(`পরের গেট বসাও (${num(k, lang)}/${num(ids.length, lang)})`, `Place the next gate (${k}/${ids.length})`) : t(`G${k + 1} এর আউটপুট লেখো`, `Write the output of G${k + 1}`)}</button><button type="button" className="link" onClick={() => setK(ids.length)}>{t('সব দেখাও', 'Show all')}</button></div>
        : <p className="ans"><b>Y = <Expr node={ex[ids.at(-1)!]} />{toText(simple).length < toText(ex[ids.at(-1)!]).length && <> = <Expr node={simple} /></>}</b> <button type="button" className="link" onClick={() => setK(dir === 'build' ? 1 : 0)}>{t('আবার', 'Again')}</button></p>}
    </div>
  )
}

const G = (id: string, op: Op, ...ins: string[]) => ({ id, op, in: ins })
export const SWAPS: { q: Tx; target: string; net: Net }[] = [
  { q: ['কোন গেট বদলালে $Y = A+B$ হবে?', 'Which gate must change to get $Y = A+B$?'], target: 'A+B', net: { inputs: ['A', 'B'], gates: [G('g1', 'NAND', 'A', 'A'), G('g2', 'NAND', 'B', 'B'), G('g3', 'NOR', 'g1', 'g2')], outs: [{ name: 'Y', from: 'g3' }] } },
  { q: ["কোন গেট বদলালে $Y = A+A.B'$ হবে?", "Which gate must change to get $Y = A+A.B'$?"], target: "A+A.B'", net: { inputs: ['A', 'B'], gates: [G('g1', 'NOT', 'B'), G('g2', 'AND', 'A', 'g1'), G('g3', 'AND', 'A', 'g2')], outs: [{ name: 'Y', from: 'g3' }] } },
  { q: ["কোন গেট বদলালে $Y = (A⊕B)'$ হবে? একটি বদলালেই চলে।", "Which gate must change to get $Y = (A⊕B)'$? One change is enough."], target: "(A⊕B)'", net: { inputs: ['A', 'B'], gates: [G('g1', 'NOT', 'A'), G('g2', 'NOT', 'B'), G('g3', 'NAND', 'g1', 'B'), G('g4', 'NAND', 'A', 'g2'), G('g5', 'OR', 'g3', 'g4')], outs: [{ name: 'Y', from: 'g5' }] } },
]
/** গেট বদলে আউটপুট বদলানো */
export function SwapGate() {
  const t = useT(), lang = useLang()
  const [i, setI] = useState(0)
  const [ops, setOps] = useState<Record<string, Op>>({})
  const [pick, setPick] = useState<string | null>(null)
  const { env, run, flip, play } = useRun({ A: 1, B: 0 })
  const base = SWAPS[i], net = useMemo((): Net => ({ ...base.net, gates: base.net.gates.map((g) => ({ ...g, op: ops[g.id] ?? g.op })) }), [i, ops]) // eslint-disable-line
  const ids = useMemo(() => order(net), [net]), no = Object.fromEntries(ids.map((g, x) => [g, x + 1]))
  const y = gateExprs(net)[net.outs[0].from], ok = equivalent(y, parse(base.target)), changed = net.gates.filter((g, x) => g.op !== base.net.gates[x].op).length
  const cur = net.gates.find((g) => g.id === pick)
  return (
    <div className="uni">
      <div className="samples pick">{SWAPS.map((s, x) => <button type="button" key={x} aria-pressed={x === i} onClick={() => { setI(x); setOps({}); setPick(null) }}><Expr node={parse(s.target)} /></button>)}</div>
      <p><Fmt s={t(base.q)} /></p>
      <div className="toggles row"><Toggle label="A" value={env.A} onChange={(b) => flip('A', b)} /><Toggle label="B" value={env.B} onChange={(b) => flip('B', b)} /><span className={runNet(net, env)[net.outs[0].from] ? 'read v1' : 'read'}>Y = {runNet(net, env)[net.outs[0].from]}</span></div>
      <Circuit net={net} env={env} run={run} numbers={no} />
      <div className="tabs">{ids.map((g) => { const q = net.gates.find((x) => x.id === g)!; return <button type="button" key={g} aria-pressed={pick === g} disabled={q.op === 'NOT'} onClick={() => setPick(g)}>G{no[g]}: {q.op}</button> })}</div>
      {cur && <div className="tools"><span>{t(`G${no[cur.id]} এর জায়গায়:`, `Replace G${no[cur.id]} with:`)}</span>{(['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'] as Op[]).filter((o) => o !== cur.op).map((o) => <button type="button" key={o} onClick={() => { setOps({ ...ops, [cur.id]: o }); play() }}>{o}</button>)}</div>}
      <p className={ok ? 'ans' : ''} aria-live="polite"><b>Y = <Expr node={y} /></b> {ok ? t(`হয়েছে, ${num(changed, lang)}টি গেট বদলে।`, `Done, with ${changed} gate${changed === 1 ? '' : 's'} changed.`) : t('এখনো লক্ষ্যের সমান নয়।', 'Not equal to the target yet.')} {changed > 0 && <button type="button" className="link" onClick={() => { setOps({}); setPick(null) }}>{t('আগের বর্তনী', 'Original circuit')}</button>}</p>
    </div>
  )
}

/** একাধিক আউটপুটের বর্তনী: P, Q এবং তাদের AND */
const MULTI = netFromNodes([['P', parse("A.B+A'.B+A.B'")], ['Q', parse("A'⊕B")], ['Y', parse("(A.B+A'.B+A.B').(A'⊕B)")]])
export function Multi() {
  const t = useT()
  const { env, run, flip } = useRun({ A: 1, B: 1 })
  const v = runNet(MULTI, env)
  return <div className="uni"><div className="toggles row"><Toggle label="A" value={env.A} onChange={(b) => flip('A', b)} /><Toggle label="B" value={env.B} onChange={(b) => flip('B', b)} />{MULTI.outs.map((o) => <span key={o.name} className={v[o.from] ? 'read v1' : 'read'}>{o.name} = {v[o.from]}</span>)}</div>
    <Circuit net={MULTI} env={env} run={run} label={t('P, Q ও Y এর বর্তনী', 'Circuit for P, Q and Y')} /></div>
}

/** দুটি রাশি বা বর্তনী সমতুল্য কি না */
export function Equivalence({ a: a0 = "(A+B).(A+C)", b: b0 = 'A+B.C' }: { a?: string; b?: string }) {
  const t = useT(), lang = useLang()
  const [a, setA] = useState(a0)
  const [b, setB] = useState(b0)
  const { env, run, flip } = useRun()
  const xa = useExpr(a, 4), xb = useExpr(b, 4), na = 'node' in xa ? xa.node! : null, nb = 'node' in xb ? xb.node! : null
  const nets = useMemo(() => [na, nb].map((n) => n && mergeInverters(netFromNode(n))), [na && a, nb && b]) // eslint-disable-line
  const vars = na && nb ? [...new Set([...variables(na), ...variables(nb)])].sort() : []
  const diff = na && nb ? combinations(vars.length).filter((r) => evaluate(na, toEnv(vars, r)) !== evaluate(nb, toEnv(vars, r))) : []
  return (
    <div className="uni">
      <div className="samples">{[['(A+B).(A+C)', 'A+B.C'], ["(A.B)'", "A'+B'"], ["A+A'.B", 'A+B'], ["(A+B)'", "A'+B'"]].map(([p, q]) => <button type="button" key={p + q} onClick={() => { setA(p); setB(q) }}><Expr node={parse(p)} /> , <Expr node={parse(q)} /></button>)}</div>
      <div className="two"><Field src={a} set={setA} lhs="1:" /><Field src={b} set={setB} lhs="2:" /></div>
      {[xa, xb].map((x, i) => 'err' in x && <p key={i} className="why err">{i + 1}: {x.err}</p>)}
      {na && nb && <>
        <div className="toggles row">{vars.map((v) => <Toggle key={v} label={v} value={env[v] ?? 0} onChange={(x) => flip(v, x)} />)}</div>
        <div className="eqv eq2">{nets.map((n, i) => n && <div key={i}><Circuit net={n} env={env} run={run} /><p>{t(`বর্তনী ${num(i + 1, lang)}: ${num(n.gates.length, lang)}টি গেট`, `Circuit ${i + 1}: ${n.gates.length} gate${n.gates.length === 1 ? '' : 's'}`)}</p></div>)}</div>
        <p className="why" aria-live="polite">{diff.length === 0 ? t(`সমতুল্য। ${num(2 ** vars.length, lang)}টি বিন্যাসের প্রতিটিতে দুটির আউটপুট এক।`, `Equivalent: both give the same output in all ${2 ** vars.length} combinations.`)
          : <>{t(`সমতুল্য নয়। ${num(diff.length, lang)}টি বিন্যাসে আউটপুট আলাদা, যেমন ${vars.map((v, i) => `${v} = ${diff[0][i]}`).join(', ')}।`, `Not equivalent: the outputs differ in ${diff.length} combination${diff.length === 1 ? '' : 's'}, for example ${vars.map((v, i) => `${v} = ${diff[0][i]}`).join(', ')}.`)}</>}</p>
      </>}
    </div>
  )
}

/** SOP এর প্রতিটি পদ সারণির কোন কোন সারি ঢাকে */
const COVER = ["A.B+C'", "A'.B+A.C", "A.B'+B.C+A'.C'"]
export function Cover() {
  const t = useT(), lang = useLang()
  const [i, setI] = useState(0)
  const [k, setK] = useState(0)
  const n = parse(COVER[i]), vars = variables(n), rows = combinations(vars.length)
  const terms: Node[] = []; for (let x: Node = n; ; ) { if (x.k === 'or') { terms.unshift(x.b); x = x.a } else { terms.unshift(x); break } }
  const cur = terms[Math.min(k, terms.length - 1)], hit = rows.filter((r) => evaluate(cur, toEnv(vars, r)))
  return (
    <div className="uni">
      <div className="samples pick">{COVER.map((e, x) => <button type="button" key={e} aria-pressed={x === i} onClick={() => { setI(x); setK(0) }}><Expr node={parse(e)} /></button>)}</div>
      <div className="tabs">{terms.map((x, j) => <button type="button" key={j} aria-pressed={terms[k] === x} onClick={() => setK(j)}>{t('পদ', 'Term')} <Expr node={x} /></button>)}</div>
      <table className="tt tight"><thead><tr>{vars.map((v) => <th key={v}>{v}</th>)}{terms.map((x, j) => <th key={j}><Expr node={x} /></th>)}<th>Y</th></tr></thead>
        <tbody>{rows.map((r) => { const e = toEnv(vars, r); return <tr key={r.join('')} className={evaluate(cur, e) ? 'now' : ''}>{r.map((x, j) => <td key={j}>{x}</td>)}{terms.map((x, j) => <td key={j}>{evaluate(x, e) || ''}</td>)}<td className="o">{evaluate(n, e)}</td></tr> })}</tbody></table>
      <p>{t(`এই পদ ${num(hit.length, lang)}টি সারিতে 1 বসায়: ${hit.map((r) => r.join('')).join(', ')}। পদে যে চলক নেই, তার মান 0 বা 1 যা-ই হোক।`, `This term puts 1 in ${hit.length} row${hit.length === 1 ? '' : 's'}: ${hit.map((r) => r.join('')).join(', ')}. A variable missing from the term may be 0 or 1.`)}</p>
    </div>
  )
}

/** একই সারণি থেকে SOP ও POS */
export function Forms() {
  const t = useT(), lang = useLang()
  const [f, setF] = useState<'sop' | 'pos'>('sop')
  const [out, setOut] = useState<Bit[]>([0, 1, 1, 1, 0, 1, 0, 1])
  const V = ['A', 'B', 'C'], rows = combinations(3), sop = f === 'sop'
  const lit = (v: string, plain: boolean): Node => (plain ? { k: 'var', n: v } : { k: 'not', a: { k: 'var', n: v } })
  const term = (r: Bit[]): Node => r.map((x, i) => lit(V[i], sop ? x === 1 : x === 0)).reduce((a, b) => (sop ? { k: 'and', a, b, dot: true } : { k: 'or', a, b }))
  const used = rows.filter((_, i) => out[i] === (sop ? 1 : 0))
  const full = used.length ? used.map(term).reduce((a, b) => (sop ? { k: 'or', a, b } : { k: 'and', a, b, dot: true })) : null
  const cubes = minimalSop(out.map((x) => (sop ? x : 1 - x)), 3)
  const short: Node = sop ? cubesToNode(cubes, V) : !cubes.length ? { k: 'const', v: 1 } : cubes.some((q) => q.every((x) => x === null)) ? { k: 'const', v: 0 }
    : cubes.map((q) => q.flatMap((x, i) => (x === null ? [] : [lit(V[i], x === 0)])).reduce((a, b) => ({ k: 'or', a, b }))).reduce((a, b) => ({ k: 'and', a, b, dot: true }))
  return (
    <div className="uni evalr">
      <Tabs items={[['sop', t('SOP: গুণের যোগ', 'SOP: sum of products')], ['pos', t('POS: যোগের গুণ', 'POS: product of sums')]]} value={f} onChange={setF} />
      <p className="hint">{t('Y এর ঘরে চাপ দিয়ে সারণি বদলাও।', 'Press a cell in column Y to change the table.')}</p>
      <table className="tt edit tight"><thead><tr>{V.map((v) => <th key={v}>{v}</th>)}<th>Y</th><th>{sop ? t('মিনটার্ম', 'Minterm') : t('ম্যাক্সটার্ম', 'Maxterm')}</th></tr></thead>
        <tbody>{rows.map((r, i) => { const on = out[i] === (sop ? 1 : 0); return <tr key={i} className={on ? 'now' : ''}>{r.map((x, j) => <td key={j}>{x}</td>)}<td><button type="button" className={`cell v${out[i]}`} aria-label={`${r.join('')}: Y = ${out[i]}`} onClick={() => setOut(out.map((o, j) => (j === i ? ((1 - o) as Bit) : o)))}>{out[i]}</button></td><td>{on ? <Expr node={term(r)} /> : ''}</td></tr> })}</tbody></table>
      <p>{sop ? t(`Y = 1 এমন ${num(used.length, lang)}টি সারির পদ যোগ করে:`, `Add the terms of the ${used.length} rows where Y = 1:`) : t(`Y = 0 এমন ${num(used.length, lang)}টি সারির পদ গুণ করে:`, `Multiply the terms of the ${used.length} rows where Y = 0:`)}</p>
      <p className="eqline">Y = {full ? <Expr node={full} /> : sop ? 0 : 1}</p>
      <p className="ans"><b>{t('সরল রূপ', 'Simplified')}: Y = <Expr node={short} /></b></p>
    </div>
  )
}
