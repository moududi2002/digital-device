import { useMemo, useState } from 'react'
import { combinations, equivalent, evaluate, gateN, parse, toEnv, toText, variables, type Bit, type Env, type Node, type Op } from '../lib/logic'
import { runNet, type Net } from '../lib/netlist'
import { layout } from '../lib/layout'
import { convert, gateExprs, universalNet, type Uni, type UniLaw } from '../lib/universal'
import { simplify } from '../lib/simplify'
import { XOR4 } from '../content/universal'
import { num, useLang, useT, type Tx } from '../lib/i18n'
import { Expr } from '../components/Fmt'
import { Circuit } from './Circuit'
import { Field, useExpr } from './Laws'
import { Tabs } from './GateSim'
import { Toggle } from './parts'

const LAW: Record<UniLaw, Tx> = {
  xor: ['XOR এর সংজ্ঞা বসিয়ে', 'definition of XOR'], xnor: ['XNOR এর সংজ্ঞা বসিয়ে', 'definition of XNOR'], cancel: ['দুটি দাগ কেটে গেল', 'double bars cancel'],
  double: ['উপরে দুটি দাগ বসিয়ে, মান একই থাকে', 'put two bars on top; the value stays the same'], demorgan: ['ডি-মরগ্যানের সূত্রে ভেতরের দাগ ভেঙে', 'break the inner bar with De Morgan'], const: ['ধ্রুবকের পূরক', 'complement of a constant'],
}
const EXPR: Record<string, string> = { NOT: "A'", AND: 'A.B', OR: 'A+B', NAND: "(A.B)'", NOR: "(A+B)'", XOR: 'A⊕B', XNOR: "(A⊕B)'" }

/** গেটগুলো বাম থেকে ডানে, উপর থেকে নিচে নম্বর পায় */
function useNumbers(net: Net) {
  return useMemo(() => Object.fromEntries([...layout(net).gates].sort((a, b) => a.level - b.level || a.y - b.y).map((g, i) => [g.id, i + 1])), [net])
}
/** প্রতিটি গেট কী হিসাব করছে */
function GateList({ net, env, n }: { net: Net; env: Env; n: Record<string, number> }) {
  const t = useT()
  const ex = useMemo(() => gateExprs(net), [net]), v = runNet(net, env)
  const short = useMemo(() => Object.fromEntries(Object.entries(ex).map(([k, e]) => [k, simplify(e).end])), [ex])
  return <ul className="gl" aria-label={t('প্রতিটি গেটের আউটপুট', 'Output of each gate')}>{[...net.gates].sort((a, b) => n[a.id] - n[b.id]).map((g) => <li key={g.id}><b>G{n[g.id]}</b><span><Expr node={ex[g.id]} />{toText(short[g.id]) !== toText(ex[g.id]) && toText(short[g.id]).length < 14 && <> = <Expr node={short[g.id]} /></>}</span><span className={`v v${v[g.id]}`}>{v[g.id]}</span></li>)}</ul>
}
function useEnv() {
  const [env, set] = useState<Env>({ A: 1, B: 0, C: 1, D: 0 })
  const [run, setRun] = useState(0)
  return { env, run, change: (k: string, b: Bit) => { set({ ...env, [k]: b }); setRun((r) => r + 1) } }
}

/** বইয়ের পাতায়: একটি নির্দিষ্ট গেট, চালানো যায় */
export function UniGate({ mode, op, four }: { mode: Uni; op: Op; four?: boolean }) {
  const t = useT(), lang = useLang()
  const { env, run, change } = useEnv()
  const net = useMemo(() => (four ? XOR4[mode] : universalNet(convert(parse(EXPR[op]), mode).end, mode)), [mode, op, four])
  const n = useNumbers(net), y = runNet(net, env)[net.outs[0].from]
  const want = gateN(op, net.inputs.map((i) => env[i]))
  return (
    <div className="uni">
      <div className="toggles row">{net.inputs.map((i) => <Toggle key={i} label={i} value={env[i]} onChange={(b) => change(i, b)} />)}<span className={y ? 'read v1' : 'read'}>Y = {y}</span><span>{y === want ? t(`${op} গেটও দেয় ${want}`, `${op} also gives ${want}`) : ''}</span><b>{t(`${mode} ${num(net.gates.length, lang)}টি`, `${net.gates.length} ${mode}s`)}</b></div>
      <Circuit net={net} env={env} run={run} numbers={n} />
      <GateList net={net} env={env} n={n} />
    </div>
  )
}

/** দুই ইনপুট জোড়া দিয়ে NOT: NAND ও NOR পাশাপাশি */
export function UniNots() {
  const t = useT()
  const [a, setA] = useState<Bit>(1)
  const [run, setRun] = useState(0)
  const nets = useMemo(() => (['NAND', 'NOR'] as Uni[]).map((m) => [m, universalNet(parse("A'"), m)] as const), [])
  return <div className="uni"><div className="toggles row"><Toggle label="A" value={a} onChange={(b) => { setA(b); setRun(run + 1) }} /><span className={a ? 'read' : 'read v1'}>Y = {1 - a}</span></div>
    <div className="eqv eq2">{nets.map(([m, net]) => <div key={m}><Circuit net={net} env={{ A: a }} run={run} /><p>{t(`${m} দিয়ে NOT: `, `NOT from ${m}: `)}<Expr node={parse(m === 'NAND' ? "(A.A)'" : "(A+A)'")} /> = <Expr node={parse("A'")} /></p></div>)}</div></div>
}

/** পূর্ণ ল্যাব: যেকোনো রাশি শুধু NAND বা শুধু NOR দিয়ে */
export function UniLab({ fixed, start = 'A.B + C' }: { fixed?: Uni; start?: string }) {
  const t = useT(), lang = useLang()
  const [m, setM] = useState<Uni>(fixed ?? 'NAND')
  const [src, setSrc] = useState(start)
  const { env, run, change } = useEnv()
  const x = useExpr(src, 4), node = 'node' in x ? x.node! : null, key = node ? src : ''
  const data = useMemo(() => {
    if (!node) return null
    const c = convert(node, m), net = universalNet(c.end, m), simple = simplify(node).end
    const net2 = universalNet(convert(simple, m).end, m)
    return { ...c, net, less: net2.gates.length < net.gates.length ? { simple, k: net2.gates.length } : null }
  }, [key, m]) // eslint-disable-line
  const ops: Op[] = ['NOT', 'AND', 'OR', ...(m === 'NAND' ? ['NOR' as Op] : ['NAND' as Op]), 'XOR', 'XNOR']
  return (
    <div className="uni evalr">
      {!fixed && <Tabs items={[['NAND', t('শুধু NAND', 'NAND only')], ['NOR', t('শুধু NOR', 'NOR only')]]} value={m} onChange={setM} />}
      <Field src={src} set={setSrc} />
      <div className="samples">{ops.map((o) => <button type="button" key={o} aria-pressed={src === EXPR[o]} onClick={() => setSrc(EXPR[o])}>{o}</button>)}{["A.B + C'", '(A+B).C'].map((e) => <button type="button" key={e} onClick={() => setSrc(e)}><Expr node={parse(e)} /></button>)}</div>
      {'err' in x && <p className="why err" role="alert">{x.err}</p>}
      {node && data && <Result node={node} mode={m} data={data} env={env} run={run} change={change} use={setSrc} lang={lang} />}
    </div>
  )
}

function Result({ node, mode, data, env, run, change, use, lang }: { node: Node; mode: Uni; data: { steps: { law: UniLaw; after: Node }[]; end: Node; net: Net; less: { simple: Node; k: number } | null }; env: Env; run: number; change: (k: string, b: Bit) => void; use: (s: string) => void; lang: 'bn' | 'en' }) {
  const t = useT()
  const [table, setTable] = useState(false)
  const n = useNumbers(data.net), vars = variables(node), rows = combinations(vars.length)
  const same = equivalent(node, data.end)
  return <>
    <h4>{t('রাশির রূপান্তর', 'Converting the expression')}</h4>
    <ol className="law-steps">
      <li className="s0"><div className="now"><span className="lhs">Y =</span><Expr node={node} /></div></li>
      {data.steps.map((s, i) => <li key={i}><div className="now"><span className="lhs">=</span><Expr node={s.after} /></div><div className="law"><b>{t(LAW[s.law])}</b></div></li>)}
    </ol>
    {data.net.gates.length === 0 ? <p>{vars.length ? t('এখানে কোনো গেট লাগে না, আউটপুট সরাসরি ইনপুট।', 'No gate is needed: the output is the input itself.') : t('এখানে কোনো গেট লাগে না, আউটপুটের মান স্থির।', 'No gate is needed: the output is a constant.')}</p> : <>
      <h4>{t(`বর্তনী: ${mode} ${num(data.net.gates.length, lang)}টি`, `Circuit: ${data.net.gates.length} ${mode} gate${data.net.gates.length > 1 ? 's' : ''}`)}</h4>
      <div className="toggles row">{vars.map((v) => <Toggle key={v} label={v} value={env[v] ?? 0} onChange={(b) => change(v, b)} />)}</div>
      <Circuit net={data.net} env={env} run={run} numbers={n} />
      <GateList net={data.net} env={env} n={n} />
    </>}
    {data.less && <p>{t(`আগে সরল করে নিলে ${mode} লাগবে ${num(data.less.k, lang)}টি: `, `Simplify first and only ${data.less.k} ${mode} gates are needed: `)}<Expr node={data.less.simple} /> <button type="button" className="link" onClick={() => use(toText(data.less!.simple))}>{t('সেটি দেখাও', 'Show it')}</button></p>}
    <p>{same && t(`যাচাই: ${num(rows.length, lang)}টি বিন্যাসের প্রতিটিতে মূল রাশি ও বর্তনীর আউটপুট মিলেছে।`, `Check: the circuit matches the original expression in all ${rows.length} combinations.`)} <button type="button" className="link" aria-expanded={table} onClick={() => setTable(!table)}>{table ? t('সারণি লুকাও', 'Hide table') : t('সারণি দেখাও', 'Show table')}</button></p>
    {table && <div className="scrollx"><table className="tt tight"><thead><tr>{vars.map((v) => <th key={v}>{v}</th>)}<th>{t('মূল রাশি', 'Original')}</th><th>{t(`${mode} বর্তনী`, `${mode} circuit`)}</th></tr></thead>
      <tbody>{rows.map((b) => { const e = toEnv(vars, b); return <tr key={b.join('')} className={vars.every((v) => (env[v] ?? 0) === e[v]) ? 'now' : ''}>{b.map((q, i) => <td key={i}>{q}</td>)}<td className="o">{evaluate(node, e)}</td><td className="o">{runNet(data.net, e)[data.net.outs[0].from]}</td></tr> })}</tbody></table></div>}
  </>
}
