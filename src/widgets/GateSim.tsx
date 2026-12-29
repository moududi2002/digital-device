import { useState } from 'react'
import { combinations, gate, type Bit, type Op } from '../lib/logic'
import { useT, type Tx } from '../lib/i18n'
import { Eq } from '../components/Fmt'
import { GateShape, Lamp, Toggle, Wire, useClock } from './parts'

export const EQ: Record<Op, string> = { AND: 'Y = A.B', OR: 'Y = A+B', NOT: "Y = A'", NAND: "Y = (A.B)'", NOR: "Y = (A+B)'", XOR: 'Y = A⊕B', XNOR: "Y = (A⊕B)'" }
const WITH = (op: Op, a: Bit, b: Bit) => EQ[op].replace('A', String(a)).replace('B', String(b)) + ' = ' + gate(op, a, b)

function why(op: Op, a: Bit, b: Bit): Tx {
  if (op === 'NOT') return a ? ['ইনপুট 1, NOT গেট মানটি উল্টে দেয়, তাই আউটপুট 0।', 'The input is 1. A NOT gate flips it, so the output is 0.'] : ['ইনপুট 0, NOT গেট মানটি উল্টে দেয়, তাই আউটপুট 1।', 'The input is 0. A NOT gate flips it, so the output is 1.']
  const zero = a === 0 && b === 0, all = a === 1 && b === 1
  const only: [string, string] = a ? ['B', 'A'] : ['A', 'B'] // [শূন্যটি, একটি]
  if (op === 'AND') return all ? ['সব ইনপুট 1, তাই AND গেটের আউটপুট 1।', 'Every input is 1, so the AND gate gives 1.']
    : zero ? ['দুটি ইনপুটই 0। AND গেটে সব ইনপুট 1 না হলে আউটপুট 0।', 'Both inputs are 0. An AND gate gives 0 unless every input is 1.']
      : [`${only[0]} এর মান 0। একটি ইনপুট 0 হলেই AND গেটের আউটপুট 0।`, `${only[0]} is 0. A single 0 is enough to make an AND gate give 0.`]
  if (op === 'OR') return zero ? ['কোনো ইনপুটই 1 নয়, তাই OR গেটের আউটপুট 0।', 'No input is 1, so the OR gate gives 0.']
    : all ? ['দুটি ইনপুটই 1। OR গেটে অন্তত একটি 1 থাকলেই আউটপুট 1।', 'Both inputs are 1. An OR gate gives 1 when at least one input is 1.']
      : [`${only[1]} এর মান 1। একটি ইনপুট 1 হলেই OR গেটের আউটপুট 1।`, `${only[1]} is 1. A single 1 is enough to make an OR gate give 1.`]
  const y = gate(op, a, b)
  return [`এই ইনপুটে ${op} গেটের আউটপুট ${y}।`, `For these inputs the ${op} gate gives ${y}.`]
}

export function GateSim({ op }: { op: Op }) {
  const t = useT()
  const one = op === 'NOT'
  const [[a, b], set] = useState<[Bit, Bit]>([1, 0])
  const [run, setRun] = useState(0)
  const c = useClock(run, 1500)
  const y = gate(op, a, b)
  const change = (n: [Bit, Bit]) => { set(n); setRun((r) => r + 1) }
  const inP = Math.min(1, c / 0.45), outP = c >= 1 ? 1 : c <= 0.55 ? 0 : (c - 0.55) / 0.45
  const rows = combinations(one ? 1 : 2)
  return (
    <div className="gatesim">
      <div className="gatesim-c">
        <div className="toggles">
          <Toggle label="A" value={a} onChange={(v) => change([v, b])} />
          {!one && <Toggle label="B" value={b} onChange={(v) => change([a, v])} />}
        </div>
        <svg viewBox="0 6 300 122" role="img" aria-label={`${op}: ${WITH(op, a, b)}`}>
          <Wire d={one ? 'M20 62H92' : 'M20 40H50V46H94'} v={a} p={inP} />
          {!one && <Wire d="M20 84H50V78H94" v={b} p={inP} />}
          <Wire d="M176 62H240" v={y} p={outP} />
          <g transform="translate(90 30)" className={c > 0.4 && c < 0.62 ? 'busy' : ''}><GateShape op={op} /></g>
          <text x="3" y={one ? 68 : 46} className="lab">A</text>{!one && <text x="3" y="90" className="lab">B</text>}
          <text x="104" y="122" className="lab">{op}</text>
          <Lamp x={262} y={62} on={y === 1 && outP === 1} label={outP === 1 ? `Y = ${y}` : 'Y'} />
        </svg>
      </div>
      <table className="tt">
        <thead><tr><th>A</th>{!one && <th>B</th>}<th className="o"><Eq src={EQ[op]} /></th></tr></thead>
        <tbody>{rows.map((r) => {
          const now = r[0] === a && (one || r[1] === b)
          return <tr key={r.join('')} className={now ? 'now' : ''} onClick={() => change([r[0], one ? b : r[1]])}>{r.map((x, i) => <td key={i}>{x}</td>)}<td className="o">{gate(op, r[0], r[1])}</td></tr>
        })}</tbody>
      </table>
      <p className="why" aria-live="polite"><Eq src={WITH(op, a, b)} /> {t(why(op, a, b))}</p>
    </div>
  )
}

/** সুইচ দিয়ে তৈরি বৈদ্যুতিক বর্তনী: series = AND, parallel = OR, bypass = NOT */
export function SwitchLamp({ op }: { op: 'AND' | 'OR' | 'NOT' }) {
  const t = useT()
  const [a, setA] = useState<Bit>(0)
  const [b, setB] = useState<Bit>(0)
  const y = gate(op, a, b)
  const Sw = ({ x, yy, v, n, flip }: { x: number; yy: number; v: Bit; n: string; flip: () => void }) => (
    <g transform={`translate(${x} ${yy})`} className="sw" onClick={flip}>
      <rect x="-8" y="-34" width="76" height="52" fill="transparent" />
      <line x1="0" y1="0" x2="54" y2="0" style={{ transform: `rotate(${v ? 0 : -28}deg)` }} />
      <circle r="4" /><circle cx="58" r="4" /><text x="29" y="24">{n}</text>
    </g>
  )
  const cls = (v: Bit) => `wire-v v${v}`
  return (
    <div className="switchlamp">
      <svg viewBox="0 0 420 170" role="img" aria-label={`A=${a}${op === 'NOT' ? '' : `, B=${b}`}, Y=${y}`}>
        <g className="batt"><line x1="24" y1="78" x2="56" y2="78" /><line x1="32" y1="90" x2="48" y2="90" /><text x="66" y="89">5 V</text></g>
        {op === 'AND' && <>
          <path className={cls(y)} d="M40 78V40H110M168 40H220M278 40H350V72M350 108V150H40V90" />
          <Sw x={110} yy={40} v={a} n="A" flip={() => setA((1 - a) as Bit)} /><Sw x={220} yy={40} v={b} n="B" flip={() => setB((1 - b) as Bit)} />
        </>}
        {op === 'OR' && <>
          <path className={cls(y)} d="M40 78V56H130M268 56H350V72M350 108V150H40V90" />
          <path className={cls(a)} d="M130 56V32H170M228 32H268V56" /><path className={cls(b)} d="M130 56V92H170M228 92H268V56" />
          <Sw x={170} yy={32} v={a} n="A" flip={() => setA((1 - a) as Bit)} /><Sw x={170} yy={92} v={b} n="B" flip={() => setB((1 - b) as Bit)} />
        </>}
        {op === 'NOT' && <>
          <path className="wire-v v1" d="M40 78V40H90L95 30L105 50L115 30L125 50L135 30L140 40H230" />
          <path className={cls(y)} d="M230 40H350V72M350 108V150H230" /><path className={cls(a)} d="M230 40V56M230 114V150" /><path className="wire-v v1" d="M230 150H40V90" />
          <g transform="translate(230 56) rotate(90)" className="sw" onClick={() => setA((1 - a) as Bit)}>
            <rect x="-8" y="-34" width="76" height="60" fill="transparent" /><line x1="0" y1="0" x2="54" y2="0" style={{ transform: `rotate(${a ? 0 : -28}deg)` }} /><circle r="4" /><circle cx="58" r="4" /></g>
          <text x="206" y="90" className="lab">A</text><text x="115" y="22" className="lab">R</text>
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
  return <><Tabs items={ops.map((o) => [o, o])} value={op} onChange={setOp} /><GateSim key={op} op={op} /></>
}
export function SwitchPicker() {
  const t = useT()
  const [op, setOp] = useState<'AND' | 'OR' | 'NOT'>('AND')
  return <><Tabs items={[['AND', t('শ্রেণি (AND)', 'Series (AND)')], ['OR', t('সমান্তরাল (OR)', 'Parallel (OR)')], ['NOT', t('উল্টানো (NOT)', 'Inverting (NOT)')]]} value={op} onChange={setOp} /><SwitchLamp key={op} op={op} /></>
}
export function Tabs<T extends string>({ items, value, onChange }: { items: [T, string][]; value: T; onChange: (v: T) => void }) {
  return <div className="tabs">{items.map(([k, l]) => <button type="button" key={k} aria-pressed={k === value} onClick={() => onChange(k)}>{l}</button>)}</div>
}
