import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { combinations, evaluate, parse, toEnv, type Bit, type Env } from '../lib/logic'
import { runNet, type Net } from '../lib/netlist'
import { layout } from '../lib/layout'
import { ADDERS, ripple, serialNow, serialPulse, serialStart, type AdderKind } from '../lib/adder'
import { toNum } from '../lib/coder'
import { num, useLang, useT } from '../lib/i18n'
import { Eq } from '../components/Fmt'
import { Circuit } from './Circuit'
import { GateShape, Name, Toggle, Wire, reduced, useClock } from './parts'
import { Tabs } from './GateSim'

const LAMP = (on: boolean) => (on ? 'bulb on' : 'bulb')
/** 1 + 0 + 1 = 2, বাইনারিতে 10 */
function Sentence({ bits, s, c }: { bits: Bit[]; s: Bit; c: Bit }) {
  const t = useT(), n = bits.reduce<number>((x, y) => x + y, 0), lhs = bits.join(' + ')
  return <p className="why" aria-live="polite"><b>{lhs} = {n}.</b> {t(`বাইনারিতে ${c}${s}: ডানের অঙ্ক S = ${s}, হাতের অঙ্ক ক্যারি = ${c}।`, `In binary ${c}${s}: the right digit is S = ${s} and the carry is ${c}.`)}</p>
}
/** চেনা মানগুলোর নাম, গেট কী হিসাব করছে বোঝাতে */
const KNOWN = ["A'", "B'", 'A.B', 'A⊕B', "(A⊕B)'", "A'+B", "A+B'"]

/** হাফ ও ফুল অ্যাডারের যেকোনো বর্তনী */
export function Adder({ kinds }: { kinds: [AdderKind, string][] }) {
  const t = useT(), lang = useLang()
  const [k, setK] = useState<AdderKind>(kinds[0][0])
  const net: Net = ADDERS[k], uni = /nand|nor/.test(k)
  const [env, setEnv] = useState<Env>({ A: 1, B: net.inputs.length === 3 ? 0 : 1, C_i: 1 })
  const [run, setRun] = useState(0)
  const set = (e: Env) => { setEnv({ ...env, ...e }); setRun(run + 1) }
  const v = runNet(net, env), [s, c] = net.outs.map((o) => v[o.from]), bits = net.inputs.map((i) => env[i])
  const no = useMemo(() => Object.fromEntries([...layout(net).gates].sort((a, b) => a.level - b.level || a.y - b.y).map((g, i) => [g.id, i + 1])), [net])
  const means = useMemo(() => {
    const rows = combinations(net.inputs.length).map((r) => toEnv(net.inputs, r)), all = rows.map((e) => runNet(net, e))
    return Object.fromEntries(net.gates.map((g) => [g.id, net.outs.find((o) => o.from === g.id)?.name ?? KNOWN.find((x) => rows.every((e, i) => evaluate(parse(x), e) === all[i][g.id]))]))
  }, [net])
  const eq = (g: Net['gates'][0]) => { const xs = [...new Set(g.in)].map((x) => (no[x] ? `G_${no[x]}` : x)), j = g.op === 'NAND' ? '.' : '+'; return xs.length === 1 ? `${xs[0]}'` : `(${xs.join(j)})'` }
  return (
    <div className="uni add">
      {kinds.length > 1 && <Tabs items={kinds} value={k} onChange={setK} />}
      <div className="toggles row">{net.inputs.map((i) => <Toggle key={i} label={<Eq src={i} />} value={env[i]} onChange={(b) => set({ [i]: b })} />)}{net.outs.map((o) => <span key={o.name} className={v[o.from] ? 'read v1' : 'read'}><Eq src={`${o.name} = ${v[o.from]}`} /></span>)}</div>
      <div className={uni || net.inputs.length === 3 ? '' : 'side2'}>
        <Circuit net={net} env={env} run={run} numbers={uni ? no : undefined} label={t('অ্যাডারের বর্তনী', 'Adder circuit')} />
        {!uni && net.inputs.length === 2 && <Table net={net} bits={bits} pick={set} />}
      </div>
      {net.gates.length > 6 && <p className="hint swipe">{t('পাশে টেনে পুরো বর্তনী দেখো।', 'Drag sideways to see the whole circuit.')}</p>}
      {uni ? <ul className="gl">{[...net.gates].sort((a, b) => no[a.id] - no[b.id]).map((g) => <li key={g.id}><b>G{no[g.id]}</b><span><Eq src={eq(g)} />{means[g.id] && means[g.id] !== eq(g) && <> <Eq src={`= ${means[g.id]}`} /></>}</span><span className={`v v${v[g.id]}`}>{v[g.id]}</span></li>)}</ul>
        : net.inputs.length === 3 && <Table net={net} bits={bits} pick={set} wide />}
      <Sentence bits={bits} s={s} c={c} />
      {uni && <p className="hint">{t(`মোট ${num(net.gates.length, lang)}টি ${net.gates[0].op} গেট।`, `${net.gates.length} ${net.gates[0].op} gates in all.`)}</p>}
    </div>
  )
}
function Table({ net, bits, pick, wide }: { net: Net; bits: Bit[]; pick: (e: Env) => void; wide?: boolean }) {
  const rows = combinations(net.inputs.length), head = <tr>{net.inputs.map((i) => <th key={i}><Eq src={i} /></th>)}{net.outs.map((o) => <th key={o.name}><Eq src={o.name} /></th>)}</tr>
  const body = (rs: Bit[][]) => <table className="tt tight"><thead>{head}</thead><tbody>{rs.map((r) => { const e = toEnv(net.inputs, r), v = runNet(net, e); return <tr key={r.join('')} className={r.join() === bits.join() ? 'now' : ''} onClick={() => pick(e)}>{r.map((x, i) => <td key={i}>{x}</td>)}{net.outs.map((o) => <td key={o.name} className="o">{v[o.from]}</td>)}</tr> })}</tbody></table>
  return wide ? <div className="ttwo">{body(rows.slice(0, 4))}{body(rows.slice(4))}</div> : body(rows)
}

/** দুটি হাফ অ্যাডার ও একটি OR গেট */
export function TwoHalf() {
  const t = useT()
  const [e, setE] = useState<{ A: Bit; B: Bit; C_i: Bit }>({ A: 1, B: 0, C_i: 1 })
  const [open, setOpen] = useState<'gate' | 'box'>('gate')
  const [run, setRun] = useState(0)
  const c = useClock(run, 3400), part = (a: number, z: number) => (c >= 1 ? 1 : Math.max(0, Math.min(1, (c - a) / (z - a))))
  const s1 = (e.A ^ e.B) as Bit, c1 = (e.A & e.B) as Bit, s = (s1 ^ e.C_i) as Bit, c2 = (s1 & e.C_i) as Bit, co = (c1 | c2) as Bit
  const set = (x: Partial<typeof e>) => { setE({ ...e, ...x }); setRun(run + 1) }
  const half = (x: number, y: number, n: ReactNode, a: Bit, b: Bit, S: Bit, C: Bit, t0: number) => {
    const p = part(t0, t0 + 0.12), q = part(t0 + 0.16, t0 + 0.24)
    return <g transform={`translate(${x} ${y})`}>
      <rect width="130" height="118" rx="7" className={open === 'gate' ? 'habox' : 'blk'} />
      {open === 'gate' ? <><Wire d="M0 33.2H66" v={a} p={p} /><Wire d="M44 33.2V83.2H62" v={a} p={p} /><Wire d="M0 50.8H66" v={b} p={p} /><Wire d="M27 50.8V100.8H62" v={b} p={p} /><circle cx="44" cy="33.2" r="3.4" className={`dot v${a}`} /><circle cx="27" cy="50.8" r="3.4" className={`dot v${b}`} />
        <g transform="translate(61 24.4) scale(.55)"><GateShape op="XOR" /></g><g transform="translate(61 74.4) scale(.55)"><GateShape op="AND" /></g><Wire d="M108 42H130" v={S} p={q} /><Wire d="M108 92H130" v={C} p={q} /></>
        : <text x="65" y="65" className="blk-t">{n}</text>}
      <text x="65" y={open === 'gate' ? -7 : 136} textAnchor="middle" className="lab sm">{open === 'gate' ? n : t(`${S} ও ${C}`, `${S} and ${C}`)}</text></g>
  }
  const lab = (n: string, x: number, y: number) => <text x={x} y={y} className="lab" textAnchor="middle"><Name n={n} /></text>
  const val = (n: string, v: Bit, p: number, x: number, y: number) => <text x={x} y={y} className="lab sm" textAnchor="middle"><Name n={n} />{p >= 1 ? ` = ${v}` : ''}</text>
  return (
    <div className="uni add">
      <Tabs items={[['gate', t('গেটসহ', 'With gates')], ['box', t('বাক্সচিত্র', 'Block diagram')]]} value={open} onChange={setOpen} />
      <div className="toggles row">{(['A', 'B', 'C_i'] as const).map((i) => <Toggle key={i} label={<Eq src={i} />} value={e[i]} onChange={(b) => set({ [i]: b })} />)}<button type="button" className="btn" onClick={() => setRun(run + 1)}>{t('আবার চালাও', 'Run again')}</button></div>
      <div className="circuit"><svg viewBox="6 -8 574 248" role="img" aria-label={t(`দুটি হাফ অ্যাডারে ফুল অ্যাডার, S = ${s}, ক্যারি = ${co}`, `Full adder from two half adders, S = ${s}, carry = ${co}`)}>
        {lab('C_i', 22, 55)}{lab('A', 22, 143)}{lab('B', 22, 163)}
        <Wire d="M36 49.2H285" v={e.C_i} p={part(0, 0.36)} /><Wire d="M36 137.2H95" v={e.A} p={part(0, 0.08)} /><Wire d="M36 154.8H95" v={e.B} p={part(0, 0.08)} />
        <Wire d="M225 146H258V66.8H285" v={s1} p={part(0.3, 0.4)} /><Wire d="M225 196H436V153.8H458" v={c1} p={part(0.3, 0.8)} />
        <Wire d="M415 58H530" v={s} p={part(0.66, 0.8)} /><Wire d="M415 108H436V136.2H458" v={c2} p={part(0.66, 0.8)} /><Wire d="M496 145H530" v={co} p={part(0.9, 1)} />
        {half(95, 104, t('হাফ অ্যাডার ১', 'Half adder 1'), e.A, e.B, s1, c1, 0.08)}{half(285, 16, t('হাফ অ্যাডার ২', 'Half adder 2'), e.C_i, s1, s, c2, 0.4)}
        <g transform="translate(449 127.4) scale(.55)"><GateShape op="OR" /></g>
        {val('S_1', s1, part(0.3, 0.4), open === 'gate' ? 244 : 262, open === 'gate' ? 166 : 140)}{val('C_1', c1, part(0.3, 0.8), 330, 216)}{val('C_2', c2, part(0.66, 0.8), 466, 116)}
        {[[58, s, 'S', part(0.66, 0.8)], [145, co, 'C_o', c]].map(([y, v, n, p]) => <g key={n as string}><circle cx="541" cy={y as number} r="11" className={LAMP(v === 1 && (p as number) >= 1)} /><text x="566" y={(y as number) + 6} textAnchor="middle" className="lab"><Name n={n as string} /></text></g>)}
      </svg></div>
      <ol className="hs">
        <li className={c >= 0.4 ? 'on' : ''}>{t('প্রথমটি যোগ করে A ও B: ', 'The first adds A and B: ')}<Eq src={`${e.A}⊕${e.B}`} /> → <Eq src={`S_1 = ${s1}`} />, <Eq src={`C_1 = ${c1}`} /></li>
        <li className={c >= 0.8 ? 'on' : ''}>{t('দ্বিতীয়টি তার সঙ্গে আগের ক্যারি: ', 'The second adds the incoming carry: ')}<Eq src={`${s1}⊕${e.C_i}`} /> → <Eq src={`S = ${s}`} />, <Eq src={`C_2 = ${c2}`} /></li>
        <li className={c >= 1 ? 'on' : ''}>{t('OR গেট দুই ক্যারি মেলায়: ', 'The OR gate joins the carries: ')}<Eq src={`${c1}+${c2}`} /> → <Eq src={`C_o = ${co}`} /></li>
      </ol>
    </div>
  )
}

/** দুটি ৪ বিটের সংখ্যা বসানোর ঘর */
function Pair({ a, b, set, lock }: { a: Bit[]; b: Bit[]; set: (a: Bit[], b: Bit[]) => void; lock?: boolean }) {
  const t = useT()
  const row = (n: string, x: Bit[], f: (y: Bit[]) => void) => <div className="bits" role="group" aria-label={n}><b>{n}</b>{x.map((v, i) => <button type="button" key={i} disabled={lock} className={`bitbox v${v}`} aria-label={t(`${n} এর ${x.length - 1 - i} নম্বর বিট, এখন ${v}`, `Bit ${x.length - 1 - i} of ${n}, now ${v}`)} onClick={() => f(x.map((y, j) => (j === i ? ((1 - y) as Bit) : y)))}>{v}</button>)}<span>= {toNum(x)}</span></div>
  return <div className="pair">{row('A', a, (x) => set(x, b))}{row('B', b, (x) => set(a, x))}</div>
}
const A0: Bit[] = [1, 0, 1, 1], B0: Bit[] = [0, 1, 1, 0]

/** খাতার মতো করে ঘর ধরে যোগ */
export function ColumnAdd() {
  const t = useT(), lang = useLang()
  const [[a, b], setAB] = useState<[Bit[], Bit[]]>([A0, B0])
  const [k, setK] = useState(0)
  const r = ripple(a, b), n = 4, i = k - 1, col = n - k
  const cell = (key: string, v: ReactNode, on: boolean, cls = '') => <td key={key} className={`${on ? 'hl' : ''} ${cls}`}>{v}</td>
  return (
    <div className="uni add">
      <Pair a={a} b={b} set={(x, y) => { setAB([x, y]); setK(0) }} />
      <div className="colw"><table className="col"><tbody>
        <tr className="cy"><th>{t('হাতে', 'carry')}</th>{Array.from({ length: n + 1 }, (_, j) => cell(`c${j}`, n - j <= k && n - j > 0 && r.c[n - j] ? 1 : '', k > 0 && k <= n && j === col + 1))}</tr>
        <tr><th>A</th>{cell('x', '', false)}{a.map((v, j) => cell(`a${j}`, v, k > 0 && k <= n && j === col))}</tr>
        <tr><th>B</th>{cell('p', '+', false)}{b.map((v, j) => cell(`b${j}`, v, k > 0 && k <= n && j === col))}</tr>
        <tr className="tot"><th>{t('যোগফল', 'sum')}</th>{cell('s', k > n ? r.c[n] || '' : '', k > n)}{r.s.map((v, j) => cell(`s${j}`, n - j <= k ? v : '', k <= n && j === col))}</tr>
      </tbody></table>
        <div><p className="why" aria-live="polite">{k === 0 ? t('ডান দিকের ঘর থেকে শুরু। বাটন চাপো।', 'Start from the right-hand column. Press the button.') : k > n ? <b>{t(`${toNum(a)} + ${toNum(b)} = ${toNum(a) + toNum(b)}, বাইনারিতে ${r.c[n] || ''}${r.s.join('')}।`, `${toNum(a)} + ${toNum(b)} = ${toNum(a) + toNum(b)}, in binary ${r.c[n] || ''}${r.s.join('')}.`)}</b>
          : <><b>{t(`ঘর ${num(k, lang)}:`, `Column ${k}:`)}</b> {a[col]} + {b[col]}{r.c[i] ? t(' + হাতের 1', ' + carried 1') : ''} = {a[col] + b[col] + r.c[i]}{t(`। নিচে ${r.s[col]}, হাতে ${r.c[k]}।`, `. Write ${r.s[col]}, carry ${r.c[k]}.`)}</>}</p>
          {k <= n ? <button type="button" className="btn" onClick={() => setK(k + 1)}>{k === n ? t('ফল দেখো', 'See the result') : t('পরের ঘর', 'Next column')}</button> : <button type="button" className="link" onClick={() => setK(0)}>{t('আবার', 'Again')}</button>}</div></div>
    </div>
  )
}

/** ৪ বিটের প্যারালাল অ্যাডার: ক্যারি ডান থেকে বামে যায় */
export function Parallel() {
  const t = useT()
  const [[a, b], setAB] = useState<[Bit[], Bit[]]>([A0, B0])
  const [run, setRun] = useState(0)
  const r = ripple(a, b), c = useClock(run, 3600), part = (x: number, z: number) => (c >= 1 ? 1 : Math.max(0, Math.min(1, (c - x) / (z - x))))
  // i = ডান থেকে ঘরের নম্বর
  const X = (i: number) => 408 - i * 122, seen = (i: number) => c >= 0.32 + i * 0.2
  return (
    <div className="uni add">
      <div className="toggles row"><Pair a={a} b={b} set={(x, y) => { setAB([x, y]); setRun(run + 1) }} /><button type="button" className="btn" onClick={() => setRun(run + 1)}>{t('যোগ চালাও', 'Run the addition')}</button></div>
      <div className="circuit"><svg viewBox="0 0 560 214" role="img" aria-label={t(`${toNum(a)} যোগ ${toNum(b)} সমান ${toNum(a) + toNum(b)}`, `${toNum(a)} plus ${toNum(b)} is ${toNum(a) + toNum(b)}`)}>
        {[0, 1, 2, 3].map((i) => { const x = X(i), t0 = 0.12 + i * 0.2, j = 3 - i, done = seen(i); return <g key={i}>
          <Wire d={`M${x + 22} 40V76`} v={a[j]} p={part(0, 0.1)} /><Wire d={`M${x + 62} 40V76`} v={b[j]} p={part(0, 0.1)} />
          <Wire d={i ? `M${x + 122} 106H${x + 84}` : `M526 106H${x + 84}`} v={r.c[i]} p={i ? part(t0 - 0.1, t0) : part(0, 0.1)} />
          <Wire d={`M${x + 42} 136V166`} v={r.s[j]} p={part(t0 + 0.1, t0 + 0.2)} />
          <rect x={x} y="76" width="84" height="60" rx="6" className="blk" /><text x={x + 42} y="112" className="blk-t">FA<tspan fontSize=".72em" dy=".3em">{i}</tspan></text>
          {[[22, a[j], `A_${i}`], [62, b[j], `B_${i}`]].map(([dx, v, n]) => <g key={n as string}><rect x={x + (dx as number) - 12} y="18" width="24" height="24" rx="5" className={`ival v${v}`} /><text x={x + (dx as number)} y="36" className="lab" textAnchor="middle">{v}</text><text x={x + (dx as number)} y="12" className="lab sm" textAnchor="middle"><Name n={n as string} /></text></g>)}
          <rect x={x + 30} y="166" width="24" height="24" rx="5" className={done ? `ival v${r.s[j]}` : 'ival'} /><text x={x + 42} y="184" className="lab" textAnchor="middle">{done ? r.s[j] : ''}</text><text x={x + 42} y="207" className="lab sm" textAnchor="middle"><Name n={`S_${i}`} /></text>
          {i > 0 && <text x={x + 103} y="98" className="lab sm" textAnchor="middle"><Name n={`C_${i}`} /></text>}</g> })}
        <Wire d={`M${X(3)} 106H28`} v={r.c[4]} p={part(0.84, 1)} /><rect x="4" y="94" width="24" height="24" rx="5" className={c >= 1 ? `ival v${r.c[4]}` : 'ival'} /><text x="16" y="112" className="lab" textAnchor="middle">{c >= 1 ? r.c[4] : ''}</text><text x="16" y="136" className="lab sm" textAnchor="middle"><Name n="C_4" /></text>
        <text x="540" y="111" className="lab" textAnchor="middle">0</text><text x="528" y="92" className="lab sm" textAnchor="middle"><Name n="C_0" /></text>
      </svg></div>
      <p className="why" aria-live="polite">{c < 1 ? t('সব বিট একসঙ্গে ঢুকেছে। ক্যারি ডান থেকে বামে এগোচ্ছে।', 'All the bits went in together. The carry is moving from right to left.') : <><b>{toNum(a)} + {toNum(b)} = {toNum(a) + toNum(b)}.</b> {t(`বাইনারিতে ${r.c[4]} ${r.s.join('')}।`, `In binary ${r.c[4]} ${r.s.join('')}.`)}{r.c[4] === 1 && t(' শেষ ক্যারি 1, কারণ ফল ৪ বিটে ধরে না।', ' The last carry is 1 because the result does not fit in 4 bits.')}</>}</p>
    </div>
  )
}

/** সিরিয়াল অ্যাডার: এক পালসে এক বিট */
export function SerialAdder() {
  const t = useT(), lang = useLang()
  const [[a, b], setAB] = useState<[Bit[], Bit[]]>([A0, B0])
  const [x, setX] = useState(() => serialStart(A0, B0))
  const [auto, setAuto] = useState(false)
  const [run, setRun] = useState(0)
  const c = useClock(run, 900)
  const now = serialNow(x), k = x.log.length, last = x.log.at(-1)
  const pulse = () => { setX(serialPulse(x)); setRun((r) => r + 1) }
  useEffect(() => { if (!auto) return; if (k >= 4) { setAuto(false); return } const id = setTimeout(pulse, 1500); return () => clearTimeout(id) }, [auto, k]) // eslint-disable-line
  const restart = (p: Bit[], q: Bit[]) => { setAB([p, q]); setX(serialStart(p, q)); setAuto(false); setRun(0) }
  const reg = (y: number, v: (Bit | null)[], n: string, x0: number, mark?: boolean) => <g>{v.map((z, i) => <g key={i}><rect x={x0 + i * 30} y={y} width="28" height="28" rx="4" className={z === null ? 'ival none' : `ival v${z}`} /><text x={x0 + i * 30 + 14} y={y + 20} className="lab" textAnchor="middle">{z ?? ''}</text></g>)}{mark && v[3] !== null && <rect x={x0 + 88} y={y - 2} width="32" height="32" rx="5" className="mark" />}<text x={x0 + 59} y={y - 8} className="lab sm" textAnchor="middle">{n}</text></g>
  const w = (d: string, v: Bit | undefined) => (v === undefined ? <path d={d} className="wire" /> : <Wire d={d} v={v} p={c >= 1 ? 1 : c} />)
  return (
    <div className="uni add">
      <div className="toggles row"><Pair a={a} b={b} set={restart} lock={auto} /><span className="two-b"><button type="button" className="btn" disabled={!now || auto} onClick={pulse}>{t(`ক্লক পালস (${num(k, lang)}/${num(4, lang)})`, `Clock pulse (${k}/4)`)}</button>
        {k < 4 ? <button type="button" className="link" disabled={auto} onClick={() => { if (reduced()) { let y = x; while (serialNow(y)) y = serialPulse(y); setX(y) } else setAuto(true) }}>{t('নিজে নিজে চলুক', 'Play all')}</button> : <button type="button" className="link" onClick={() => restart(a, b)}>{t('আবার শুরু', 'Start again')}</button>}</span></div>
      <div className="circuit"><svg viewBox="0 0 566 226" role="img" aria-label={t('সিরিয়াল অ্যাডারের বর্তনী', 'Serial adder circuit')}>
        {reg(26, x.a, t('A শিফট রেজিস্টার', 'A shift register'), 8, true)}{reg(92, x.b, t('B শিফট রেজিস্টার', 'B shift register'), 8, true)}{reg(48, x.s, t('যোগফলের রেজিস্টার', 'Sum register'), 424)}
        {w('M128 40H160V52H214', now?.a)}{w('M128 106H142V76H214', now?.b)}{w('M304 62H422', now?.s)}{w('M304 98H372V162H318', now?.co)}{w('M218 162H176V100H214', now ? now.ci : undefined)}
        <rect x="214" y="36" width="90" height="80" rx="6" className="blk" /><text x="259" y="74" className="blk-t">{t('ফুল', 'Full')}</text><text x="259" y="95" className="blk-t">{t('অ্যাডার', 'adder')}</text>
        <rect x="218" y="136" width="100" height="52" rx="5" className="habox" /><text x="268" y="157" className="lab sm" textAnchor="middle">{t('ক্যারি (D)', 'Carry (D)')}</text><text x="268" y="180" className="lab" textAnchor="middle">{x.c}</text>
        <text x="367" y="54" className="lab sm" textAnchor="middle">S{now ? ` = ${now.s}` : ''}</text><text x="406" y="134" className="lab sm" textAnchor="middle"><Name n="C_o" />{now ? ` = ${now.co}` : ''}</text><text x="142" y="140" className="lab sm" textAnchor="middle"><Name n="C_i" />{now ? ` = ${now.ci}` : ''}</text>
        <path d="M268 206V190M68 206V124M482 206V80M68 206H482" className="clk" /><text x="368" y="222" className="lab sm" textAnchor="middle">{t('সবার জন্য একই ক্লক', 'one clock for all')}</text>
      </svg></div>
      <div className="ttwo ser"><table className="tt tight"><thead><tr><th>{t('পালস', 'Pulse')}</th><th>A</th><th>B</th><th><Eq src="C_i" /></th><th>S</th><th><Eq src="C_o" /></th></tr></thead><tbody>{Array.from({ length: 4 }, (_, i) => { const l = x.log[i]; return <tr key={i} className={i === k - 1 ? 'now' : ''}><td>{num(i + 1, lang)}</td>{l ? [l.a, l.b, l.ci, l.s, l.co].map((v, j) => <td key={j} className={j > 2 ? 'o' : ''}>{v}</td>) : [0, 1, 2, 3, 4].map((j) => <td key={j}>·</td>)}</tr> })}</tbody></table>
        <p aria-live="polite">{k === 0 ? t('ডানের দুটি বিট ফুল অ্যাডারের মুখে। পালস দিলে ফল জমা হবে আর সব বিট এক ঘর ডানে সরবে।', 'The two right-hand bits face the full adder. A pulse stores the result and shifts every bit one place right.')
          : k < 4 ? t(`${last!.a} + ${last!.b} + ${last!.ci} = ${last!.a + last!.b + last!.ci}। S = ${last!.s} যোগফলে ঢুকল, ক্যারি ${last!.co} পরের পালসের জন্য জমা রইল।`, `${last!.a} + ${last!.b} + ${last!.ci} = ${last!.a + last!.b + last!.ci}. S = ${last!.s} went into the sum, and the carry ${last!.co} waits for the next pulse.`)
            : <><b>{toNum(a)} + {toNum(b)} = {toNum([x.c, ...(x.s as Bit[])])}.</b> {t(`যোগফল ${x.s.join('')}, শেষ ক্যারি ${x.c}। লেগেছে ৪টি পালস।`, `Sum ${x.s.join('')}, last carry ${x.c}. It took 4 pulses.`)}</>}</p></div>
    </div>
  )
}

/** একই যোগ, দুই পদ্ধতি: কত পালস, কত ফুল অ্যাডার */
const PAT: Bit[] = [1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0], QAT: Bit[] = [0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1]
export function Race() {
  const t = useT(), lang = useLang()
  const [n, setN] = useState<'4' | '8' | '16'>('8')
  const [k, setK] = useState(0)
  const [go, setGo] = useState(false)
  const N = +n, r = ripple(PAT.slice(0, N), QAT.slice(0, N))
  useEffect(() => { if (!go) return; if (k >= N) { setGo(false); return } const id = setTimeout(() => setK(k + 1), 420); return () => clearTimeout(id) }, [go, k, N])
  const strip = (done: number) => <div className="strip" style={{ gridTemplateColumns: `repeat(${N}, 1fr)` }}>{r.s.map((v, i) => { const ok = N - i <= done; return <i key={i} className={ok ? `v${v}` : ''}>{ok ? v : ''}</i> })}</div>
  const col = (h: string, done: number, p: number, fa: number) => <div><h4>{h}</h4>{strip(done)}<p>{t(`পালস: ${num(p, lang)}`, `Pulses: ${p}`)}, {t(`ফুল অ্যাডার: ${num(fa, lang)}টি`, `full adders: ${fa}`)} {done >= N && <b className="good">{t('শেষ', 'done')}</b>}</p></div>
  return (
    <div className="uni add">
      <div className="toggles row"><Tabs items={(['4', '8', '16'] as const).map((x) => [x, t(`${num(+x, lang)} বিট`, `${x} bits`)])} value={n} onChange={(x) => { setN(x); setK(0); setGo(false) }} /><button type="button" className="btn" disabled={go} onClick={() => { if (reduced()) { setK(N); return } setK(0); setGo(true) }}>{t('দুটি একসঙ্গে চালাও', 'Run both')}</button></div>
      <div className="race">{col(t('সিরিয়াল', 'Serial'), k, k, 1)}{col(t('প্যারালাল', 'Parallel'), k ? N : 0, k ? 1 : 0, N)}</div>
    </div>
  )
}

export function AdderLab() {
  const t = useT()
  return <Adder kinds={[['ha', t('হাফ', 'Half')], ['ha-nand', t('হাফ, NAND', 'Half, NAND')], ['ha-nor', t('হাফ, NOR', 'Half, NOR')], ['fa', t('ফুল', 'Full')], ['fa-nand', t('ফুল, NAND', 'Full, NAND')], ['fa-nor', t('ফুল, NOR', 'Full, NOR')]]} />
}
