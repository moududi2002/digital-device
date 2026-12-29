import { useEffect, useMemo, useRef, useState } from 'react'
import { combinations, equivalent, evaluate, parse, ParseError, toEnv, variables, type Bit, type Node } from '../lib/logic'
import { dual, gateCount, simplify } from '../lib/simplify'
import { num, useLang, useT, type Tx } from '../lib/i18n'
import { LAWS } from '../content/laws'
import { Eq, Expr, Fmt } from '../components/Fmt'
import { ERR } from './Basics'
import { GateShape, Lamp, Toggle, Wire, reduced, useClock } from './parts'
import { Tabs } from './GateSim'

export function useExpr(src: string, limit: number) {
  const t = useT()
  try {
    const node = parse(src)
    return variables(node).length > limit ? { err: t(`সর্বোচ্চ ${num(limit, 'bn')}টি চলক ব্যবহার করো।`, `Use at most ${limit} variables.`) } : { node }
  } catch (e) { const p = e as ParseError; return { err: t(ERR[p.code]) + (p.code === 'char' ? `: ${p.ch}` : '') } }
}
export const Field = ({ src, set, lhs = 'Y =' }: { src: string; set: (s: string) => void; lhs?: string }) => {
  const t = useT()
  return <label className="field"><span>{lhs}</span><input value={src} onChange={(e) => set(e.target.value)} maxLength={48} spellCheck={false} autoCapitalize="characters" autoComplete="off" aria-label={t('বুলিয়ান রাশি', 'Boolean expression')} /></label>
}
export const Samples = ({ list, set }: { list: string[]; set: (s: string) => void }) => <div className="samples">{list.map((s) => <button type="button" key={s} onClick={() => set(s)}><Expr node={parse(s)} /></button>)}</div>

/** সরলীকরণ ল্যাব: এক ধাপে একটি সূত্র */
export function Simplifier({ samples = ['A.A + A.B', '(A+B).(A+C)', "A'.B + A'.B' + A.B", "(A + B'.(C+A'))'"] }: { samples?: string[] }) {
  const t = useT(), lang = useLang()
  const [src, setSrc] = useState(samples[0])
  const [shown, setShown] = useState(1)
  const set = (s: string) => { setSrc(s); setShown(1) }
  const x = useExpr(src, 5)
  const node = 'node' in x ? x.node : null
  const key = node ? src : ''
  const res = useMemo(() => (node ? simplify(node) : null), [key]) // eslint-disable-line
  const list = useRef<HTMLOListElement>(null)
  useEffect(() => { if (shown > 1) list.current?.lastElementChild?.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' }) }, [shown])
  const n = res?.steps.length ?? 0, all = shown >= n
  const vars = node ? variables(node) : []
  const g0 = res ? gateCount(res.start) : 0, g1 = res ? gateCount(res.end) : 0
  return (
    <div className="evalr simp">
      <Field src={src} set={set} />
      <Samples list={samples} set={set} />
      {'err' in x && <p className="why err" role="alert">{x.err}</p>}
      {res && <>
        <ol className="law-steps" ref={list}>
          <li className="s0"><div className="now"><span className="lhs">Y =</span><Expr node={res.start} /></div></li>
          {res.steps.slice(0, shown).map((s, i) => {
            const L = LAWS[s.law]
            return (
              <li key={i}>
                <div className="now"><span className="lhs">=</span><Expr node={s.after} /></div>
                <div className="law"><b>{t(L.name)}</b> <span className="chg"><Expr node={s.from} /><i aria-label={t('হয়ে গেল', 'becomes')}>→</i><Expr node={s.to} /></span></div>
                <p><Fmt s={t(L.why)} /></p>
              </li>)
          })}
        </ol>
        {!all && <div className="toggles row"><button type="button" className="btn" onClick={() => setShown(shown + 1)}>{t(`পরের ধাপ (${num(shown, lang)}/${num(n, lang)})`, `Next step (${shown}/${n})`)}</button><button type="button" className="link" onClick={() => setShown(n)}>{t('সব ধাপ দেখাও', 'Show all steps')}</button></div>}
        {all && <div className="done" aria-live="polite">
          {n === 0 && <p>{t('এই রাশিতে কোনো সূত্র দিয়ে আর ছোট করা গেল না।', 'No law makes this expression any shorter.')}</p>}
          <p className="ans"><b>Y = <Expr node={res.end} /></b></p>
          {res.shorter && <p>{t('সত্যক সারণি থেকে আরও ছোট একটি রূপ পাওয়া যায়: ', 'The truth table gives an even shorter form: ')}<Expr node={res.shorter} /></p>}
          <p>{equivalent(res.start, res.end) && (vars.length ? t(`যাচাই: ${num(2 ** vars.length, lang)}টি বিন্যাসের প্রতিটিতে শুরু ও শেষের মান মিলেছে।`, `Check: the first and last lines agree for all ${2 ** vars.length} combinations.`) : t('যাচাই: শুরু ও শেষের মান সমান।', 'Check: the first and last lines have the same value.'))}{g1 < g0 && ' ' + t(`দুই ইনপুটের গেট ও NOT গেট ${num(g0, lang)}টির বদলে ${num(g1, lang)}টি লাগবে।`, `The circuit needs ${g1} gates instead of ${g0}, counting two-input gates and NOT gates.`)}</p>
        </div>}
      </>}
    </div>
  )
}

/** সারণি দিয়ে প্রমাণ: কলামগুলো একে একে খোলে, শেষে দুই পক্ষ মেলে */
export function Proof({ items }: { items: { l: string; r: string; cols: string[] }[] }) {
  const t = useT()
  const [k, setK] = useState(0)
  const [open, setOpen] = useState(0)
  const { l, r, cols } = items[k]
  const vars = variables(parse(`${l}+(${r})`)), rows = combinations(vars.length)
  const all = [...cols, l, r], nodes = all.map(parse), done = open >= all.length
  return (
    <div className="proof">
      {items.length > 1 && <div className="samples pick">{items.map((x, i) => <button type="button" key={i} aria-pressed={i === k} onClick={() => { setK(i); setOpen(0) }}><Eq src={`${x.l}=${x.r}`} /></button>)}</div>}
      <div className="scrollx"><table className="tt">
        <thead><tr>{vars.map((v) => <th key={v}>{v}</th>)}{all.map((c, i) => <th key={i} className={i >= cols.length ? 'side' : ''}><Eq src={c} /></th>)}</tr></thead>
        <tbody>{rows.map((b) => <tr key={b.join('')}>{b.map((x, i) => <td key={i}>{x}</td>)}{nodes.map((n, i) => <td key={i} className={i >= cols.length ? `side${done ? ' eq-ok' : ''}` : ''}>{i < open ? evaluate(n, toEnv(vars, b)) : ''}</td>)}</tr>)}</tbody>
      </table></div>
      <div className="toggles row">
        {!done ? <><button type="button" className="btn" onClick={() => setOpen(open + 1)}><Fmt s={t(`$${all[open]}$ কলাম পূরণ করো`, `Fill in $${all[open]}$`)} /></button><button type="button" className="link" onClick={() => setOpen(all.length)}>{t('সব দেখাও', 'Show all')}</button></>
          : <p className="why"><Fmt s={t(`শেষ দুই কলাম প্রতিটি সারিতে সমান, তাই §${l} = ${r}§ প্রমাণিত।`, `The last two columns agree in every row, so §${l} = ${r}§ is proved.`)} /> <button type="button" className="link" onClick={() => setOpen(0)}>{t('আবার', 'Again')}</button></p>}
      </div>
    </div>
  )
}

/** একটি উপপাদ্যের দুই পক্ষ পাশাপাশি */
const TH: [string, string][] = [['A+0', 'A'], ['A.1', 'A'], ['A+1', '1'], ['A.0', '0'], ['A+A', 'A'], ['A.A', 'A'], ["A+A'", '1'], ["A.A'", '0'], ["(A')'", 'A']]
export function TheoremTry() {
  const t = useT()
  const [i, setI] = useState(0)
  const [a, setA] = useState<Bit>(0)
  const [l, r] = TH[i], v = evaluate(parse(l), { A: a }), w = evaluate(parse(r), { A: a })
  return (
    <div className="cmp">
      <div className="samples pick">{TH.map(([x], k) => <button type="button" key={x} aria-pressed={k === i} onClick={() => setI(k)}><Eq src={x} /></button>)}</div>
      <div className="toggles row"><Toggle label="A" value={a} onChange={setA} /></div>
      <div className="cmp-r"><div><span>{t('বাম পক্ষ', 'Left side')}</span><b><Eq src={l.replaceAll('A', String(a)) + ' = ' + v} /></b></div><div><span>{t('ডান পক্ষ', 'Right side')}</span><b><Eq src={r === 'A' ? `A = ${w}` : r} /></b></div></div>
      <p className="why"><Fmt s={t(`$A = ${a}$ বসালে দুই পক্ষই ${v}। $A$ এর মান মাত্র দুটি, তাই দুবার মিলিয়ে দেখলেই §${l} = ${r}§ প্রমাণ হয়ে যায়।`, `With $A = ${a}$ both sides are ${v}. $A$ has only two values, so checking both proves §${l} = ${r}§.`)} /></p>
    </div>
  )
}

/** দ্বৈত রূপ তৈরি */
export function DualMaker() {
  const t = useT()
  const [src, setSrc] = useState('A + 0 = A')
  const [flip, setFlip] = useState(false)
  const set = (s: string) => { setSrc(s); setFlip(false) }
  const sides = src.split('=')
  let nodes: Node[] | null = null, err = ''
  try { if (sides.length > 2) throw new ParseError('char', 0, '='); nodes = sides.map(parse) } catch (e) { const p = e as ParseError; err = t(ERR[p.code]) + (p.code === 'char' ? `: ${p.ch}` : '') }
  const d = nodes?.map(dual)
  const show = (ns: Node[]) => ns.map((n, i) => <span key={i}>{i > 0 && <span className="eq"><i className="op">=</i></span>}<Expr node={n} /></span>)
  const truth = (ns: Node[]) => equivalent(ns[0], ns[1])
  return (
    <div className="evalr">
      <Field src={src} set={set} lhs="" />
      <Samples2 list={['A + 0 = A', "A + A' = 1", 'A.(B+C) = A.B + A.C', "(A+B)' = A'.B'"]} set={set} />
      {err ? <p className="why err" role="alert">{err}</p> : nodes && d && <>
        <div className={`dual${flip ? ' on' : ''}`}><div><span>{t('মূল', 'Original')}</span><b>{show(nodes)}</b></div><button type="button" className="btn" onClick={() => setFlip(!flip)}>{flip ? t('লুকাও', 'Hide') : t('দ্বৈত রূপ দেখাও', 'Show the dual')}</button>{flip && <div className="d2"><span>{t('দ্বৈত রূপ', 'Dual')}</span><b>{show(d)}</b></div>}</div>
        {flip && <p className="why">{t('যোগ ও গুণ জায়গা বদলেছে, 0 ও 1 জায়গা বদলেছে। চলক ও পূরকের দাগ যেমন ছিল তেমনই আছে।', 'Sums and products changed places, and so did 0 and 1. Variables and complement bars stayed as they were.')} {nodes.length === 2 && (truth(nodes) ? t('মূল সমীকরণ সত্য, দ্বৈতটিও সত্য।', 'The original equation is true, and so is its dual.') : t('মূল সমীকরণটিই সব মানে সত্য নয়, তাই দ্বৈতটিও নয়।', 'The original does not hold for every value, so neither does its dual.'))}</p>}
      </>}
    </div>
  )
}
const Samples2 = ({ list, set }: { list: string[]; set: (s: string) => void }) => <div className="samples">{list.map((s) => <button type="button" key={s} onClick={() => set(s)}><Eq src={s} /></button>)}</div>

/** ডি-মরগ্যান: দুটি বর্তনী একই ইনপুটে */
export function DeMorgan() {
  const t = useT()
  const [law, setLaw] = useState<'1' | '2'>('1')
  const [a, setA] = useState<Bit>(1)
  const [b, setB] = useState<Bit>(0)
  const [run, setRun] = useState(0)
  const c = useClock(run, 1800)
  const go = (f: () => void) => { f(); setRun((r) => r + 1) }
  const seg = (s: number, e: number) => (c >= 1 ? 1 : Math.max(0, Math.min(1, (c - s) / (e - s))))
  const y = law === '1' ? ((1 - (a | b)) as Bit) : ((1 - (a & b)) as Bit)
  const na = (1 - a) as Bit, nb = (1 - b) as Bit
  const p1 = seg(0, 0.35), p2 = seg(0.42, 0.62), p3 = seg(0.72, 1)
  const one = law === '1'
  return (
    <div className="dm">
      <Tabs items={[['1', t('প্রথম সূত্র', 'First theorem')], ['2', t('দ্বিতীয় সূত্র', 'Second theorem')]]} value={law} onChange={(v) => { setLaw(v); setRun(0) }} />
      <div className="toggles row"><Toggle label="A" value={a} onChange={(v) => go(() => setA(v))} /><Toggle label="B" value={b} onChange={(v) => go(() => setB(v))} /></div>
      <div className="dm-g">
        <div><svg viewBox="0 8 270 118" role="img" aria-label={`${one ? 'NOR' : 'NAND'}: ${y}`}>
          <Wire d="M20 46H84" v={a} p={seg(0, 0.62)} /><Wire d="M20 78H84" v={b} p={seg(0, 0.62)} /><Wire d="M166 62H212" v={y} p={p3} />
          <g transform="translate(80 30)"><GateShape op={one ? 'NOR' : 'NAND'} /></g>
          <text x="3" y="52" className="lab">A</text><text x="3" y="84" className="lab">B</text><Lamp x={234} y={62} on={y === 1 && c === 1} label={c === 1 ? String(y) : ''} /></svg>
          <p><Eq src={one ? "(A+B)'" : "(A.B)'"} /></p></div>
        <div><svg viewBox="0 8 310 118" role="img" aria-label={`${one ? 'NOT, NOT, AND' : 'NOT, NOT, OR'}: ${y}`}>
          <Wire d="M20 34H50" v={a} p={p1} /><Wire d="M20 92H50" v={b} p={p1} /><Wire d="M89 34H108V46H142" v={na} p={p2} /><Wire d="M89 92H108V78H142" v={nb} p={p2} /><Wire d="M218 62H256" v={y} p={p3} />
          <g transform="translate(48 18) scale(.5)"><GateShape op="NOT" /></g><g transform="translate(48 76) scale(.5)"><GateShape op="NOT" /></g>
          <g transform="translate(138 30)"><GateShape op={one ? 'AND' : 'OR'} /></g>
          <text x="3" y="40" className="lab">A</text><text x="3" y="98" className="lab">B</text><Lamp x={278} y={62} on={y === 1 && c === 1} label={c === 1 ? String(y) : ''} /></svg>
          <p><Eq src={one ? "A'.B'" : "A'+B'"} /></p></div>
      </div>
      <p className="why" aria-live="polite">{one ? (y ? t('A ও B দুটিই 0, তাই দুই বর্তনীতেই আউটপুট 1।', 'A and B are both 0, so both circuits give 1.') : t('অন্তত একটি ইনপুট 1, তাই দুই বর্তনীতেই আউটপুট 0।', 'At least one input is 1, so both circuits give 0.')) : (y ? t('অন্তত একটি ইনপুট 0, তাই দুই বর্তনীতেই আউটপুট 1।', 'At least one input is 0, so both circuits give 1.') : t('A ও B দুটিই 1, তাই দুই বর্তনীতেই আউটপুট 0।', 'A and B are both 1, so both circuits give 0.'))}</p>
    </div>
  )
}

/** দাগ ভাঙা, চিহ্ন বদলানো */
const BREAK: { from: string; to: string; note: Tx }[][] = [
  [{ from: "(A+B+C)'", to: "A'.B'.C'", note: ['দাগ তিন টুকরা হলো, দুটি $+$ বদলে $.$ হলো।', 'The bar splits in three and both $+$ signs become $.$'] }],
  [{ from: "(A'.B)'", to: "(A')'+B'", note: ['দাগ ভাঙল, $.$ বদলে $+$ হলো। $A$ এর নিজের দাগটি রয়ে গেল।', 'The bar breaks and $.$ becomes $+$. The bar that $A$ already had stays.'] }, { from: "(A')'+B'", to: "A+B'", note: ['A এর উপর দুটি দাগ, কেটে গেল।', 'Two bars over A cancel.'] }],
  [{ from: "(A.B+C)'", to: "(A.B)'.C'", note: ['আগে বাইরের কাজ: সবচেয়ে শেষের যোগটি ভাঙা হলো।', 'Start from the outside: break the bar at the last addition.'] }, { from: "(A.B)'.C'", to: "(A'+B').C'", note: ['এবার ভেতরের দাগ। বন্ধনী রাখতে ভুলো না।', 'Now the inner bar. Do not forget the brackets.'] }],
]
export function BarBreaker() {
  const t = useT()
  const [k, setK] = useState(0)
  const [n, setN] = useState(0)
  const st = BREAK[k]
  return (
    <div className="evalr">
      <div className="samples pick">{BREAK.map((b, i) => <button type="button" key={i} aria-pressed={i === k} onClick={() => { setK(i); setN(0) }}><Eq src={b[0].from} /></button>)}</div>
      <ol className="law-steps"><li className="s0"><div className="now"><Eq src={st[0].from} /></div></li>{st.slice(0, n).map((s, i) => <li key={i}><div className="now"><span className="lhs">=</span><Eq src={s.to} /></div><p><Fmt s={t(s.note)} /></p></li>)}</ol>
      {n < st.length ? <button type="button" className="btn" onClick={() => setN(n + 1)}>{t('দাগ ভাঙো', 'Break the bar')}</button> : <button type="button" className="link" onClick={() => setN(0)}>{t('আবার দেখাও', 'Show again')}</button>}
    </div>
  )
}
export const BREAKS = BREAK
