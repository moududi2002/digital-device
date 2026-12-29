import { useEffect, useState } from 'react'
import { gateN, type Bit, type Op } from '../lib/logic'
import { num, useLang, useT } from '../lib/i18n'
import { Eq } from '../components/Fmt'
import { GateShape, reduced } from './parts'
import { Tabs, eqOf } from './GateSim'

const NAMES = ['A', 'B', 'C']

/** ০২ প্রতীক: ২ ও ৩ ইনপুটের রূপ পাশাপাশি, চলক ও সমীকরণসহ */
export function GateSymbols({ op }: { op: Op }) {
  const t = useT(), lang = useLang()
  const one = (n: number) => {
    const xs = NAMES.slice(0, n), ys = n === 1 ? [32] : n === 2 ? [15, 49] : [10, 32, 54], end = op === 'NOT' ? 2 : op === 'AND' || op === 'NAND' ? 1 : op[0] === 'X' ? -2 : 7
    return (
      <div key={n}><div className="gsym">
        <svg viewBox="-54 -6 142 76" role="img" aria-label={t(`${n} ইনপুটের ${op} গেটের প্রতীক`, `Symbol of a ${n}-input ${op} gate`)}>
          {xs.map((x, i) => <g key={x}><path d={`M-32 ${ys[i]}H${end}`} className="ln" /><text x="-43" y={ys[i] + 6} className="lab" textAnchor="middle">{x}</text></g>)}<GateShape op={op} /></svg>
        <Eq src={'Y = ' + eqOf(op, xs)} /></div>
        <small>{t(`${num(n, lang)} ইনপুট`, `${n} input${n > 1 ? 's' : ''}`)}</small></div>)
  }
  return <div className="gsyms">{(op === 'NOT' ? [1] : [2, 3]).map(one)}</div>
}

const PAT: Bit[][] = [[0, 0, 1, 1, 0, 1, 1, 0], [0, 1, 0, 1, 1, 1, 0, 0], [0, 0, 1, 0, 1, 1, 0, 1]]
/** ০৬ ডিজিটাল সিগন্যাল: 0 V ও 5 V এর ডিসি সংকেত, ইনপুট থেকে আউটপুট */
export function GateSignal({ op }: { op: Op }) {
  const t = useT()
  const [n, setN] = useState(op === 'NOT' ? 1 : 2)
  const [xs, setXs] = useState(PAT)
  const [at, setAt] = useState(3)
  const [play, setPlay] = useState(false)
  useEffect(() => { if (!play) return; const id = setTimeout(() => (at >= 7 ? setPlay(false) : setAt(at + 1)), 750); return () => clearTimeout(id) }, [play, at])
  const names = NAMES.slice(0, n), S = 8, W = 40, X0 = 52, RH = 40, H = (n + 1) * RH + 6
  const y = Array.from({ length: S }, (_, i) => gateN(op, names.map((_, k) => xs[k][i])))
  const flip = (k: number, i: number) => { setPlay(false); setAt(i); setXs(xs.map((r, a) => (a === k ? r.map((b, j) => (j === i ? ((1 - b) as Bit) : b)) : r))) }
  const path = (v: Bit[], b: number) => v.map((x, i) => `${i ? '' : `M${X0} ${b - x * 26}`}V${b - x * 26}H${X0 + (i + 1) * W}`).join('')
  const row = (name: string, v: Bit[], r: number, k?: number) => {
    const b = (r + 1) * RH - 8
    return (
      <g key={name}><text x="10" y={b - 8} className="wl" textAnchor="middle">{name}</text><text x="47" y={b - 21} className="wt" textAnchor="end">5 V</text><text x="47" y={b + 4} className="wt" textAnchor="end">0 V</text>
        <path d={`M${X0} ${b}H${X0 + S * W}M${X0} ${b - 26}H${X0 + S * W}`} className="edge" />
        <path d={path(v, b)} className={`wv ${k === undefined ? 'q' : 'cp'}`} />
        {v.map((x, i) => <text key={i} x={X0 + (i + 0.5) * W} y={b - 8} textAnchor="middle" className={i === at ? 'wn on' : 'wn'}>{x}</text>)}
        {k !== undefined && v.map((x, i) => <rect key={i} x={X0 + i * W} y={b - 31} width={W} height="37" className="hit" role="button" tabIndex={0} aria-label={t(`${name}, ${i + 1} নম্বর সময়ে ${x}, বদলাও`, `${name} at time ${i + 1} is ${x}, change it`)} onClick={() => flip(k, i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(k, i) } }} />)}</g>)
  }
  return (
    <div className="gsig">
      <svg className="waves" viewBox={`0 0 ${X0 + S * W + 4} ${H}`} role="group" aria-label={t(`${op} গেটের ডিজিটাল সংকেত`, `Digital signals of the ${op} gate`)}>
        <rect x={X0 + at * W} y="0" width={W} height={H} className="now" />{names.map((x, k) => row(x, xs[k], k, k))}{row('Y', y, n)}</svg>
      <div className="gsig-b"><button type="button" className="btn" onClick={() => { if (play) { setPlay(false); return } if (reduced()) { setAt((at + 1) % 8); return } setAt(0); setPlay(true) }}>{play ? t('থামাও', 'Stop') : t('চালাও', 'Play')}</button>
        {op !== 'NOT' && <Tabs items={[['2', t('২ ইনপুট', '2 inputs')], ['3', t('৩ ইনপুট', '3 inputs')]]} value={String(n)} onChange={(v) => setN(+v)} />}
        <span aria-live="polite"><Eq src={`Y = ${eqOf(op, names.map((_, k) => xs[k][at]))} = ${y[at]}`} /></span></div>
    </div>
  )
}

/** পরীক্ষাগার: গেট বেছে তরঙ্গ দেখো */
export function SignalPicker() {
  const ops: Op[] = ['OR', 'AND', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR'], [op, setOp] = useState<Op>('OR')
  return <><Tabs items={ops.map((o) => [o, o])} value={op} onChange={setOp} /><GateSignal key={op} op={op} /></>
}
