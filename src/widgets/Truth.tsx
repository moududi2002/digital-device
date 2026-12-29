import { useMemo, useState } from 'react'
import { combinations, evalSteps, evaluate, gateN, parse, subExpressions, substitute, toEnv, toText, variables, type Bit, type Env, type Node, type Op } from '../lib/logic'
import { cubesToNode, minimalSop } from '../lib/minimize'
import { netFromNode, type Net } from '../lib/netlist'
import { num, useLang, useT, type Tx } from '../lib/i18n'
import { Eq, Expr, Fmt } from '../components/Fmt'
import { Circuit } from './Circuit'
import { eqOf, Tabs } from './GateSim'
import { GateShape, Toggle } from './parts'
import { Field, Samples, useExpr } from './Laws'

const NAME: Record<string, Tx> = { not: ['পূরক', 'complement'], and: ['AND', 'AND'], or: ['OR', 'OR'], xor: ['XOR', 'XOR'] }

/** সমীকরণ → সত্যক সারণি */
export function EqToTable({ start = 'A.B + C', samples = ['A.B + C', "A'.B + A.B'", "(A+B)'.C", "A.B' + C.D"] }: { start?: string; samples?: string[] }) {
  const t = useT(), lang = useLang()
  const [src, setSrc] = useState(start)
  const [env, setEnv] = useState<Env>({ A: 1, B: 0, C: 1, D: 0 })
  const x = useExpr(src, 5)
  const node = 'node' in x ? x.node! : null
  const vars = node ? variables(node) : [], cols = node ? subExpressions(node) : []
  const now = vars.map((v) => env[v] ?? 0)
  const mid = cols.slice(0, -1), last = cols.at(-1) ?? node
  const row = node ? evalSteps(substitute(node, toEnv(vars, now as Bit[]))) : []
  const ones = node ? combinations(vars.length).filter((b) => evaluate(node, toEnv(vars, b))).length : 0
  return (
    <div className="evalr truth">
      <Field src={src} set={setSrc} />
      <Samples list={samples} set={setSrc} />
      {'err' in x && <p className="why err" role="alert">{x.err}</p>}
      {node && last && <>
        <ol className="how">
          <li>{vars.length ? <><Fmt s={t(`চলক ${num(vars.length, lang)}টি: ${vars.join(', ')}। তাই সারি 2`, `${vars.length} variable${vars.length > 1 ? 's' : ''}: ${vars.join(', ')}. So the table has 2`)} /><sup>{vars.length}</sup> = {num(2 ** vars.length, lang)}{t('টি।', ' rows.')}</> : t('কোনো চলক নেই, তাই সারি একটিই।', 'There are no variables, so there is one row.')}</li>
          {mid.length > 0 && <li>{t('মাঝের কলামে আগে বের করো ', 'Work out these columns first: ')}{mid.map((m, i) => <span key={i}>{i > 0 && ', '}<Expr node={m} /> <small>({t(NAME[m.k])})</small></span>)}</li>}
          <li>{cols.length ? <>{t('শেষে ', 'Last comes ')}<Expr node={last} /> <small>({t(NAME[last.k])})</small></> : t('আউটপুট সরাসরি ইনপুটের সমান', 'The output simply equals the input')}{t(`। ${num(ones, lang)}টি সারিতে Y = 1।`, `. Y = 1 in ${ones} row${ones === 1 ? '' : 's'}.`)}</li>
        </ol>
        {vars.length > 0 && <div className="toggles row">{vars.map((v) => <Toggle key={v} label={v} value={env[v] ?? 0} onChange={(b) => setEnv({ ...env, [v]: b })} />)}</div>}
        <div className="scrollx tall"><table className={`tt${vars.length > 2 ? ' tight' : ''}`}>
          <thead><tr>{vars.map((v) => <th key={v}>{v}</th>)}{mid.map((m, i) => <th key={i} className="mid"><Expr node={m} /></th>)}<th className="side">Y = <Expr node={last} /></th></tr></thead>
          <tbody>{combinations(vars.length).map((b) => { const e = toEnv(vars, b); return <tr key={b.join('')} className={b.join() === now.join() ? 'now' : ''} onClick={() => setEnv({ ...env, ...e })}>{b.map((q, i) => <td key={i}>{q}</td>)}{mid.map((m, i) => <td key={i}>{evaluate(m, e)}</td>)}<td className="side o">{evaluate(last, e)}</td></tr> })}</tbody>
        </table></div>
        <p className="why rowcalc" aria-live="polite">{t('এই সারি: ', 'This row: ')}<span>Y = <Expr node={substitute(node, toEnv(vars, now as Bit[]))} />{row.map((s, i) => <span key={i}> = <Expr node={s.after} /></span>)}</span></p>
      </>}
    </div>
  )
}

/** সত্যক সারণি → সমীকরণ */
export function TableToEq({ vars: n0 = 3 }: { vars?: number }) {
  const t = useT(), lang = useLang()
  const [n, setN] = useState(n0)
  const [out, setOut] = useState<Bit[]>(n0 === 2 ? [1, 0, 1, 1] : [0, 0, 0, 1, 0, 1, 1, 1])
  const vars = ['A', 'B', 'C', 'D'].slice(0, n), rows = combinations(n)
  const size = (k: number) => { setN(k); setOut(Array.from({ length: 2 ** k }, (_, i) => out[i] ?? 0)) }
  const term = (b: Bit[]): Node => b.map((x, i): Node => (x ? { k: 'var', n: vars[i] } : { k: 'not', a: { k: 'var', n: vars[i] } })).reduce((a, c) => ({ k: 'and', a, b: c, dot: true }))
  const ones = rows.filter((_, i) => out[i]), sop: Node | null = ones.length ? ones.map(term).reduce((a, b) => ({ k: 'or', a, b })) : null
  const min = useMemo(() => cubesToNode(minimalSop(out.slice(0, 2 ** n), n), vars), [out, n]) // eslint-disable-line
  return (
    <div className="evalr truth">
      <div className="stepper"><span>{t('চলকের সংখ্যা', 'Number of variables')}</span>{[2, 3, 4].map((k) => <button type="button" key={k} aria-pressed={k === n} onClick={() => size(k)}>{num(k, lang)}</button>)}
        <button type="button" className="clear" onClick={() => setOut(Array(2 ** n).fill(0))}>{t('সব 0', 'All 0')}</button></div>
      <p className="hint">{t('Y কলামের ঘরে চাপ দিয়ে 0 ও 1 বদলাও।', 'Press a cell in column Y to change it between 0 and 1.')}</p>
      <div className="scrollx tall"><table className={`tt edit${n > 2 ? ' tight' : ''}`}>
        <thead><tr>{vars.map((v) => <th key={v}>{v}</th>)}<th>Y</th><th>{t('গুণ পদ', 'Product term')}</th></tr></thead>
        <tbody>{rows.map((b, i) => <tr key={b.join('')} className={out[i] ? 'now' : ''}>{b.map((q, k) => <td key={k}>{q}</td>)}<td className="o"><button type="button" className={`cell v${out[i]}`} aria-label={`${b.join('')}: Y = ${out[i]}`} onClick={() => setOut(out.map((o, k) => (k === i ? ((1 - o) as Bit) : o)))}>{out[i]}</button></td><td>{out[i] ? <Expr node={term(b)} /> : ''}</td></tr>)}</tbody>
      </table></div>
      <ol className="how">
        <li>{t(`Y = 1 আছে ${num(ones.length, lang)}টি সারিতে।`, `Y = 1 in ${ones.length} row${ones.length === 1 ? '' : 's'}.`)}</li>
        {sop ? <>
          <li>{t('প্রতিটি সারির জন্য একটি গুণ পদ: মান 1 হলে চলক, 0 হলে তার পূরক।', 'Write one product term per row: the variable if its value is 1, its complement if 0.')}</li>
          <li>{t('পদগুলো যোগ করলে: ', 'Add the terms: ')}<span className="eq">Y = </span><Expr node={sop} /></li>
        </> : <li>{t('কোথাও 1 নেই, তাই Y সব সময় 0।', 'There is no 1 anywhere, so Y is always 0.')}</li>}
      </ol>
      <p className="ans"><b>Y = <Expr node={min} /></b></p>
      {sop && <p className="hint">{toText(sop) === toText(min) ? t('এটিকে আর ছোট করা যায় না।', 'It cannot be made any shorter.') : t('সরল করার পর। ধাপগুলো দেখতে যোগফলটি সরলীকরণ ল্যাবে লেখো।', 'After simplifying. To see the steps, type the sum into the simplification lab.')}</p>}
    </div>
  )
}
export function TruthLab() {
  const t = useT()
  const [m, setM] = useState<'e' | 't'>('e')
  return <><Tabs items={[['e', t('সমীকরণ থেকে সারণি', 'Equation to table')], ['t', t('সারণি থেকে সমীকরণ', 'Table to equation')]]} value={m} onChange={setM} />{m === 'e' ? <EqToTable /> : <TableToEq />}</>
}

/** ইনপুট কলাম সাজানোর নকশা */
export function Pattern() {
  const t = useT(), lang = useLang()
  const [n, setN] = useState(3)
  const [col, setCol] = useState(0)
  const vars = ['A', 'B', 'C', 'D'].slice(0, n), c = Math.min(col, n - 1), run = 2 ** (n - 1 - c)
  return (
    <div className="patw">
      <table className="tt pat tiny"><thead><tr>{vars.map((v, i) => <th key={v}><button type="button" aria-pressed={i === c} onClick={() => setCol(i)}>{v}</button></th>)}</tr></thead>
        <tbody>{combinations(n).map((b) => <tr key={b.join('')}>{b.map((x, i) => <td key={i} className={i === c ? (x ? 'p1' : 'p0') : ''} onClick={() => setCol(i)}>{x}</td>)}</tr>)}</tbody></table>
      <div><div className="stepper"><span>{t('চলকের সংখ্যা', 'Number of variables')}</span>{[2, 3, 4].map((k) => <button type="button" key={k} aria-pressed={k === n} onClick={() => setN(k)}>{num(k, lang)}</button>)}<b>2<sup>{n}</sup> = {2 ** n}</b></div><p className="why">{t(`${vars[c]} কলামে ${num(run, lang)}টি করে 0, তারপর ${num(run, lang)}টি করে 1।`, `Column ${vars[c]}: ${run} zero${run > 1 ? 's' : ''}, then ${run} one${run > 1 ? 's' : ''}, and so on.`)}</p></div>
    </div>
  )
}

/** শিক্ষার্থী নিজে সারণি পূরণ করে */
const FILL = ["A.B'", "A'+B", "(A+B)'", "A.B + C'"]
export function FillTable() {
  const t = useT(), lang = useLang()
  const [k, setK] = useState(0)
  const node = parse(FILL[k]), vars = variables(node), rows = combinations(vars.length), cols = subExpressions(node)
  const [ans, setAns] = useState<Record<string, Bit>>({})
  const [checked, setChecked] = useState(false)
  const pick = (i: number) => { setK(i); setAns({}); setChecked(false) }
  const total = rows.length * cols.length
  const right = (r: number, c: number) => ans[`${r}-${c}`] === evaluate(cols[c], toEnv(vars, rows[r]))
  const good = rows.reduce((a, _, r) => a + cols.filter((_, c) => right(r, c)).length, 0), filled = Object.keys(ans).length
  return (
    <div className="proof">
      <div className="samples pick">{FILL.map((e, i) => <button type="button" key={e} aria-pressed={i === k} onClick={() => pick(i)}><Expr node={parse(e)} /></button>)}</div>
      <div className="scrollx"><table className={`tt edit${vars.length > 2 ? ' tight' : ''}`}><thead><tr>{vars.map((v) => <th key={v}>{v}</th>)}{cols.map((c, i) => <th key={i}><Expr node={c} /></th>)}</tr></thead>
        <tbody>{rows.map((b, r) => <tr key={r}>{b.map((x, i) => <td key={i}>{x}</td>)}{cols.map((c, i) => { const v = ans[`${r}-${i}`]; return <td key={i}><button type="button" aria-label={`${b.join('')}, ${toText(c)}: ${v ?? t('ফাঁকা', 'empty')}`} className={`cell${v === undefined ? ' none' : ` v${v}`}${checked && v !== undefined ? (right(r, i) ? ' ok' : ' bad') : ''}`} onClick={() => { setChecked(false); setAns({ ...ans, [`${r}-${i}`]: v === 0 ? 1 : 0 }) }}>{v ?? ''}</button></td> })}</tr>)}</tbody></table></div>
      <div className="toggles row"><button type="button" className="btn" disabled={!filled} onClick={() => setChecked(true)}>{t('মিলিয়ে দেখো', 'Check')}</button><button type="button" className="link" onClick={() => pick(k)}>{t('মুছে ফেলো', 'Clear')}</button></div>
      <p className="why" aria-live="polite">{checked ? (good === total ? t('সব ঘর ঠিক হয়েছে।', 'Every cell is right.') : t(`${num(total, lang)}টি ঘরের ${num(good, lang)}টি ঠিক। লাল ঘরগুলো আবার ভাবো${filled < total ? ', ফাঁকা ঘর পূরণ করো' : ''}।`, `${good} of ${total} cells are right. Think again about the red ones${filled < total ? ' and fill in the empty ones' : ''}.`)) : t('ঘরে চাপ দিলে 0, আবার চাপ দিলে 1।', 'Press a cell for 0, and again for 1.')}</p>
    </div>
  )
}

/** একই ইনপুটে সমতুল্য দুটি বর্তনী */
const one = (op: Op): Net => ({ inputs: ['A', 'B'], gates: [{ id: 'g1', op, in: ['A', 'B'] }], outs: [{ name: 'Y', from: 'g1' }] })
const two = (op: Op): Net => ({ inputs: ['A', 'B'], gates: [{ id: 'g1', op, in: ['A', 'B'] }, { id: 'g2', op: 'NOT', in: ['g1'] }], outs: [{ name: 'Y', from: 'g2' }] })
const basic = (e: string) => netFromNode(parse(e))
export const EQUIV: Record<'NAND' | 'NOR' | 'XOR' | 'XNOR', { cap: Tx; net: Net }[]> = {
  NAND: [{ cap: ['NAND গেট', 'NAND gate'], net: one('NAND') }, { cap: ['AND এর পরে NOT', 'AND followed by NOT'], net: two('AND') }],
  NOR: [{ cap: ['NOR গেট', 'NOR gate'], net: one('NOR') }, { cap: ['OR এর পরে NOT', 'OR followed by NOT'], net: two('OR') }],
  XOR: [{ cap: ['XOR গেট', 'XOR gate'], net: one('XOR') }, { cap: ['মৌলিক গেট দিয়ে XOR', 'XOR from basic gates'], net: basic("A'.B+A.B'") }],
  XNOR: [{ cap: ['XNOR গেট', 'XNOR gate'], net: one('XNOR') }, { cap: ['XOR এর পরে NOT', 'XOR followed by NOT'], net: two('XOR') }, { cap: ['মৌলিক গেট দিয়ে XNOR', 'XNOR from basic gates'], net: basic("A'.B'+A.B") }],
}
export function Equiv({ op }: { op: keyof typeof EQUIV }) {
  const t = useT()
  const [a, setA] = useState<Bit>(1)
  const [b, setB] = useState<Bit>(0)
  const [run, setRun] = useState(0)
  const go = (f: () => void) => { f(); setRun((r) => r + 1) }
  return (
    <div className="dm">
      <div className="toggles row"><Toggle label="A" value={a} onChange={(v) => go(() => setA(v))} /><Toggle label="B" value={b} onChange={(v) => go(() => setB(v))} /><span className={gateN(op, [a, b]) ? 'read v1' : 'read'}>Y = {gateN(op, [a, b])}</span></div>
      <div className={`eqv n${EQUIV[op].length}`}>{EQUIV[op].map((e, i) => <div key={i}><Circuit net={e.net} env={{ A: a, B: b }} run={run} /><p>{t(e.cap)}</p></div>)}</div>
    </div>
  )
}

/** সাত গেট একসঙ্গে */
const ALL: Op[] = ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR']
export function GateWall() {
  const t = useT()
  const [a, setA] = useState<Bit>(1)
  const [b, setB] = useState<Bit>(0)
  return (
    <div className="dm">
      <div className="toggles row"><Toggle label="A" value={a} onChange={setA} /><Toggle label="B" value={b} onChange={setB} /></div>
      <div className="wall">{ALL.map((op) => { const y = gateN(op, op === 'NOT' ? [a] : [a, b]); return (
        <div key={op} className={y ? 'on' : ''}><b>{op}</b><svg viewBox="-14 -4 108 72" aria-hidden>{op === 'NOT' ? <path d="M-14 32H4" className={`wire-v v${a}`} /> : <><path d="M-14 16H8" className={`wire-v v${a}`} /><path d="M-14 48H8" className={`wire-v v${b}`} /></>}<GateShape op={op} /><path d="M82 32H94" className={`wire-v v${y}`} /></svg><Eq src={'Y=' + eqOf(op, ['A', 'B'])} /><output>{y}</output></div>) })}</div>
      <p className="why">{t('NOT গেট শুধু A নেয়। সোনালি ঘরগুলোতে এখন আউটপুট 1।', 'The NOT gate uses only A. The golden boxes are giving 1 now.')}</p>
    </div>
  )
}

/** লুকানো গেট চেনা */
const HIDE: Op[] = ['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR']
export function Mystery() {
  const t = useT()
  const [op, setOp] = useState<Op>('NOR')
  const [ab, setAb] = useState<[Bit, Bit]>([0, 0])
  const [seen, setSeen] = useState<string[]>(['00'])
  const [pick, setPick] = useState<Op | null>(null)
  const change = (n: [Bit, Bit]) => { setAb(n); setSeen((s) => [...new Set([...s, n.join('')])]) }
  const y = gateN(op, ab)
  const next = () => { const o = HIDE.filter((x) => x !== op); setOp(o[Math.floor(Math.random() * o.length)]); setAb([0, 0]); setSeen(['00']); setPick(null) }
  const fits = HIDE.filter((g) => combinations(2).every((b) => !seen.includes(b.join('')) || gateN(g, b) === gateN(op, b)))
  return (
    <div className="dm">
      <div className="toggles row"><Toggle label="A" value={ab[0]} onChange={(v) => change([v, ab[1]])} /><Toggle label="B" value={ab[1]} onChange={(v) => change([ab[0], v])} /><span className="box">?</span><span className={y ? 'read v1' : 'read'}>Y = {y}</span></div>
      <table className="tt"><thead><tr><th>A</th><th>B</th><th>Y</th></tr></thead><tbody>{combinations(2).map((b) => <tr key={b.join('')} className={b.join() === ab.join() ? 'now' : ''} onClick={() => change(b as [Bit, Bit])}><td>{b[0]}</td><td>{b[1]}</td><td className="o">{seen.includes(b.join('')) ? gateN(op, b) : ''}</td></tr>)}</tbody></table>
      <div className="tabs">{HIDE.map((g) => <button type="button" key={g} aria-pressed={pick === g} className={pick && g === op ? 'ok' : pick === g ? 'bad' : ''} disabled={!!pick} onClick={() => setPick(g)}>{g}</button>)}</div>
      <p className="why" aria-live="polite">{!pick ? t('ইনপুট বদলে সারণি পূরণ করো, তারপর গেটটির নাম বলো।', 'Change the inputs to fill in the table, then name the gate.')
        : pick === op ? (fits.length > 1 ? t(`ঠিক হয়েছে, তবে কপাল জোরে। যতটুকু দেখেছ তাতে ${fits.join(', ')} সবই মিলত।`, `Right, but lucky. From what you had seen, ${fits.join(', ')} would all fit.`) : t(`ঠিক। এই সারণি কেবল ${op} গেটের।`, `Correct. Only ${op} has this table.`))
          : t(`না, এটি ছিল ${op} গেট। ${fits.length > 1 ? 'সব কটি সারি না দেখে নাম বললে ভুল হতে পারে।' : 'সারণিটি আবার মিলিয়ে দেখো।'}`, `No, it was ${op}. ${fits.length > 1 ? 'Naming it before seeing every row is a guess.' : 'Compare the table again.'}`)}</p>
      <button type="button" className="link" onClick={next}>{t('আরেকটি গেট', 'Another gate')}</button>
    </div>
  )
}
