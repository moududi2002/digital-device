import { useState } from 'react'
import { combinations, gate, gateN, type Bit, type Op } from '../lib/logic'
import { useT, type Tx } from '../lib/i18n'
import { Eq } from '../components/Fmt'
import { GateShape, Lamp, Toggle, Wire, useClock } from './parts'

const SIGN: Record<Op, string> = { AND: '.', NAND: '.', OR: '+', NOR: '+', XOR: '⊕', XNOR: '⊕', NOT: '' }
/** গেটের সমীকরণ; xs হলো ইনপুটের নাম বা মান */
export function eqOf(op: Op, xs: (string | Bit)[]) {
  if (op === 'NOT') return `${xs[0]}'`
  const e = xs.join(SIGN[op])
  return op === 'NAND' || op === 'NOR' || op === 'XNOR' ? `(${e})'` : e
}

function why(op: Op, xs: Bit[]): Tx {
  const y = gateN(op, xs), ones = xs.filter(Boolean).length, zeros = xs.length - ones
  if (op === 'NOT') return [`ইনপুট ${xs[0]}, NOT গেট মানটি উল্টে দেয়, তাই আউটপুট ${y}।`, `The input is ${xs[0]}. A NOT gate flips it, so the output is ${y}.`]
  if (op === 'XOR' || op === 'XNOR') {
    if (xs.length === 2) {
      const same = xs[0] === xs[1]
      return op === 'XOR' ? (same ? ['দুই ইনপুট সমান, তাই XOR গেটের আউটপুট 0।', 'The inputs are equal, so the XOR gate gives 0.'] : ['দুই ইনপুট আলাদা, তাই XOR গেটের আউটপুট 1।', 'The inputs differ, so the XOR gate gives 1.'])
        : (same ? ['দুই ইনপুট সমান, তাই XNOR গেটের আউটপুট 1।', 'The inputs are equal, so the XNOR gate gives 1.'] : ['দুই ইনপুট আলাদা, তাই XNOR গেটের আউটপুট 0।', 'The inputs differ, so the XNOR gate gives 0.'])
    }
    const odd = ones % 2 === 1
    return [`1 আছে ${ones}টি, সংখ্যাটি ${odd ? 'বিজোড়' : 'জোড়'}। তাই ${op} এর আউটপুট ${y}।`, `There ${ones === 1 ? 'is' : 'are'} ${ones} input${ones === 1 ? '' : 's'} at 1, an ${odd ? 'odd' : 'even'} number, so ${op} gives ${y}.`]
  }
  const and = op === 'AND' || op === 'NAND', inv = op === 'NAND' || op === 'NOR', base = and ? 'AND' : 'OR', b = inv ? 1 - y : y
  const head: Tx = and ? (zeros ? ['অন্তত একটি ইনপুট 0', 'At least one input is 0'] : ['সব ইনপুট 1', 'Every input is 1']) : ones ? ['অন্তত একটি ইনপুট 1', 'At least one input is 1'] : ['সব ইনপুট 0', 'Every input is 0']
  return inv ? [`${head[0]}, তাই ${base} এর ফল ${b}। শেষে উল্টে গিয়ে ${op} এর আউটপুট ${y}।`, `${head[1]}, so the ${base} part is ${b}. It is then inverted, and ${op} gives ${y}.`]
    : [`${head[0]}, তাই ${op} গেটের আউটপুট ${y}।`, `${head[1]}, so the ${op} gate gives ${y}.`]
}

export function GateSim({ op, three = false }: { op: Op; /** ২ ও ৩ ইনপুটের মধ্যে বেছে নেওয়া যাবে */ three?: boolean }) {
  const t = useT()
  const [xs, set] = useState<Bit[]>(op === 'NOT' ? [1] : [1, 0])
  const [run, setRun] = useState(0)
  const c = useClock(run, 1500)
  const n = xs.length, names = ['A', 'B', 'C'].slice(0, n), y = gateN(op, xs)
  const change = (v: Bit[]) => { set(v); setRun((r) => r + 1) }
  const inP = Math.min(1, c / 0.45), outP = c >= 1 ? 1 : c <= 0.55 ? 0 : (c - 0.55) / 0.45
  const from = n === 1 ? [62] : n === 2 ? [40, 84] : [30, 62, 94], pin = n === 1 ? [62] : n === 2 ? [46, 78] : [42, 62, 82]
  return (
    <div className="gatesim">
      {three && <div className="g-in"><Tabs items={[['2', t('২ ইনপুট', '2 inputs')], ['3', t('৩ ইনপুট', '3 inputs')]]} value={String(n)} onChange={(v) => { set(v === '2' ? xs.slice(0, 2) : [...xs, 0].slice(0, 3) as Bit[]); setRun(0) }} /></div>}
      <div className="gatesim-c">
        <div className="toggles">{names.map((l, i) => <Toggle key={l} label={l} value={xs[i]} onChange={(v) => change(xs.map((x, k) => (k === i ? v : x)))} />)}</div>
        <svg viewBox="0 6 300 122" role="img" aria-label={`${op}: ${eqOf(op, xs)} = ${y}`}>
          {names.map((l, i) => <g key={l}><Wire d={`M20 ${from[i]}H50V${pin[i]}H${n === 1 ? 92 : 97}`} v={xs[i]} p={inP} /><text x="3" y={from[i] + 6} className="lab">{l}</text></g>)}
          <Wire d="M176 62H240" v={y} p={outP} />
          <g transform="translate(90 30)" className={c > 0.4 && c < 0.62 ? 'busy' : ''}><GateShape op={op} /></g>
          <text x="104" y="122" className="lab">{op}</text>
          <Lamp x={262} y={62} on={y === 1 && outP === 1} label={outP === 1 ? `Y = ${y}` : 'Y'} />
        </svg>
      </div>
      <table className={n === 3 ? 'tt tight' : 'tt'}>
        <thead><tr>{names.map((l) => <th key={l}>{l}</th>)}<th className="o"><Eq src={'Y = ' + eqOf(op, names)} /></th></tr></thead>
        <tbody>{combinations(n).map((r) => <tr key={r.join('')} className={r.join() === xs.join() ? 'now' : ''} onClick={() => change(r)}>{r.map((x, i) => <td key={i}>{x}</td>)}<td className="o">{gateN(op, r)}</td></tr>)}</tbody>
      </table>
      <p className="why" aria-live="polite"><Eq src={`Y = ${eqOf(op, xs)} = ${y}`} /> {t(why(op, xs))}</p>
    </div>
  )
}

/**
 * সুইচ দিয়ে তৈরি বৈদ্যুতিক বর্তনী। শ্রেণি = AND, সমান্তরাল = OR।
 * NOT, NAND, NOR এ সুইচ বাতির পাশ কাটিয়ে পথ দেয়; XOR, XNOR এ দুটি দ্বিমুখী (সিঁড়ির) সুইচ।
 */
export function SwitchLamp({ op }: { op: Op }) {
  const t = useT()
  const [a, setA] = useState<Bit>(0)
  const [b, setB] = useState<Bit>(0)
  const y = gate(op, a, b), fa = () => setA((1 - a) as Bit), fb = () => setB((1 - b) as Bit)
  const Sw = ({ x, yy, v, n, flip }: { x: number; yy: number; v: Bit; n: string; flip: () => void }) => (
    <g transform={`translate(${x} ${yy})`} className="sw" onClick={flip}>
      <rect x="-8" y="-34" width="76" height="52" fill="transparent" />
      <line x1="0" y1="0" x2="54" y2="0" style={{ transform: `rotate(${v ? 0 : -28}deg)` }} />
      <circle r="4" /><circle cx="58" r="4" /><text x="29" y="24">{n}</text>
    </g>
  )
  /** খাড়া সুইচ, বাতির পাশের পথে */
  const Down = ({ x, yy, v, n, flip }: { x: number; yy: number; v: Bit; n: string; flip: () => void }) => <>
    <g transform={`translate(${x} ${yy}) rotate(90)`} className="sw" onClick={flip}>
      <rect x="-8" y="-34" width="76" height="60" fill="transparent" /><line x1="0" y1="0" x2="54" y2="0" style={{ transform: `rotate(${v ? 0 : -28}deg)` }} /><circle r="4" /><circle cx="58" r="4" /></g>
    <text x={x - 24} y={yy + 34} className="lab">{n}</text></>
  /** দ্বিমুখী সুইচ: 1 হলে উপরের, 0 হলে নিচের পথে */
  const Two = ({ x, dir, v, n, flip }: { x: number; dir: 1 | -1; v: Bit; n: string; flip: () => void }) => (
    <g transform={`translate(${x} 70)`} className="sw" onClick={flip}>
      <rect x={dir > 0 ? -10 : -72} y="-40" width="82" height="90" fill="transparent" />
      <line x1="0" y1="0" x2={dir * 60} y2="0" style={{ transform: `rotate(${(v ? -1 : 1) * dir * 23}deg)` }} />
      <circle r="4" /><circle cx={dir * 58} cy="-25" r="4" /><circle cx={dir * 58} cy="25" r="4" />
      <text x={dir * -2} y="26">{n}</text><text x={dir * 44} y="-28" className="sm">1</text><text x={dir * 44} y="42" className="sm">0</text></g>
  )
  const cls = (v: Bit | boolean) => `wire-v v${+v}`
  const R = <><path className="wire-v v1" d="M40 78V40H90L95 30L105 50L115 30L125 50L135 30L140 40H200" /><text x="115" y="22" className="lab">R</text></>
  const H = op === 'NAND' ? 214 : 170
  return (
    <div className="switchlamp">
      <svg viewBox={op[0] === 'X' ? '0 26 420 134' : `0 0 420 ${H}`} role="img" aria-label={`A=${a}${op === 'NOT' ? '' : `, B=${b}`}, Y=${y}`}>
        <g className="batt"><line x1="24" y1="78" x2="56" y2="78" /><line x1="32" y1="90" x2="48" y2="90" /><text x="66" y="89">5 V</text></g>
        {op === 'AND' && <>
          <path className={cls(y)} d="M40 78V40H110M168 40H220M278 40H350V72M350 108V150H40V90" />
          <Sw x={110} yy={40} v={a} n="A" flip={fa} /><Sw x={220} yy={40} v={b} n="B" flip={fb} />
        </>}
        {op === 'OR' && <>
          <path className={cls(y)} d="M40 78V56H130M268 56H350V72M350 108V150H40V90" />
          <path className={cls(a)} d="M130 56V32H170M228 32H268V56" /><path className={cls(b)} d="M130 56V92H170M228 92H268V56" />
          <Sw x={170} yy={32} v={a} n="A" flip={fa} /><Sw x={170} yy={92} v={b} n="B" flip={fb} />
        </>}
        {op === 'NOT' && <>{R}<path className="wire-v v1" d="M200 40H230M230 150H40V90" />
          <path className={cls(y)} d="M230 40H350V72M350 108V150H230" /><path className={cls(a)} d="M230 40V56M230 114V150" /><Down x={230} yy={56} v={a} n="A" flip={fa} /></>}
        {op === 'NAND' && <>{R}<path className="wire-v v1" d="M200 40H230M230 198H40V90" />
          <path className={cls(y)} d="M230 40H350V72M350 108V198H230" /><path className={cls(a && b)} d="M230 40V52M230 110V128M230 186V198" /><Down x={230} yy={52} v={a} n="A" flip={fa} /><Down x={230} yy={128} v={b} n="B" flip={fb} /></>}
        {op === 'NOR' && <>{R}<path className="wire-v v1" d="M200 150H40V90" />
          <path className={cls(b || y)} d="M200 40H280M280 150H200" /><path className={cls(y)} d="M280 40H350V72M350 108V150H280" />
          <path className={cls(a)} d="M200 40V56M200 114V150" /><path className={cls(b)} d="M280 40V56M280 114V150" /><Down x={200} yy={56} v={a} n="A" flip={fa} /><Down x={280} yy={56} v={b} n="B" flip={fb} /></>}
        {(op === 'XOR' || op === 'XNOR') && <>
          <path className={cls(y)} d="M40 78V70H106M290 70H350V72M350 108V150H40V90" />
          {/* উপরের ও নিচের দুই পথ: XOR এ আড়াআড়ি, XNOR এ সোজা */}
          <path className={cls(0)} d={op === 'XOR' ? 'M164 45L232 95M164 95L232 45' : 'M164 45H232M164 95H232'} />
          {y === 1 && <path className={cls(1)} d={`M164 ${a ? 45 : 95}L232 ${b ? 45 : 95}`} />}
          <Two x={106} dir={1} v={a} n="A" flip={fa} /><Two x={290} dir={-1} v={b} n="B" flip={fb} />
        </>}
        <Lamp x={350} y={90} on={y === 1} />
        <text x="388" y="95" className="lab">Y</text>
      </svg>
      <div className="toggles row">
        <Toggle label={t('সুইচ A', 'Switch A')} value={a} onChange={setA} />
        {op !== 'NOT' && <Toggle label={t('সুইচ B', 'Switch B')} value={b} onChange={setB} />}
        <span className={y ? 'read v1' : 'read'}>{y ? t('বাতি জ্বলছে, Y = 1', 'Lamp on, Y = 1') : t('বাতি নিভে আছে, Y = 0', 'Lamp off, Y = 0')}</span>
      </div>
    </div>
  )
}

/** পরীক্ষাগারে তিনটি গেট একসঙ্গে দেখার জন্য */
export function GatePicker({ ops }: { ops: Op[] }) {
  const [op, setOp] = useState(ops[0])
  return <><Tabs items={ops.map((o) => [o, o])} value={op} onChange={setOp} /><GateSim key={op} op={op} three={op !== 'NOT'} /></>
}
export function SwitchPicker() {
  const ops: Op[] = ['OR', 'AND', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR'], [op, setOp] = useState<Op>('OR')
  return <><Tabs items={ops.map((o) => [o, o])} value={op} onChange={setOp} /><SwitchLamp key={op} op={op} /></>
}
export function Tabs<T extends string>({ items, value, onChange }: { items: [T, string][]; value: T; onChange: (v: T) => void }) {
  return <div className="tabs">{items.map(([k, l]) => <button type="button" key={k} aria-pressed={k === value} onClick={() => onChange(k)}>{l}</button>)}</div>
}
