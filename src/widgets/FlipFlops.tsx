import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import { combinations, toEnv, type Bit } from '../lib/logic'
import { latch, next, PINS, rest, trace, type FF, type Frame, type In, type V } from '../lib/flipflop'
import { num, useLang, useT, type Tx } from '../lib/i18n'
import { Eq } from '../components/Fmt'
import { GateShape, Toggle, Wire, reduced } from './parts'
import { Tabs } from './GateSim'

const show = (v: V) => (v === null ? '?' : v)
const T4: FF[] = ['SR', 'D', 'JK', 'T']
const L = ({ d, v }: { d: string; v: V }) => (v === null ? <path d={d} className="wire nil" /> : <Wire d={d} v={v} />)
const Dot = ({ x, y, v }: { x: number; y: number; v: V }) => <circle cx={x} cy={y} r="4" className={v === null ? 'dot' : `dot v${v}`} />
const QLabel = ({ x, y, bar }: { x: number; y: number; bar?: boolean }) => <g><text x={x} y={y + 6} className="lab" textAnchor="middle">Q</text>{bar && <path d={`M${x - 6} ${y - 10}H${x + 6}`} className="obar" />}</g>
const Bub = ({ x, y, v }: { x: number; y: number; v: V }) => <g><circle cx={x} cy={y} r="13" className={v === null ? 'bub' : `bub v${v}`} /><text x={x} y={y + 6} className="lab" textAnchor="middle">{show(v)}</text></g>

/** আড়াআড়ি জোড়া দুটি গেট: একটির আউটপুট অন্যটির ইনপুট */
function Cross({ op, q, qn, no }: { op: 'NAND' | 'NOR'; q: V; qn: V; no?: [string, string] }) {
  return <>
    <L d="M382 75V104L286 146V162H306" v={q} /><L d="M382 175V146L286 104V88H306" v={qn} />
    <L d="M368 75H436" v={q} /><L d="M368 175H436" v={qn} /><Dot x={382} y={75} v={q} /><Dot x={382} y={175} v={qn} />
    {[75, 175].map((y, i) => <g key={y} transform={`translate(300 ${y - 25.6}) scale(.8)`}><GateShape op={op} />{no && <text x="30" y="41" className="gno">{no[i]}</text>}</g>)}
    <QLabel x={449} y={75} /><QLabel x={449} y={175} bar /><Bub x={478} y={75} v={q} /><Bub x={478} y={175} v={qn} />
  </>
}

/** চারটি NAND দিয়ে ক্লকসহ ফ্লিপ-ফ্লপ */
function FFCircuit({ type, x, f }: { type: FF; x: In; f: Frame }) {
  const t = useT(), fb = type === 'JK' || type === 'T', cy = fb ? [78.8, 171.2] : [74.8, 175.2]
  const lab = (n: string, y: number) => <text x="26" y={y + 6} className="lab" textAnchor="middle">{n}</text>
  return (
    <div className="circuit"><svg viewBox="8 2 488 246" role="img" aria-label={t(`${type} ফ্লিপ-ফ্লপের বর্তনী, Q = ${show(f.q)}`, `${type} flip-flop circuit, Q = ${show(f.q)}`)}>
      {fb && <><L d="M420 175V14H148V45.2H166" v={f.qn} /><L d="M405 75V238H148V204.8H166" v={f.q} /><Dot x={420} y={175} v={f.qn} /><Dot x={405} y={75} v={f.q} /></>}
      <L d={`M44 125H128V${cy[0]}H166`} v={f.cp} /><L d={`M128 125V${cy[1]}H166`} v={f.cp} /><Dot x={128} y={125} v={f.cp} />{lab('CP', 125)}
      {type === 'SR' && <><L d="M44 49.2H166" v={x.S} /><L d="M44 200.8H166" v={x.R} />{lab('S', 49.2)}{lab('R', 200.8)}</>}
      {type === 'JK' && <><L d="M44 62H166" v={x.J} /><L d="M44 188H166" v={x.K} />{lab('J', 62)}{lab('K', 188)}</>}
      {type === 'D' && <><L d="M70 49.2V200.8H84" v={x.D} /><L d="M44 49.2H166" v={x.D} /><Dot x={70} y={49.2} v={x.D} /><L d="M124 200.8H166" v={(1 - x.D) as Bit} /><g transform="translate(82 184.8) scale(.5)"><GateShape op="NOT" /></g>{lab('D', 49.2)}</>}
      {type === 'T' && <><L d="M70 62V188H166" v={x.T} /><L d="M44 62H166" v={x.T} /><Dot x={70} y={62} v={x.T} />{lab('T', 62)}</>}
      <L d="M232 62H302" v={f.a} /><L d="M232 188H302" v={f.b} />
      {[62, 188].map((y, i) => <g key={y} transform={`translate(165 ${y - 25.6}) scale(.8)`}><GateShape op="NAND" /><text x="30" y="41" className="gno">G{i + 1}</text></g>)}
      <Cross op="NAND" q={f.q} qn={f.qn} no={['G3', 'G4']} />
    </svg></div>
  )
}

export const ACT = { hold: ['ধরে রাখা', 'hold'], set: ['সেট', 'set'], reset: ['রিসেট', 'reset'], toggle: ['টগল', 'toggle'], bad: ['অনির্ধারিত', 'undefined'] } satisfies Record<string, Tx>
export const action = (type: FF, x: In): keyof typeof ACT => {
  if (type === 'D') return x.D ? 'set' : 'reset'
  if (type === 'T') return x.T ? 'toggle' : 'hold'
  const [s, r] = type === 'SR' ? [x.S, x.R] : [x.J, x.K]
  return s && r ? (type === 'SR' ? 'bad' : 'toggle') : s ? 'set' : r ? 'reset' : 'hold'
}
const result = (type: FF, x: In): ReactNode => { const a = action(type, x); return a === 'hold' ? <>Q</> : a === 'toggle' ? <Eq src="Q'" /> : a === 'bad' ? '?' : a === 'set' ? 1 : 0 }

/** সময়চিত্র: প্রতি ঘরে একটি পালস */
function Waves({ type, hist }: { type: FF; hist: { x: In; from: V; to: V }[] }) {
  const t = useT(), W = 42, X0 = 30, N = 6, h = hist.slice(-N), rows = ['CP', ...PINS[type], 'Q'], RH = 27
  const path = (pts: [number, V][], y: number) => pts.map(([x, v], i) => `${i ? `L${x} ${y - (pts[i - 1][1] ?? 0.5) * 15}L` : 'M'}${x} ${y - (v ?? 0.5) * 15}`).join('')
  return (
    <svg className="waves" viewBox={`0 0 ${X0 + N * W + 4} ${rows.length * RH + 6}`} role="img" aria-label={t('সময়চিত্র', 'Timing diagram')}>
      {h.map((_, i) => <path key={i} d={`M${X0 + i * W + 14} 4V${rows.length * RH + 2}`} className="edge" />)}
      {rows.map((n, r) => {
        const y = (r + 1) * RH - 4, pts: [number, V][] = []
        h.forEach((s, i) => { const x = X0 + i * W; if (n === 'CP') pts.push([x, 0], [x + 14, 1], [x + 28, 0]); else if (n === 'Q') { if (!i) pts.push([x, s.from]); pts.push([x + 14, s.to]) } else pts.push([x, s.x[n]]) })
        const end: V = pts.length ? pts.at(-1)![1] : 0
        return <g key={n}><text x="14" y={y - 1} textAnchor="middle" className="wl">{n}</text>{pts.length > 0 && <path d={path([...pts, [X0 + h.length * W, end]], y)} className={`wv ${n === 'Q' ? 'q' : n === 'CP' ? 'cp' : ''}`} />}
          {n === 'Q' && h.map((s, i) => <text key={i} x={X0 + i * W + 28} y={y - (s.to === null ? 11 : 3)} textAnchor="middle" className="wn">{show(s.to)}</text>)}</g>
      })}
      {!h.length && <text x={X0 + 4} y={RH * 1.8} className="wn0">{t('পালস দিলে এখানে সময়চিত্র আঁকা হবে।', 'Pulses will be drawn here.')}</text>}
    </svg>
  )
}

const START: Record<FF, In> = { SR: { S: 1, R: 0 }, D: { D: 1 }, JK: { J: 1, K: 1 }, T: { T: 1 } }
export function FlipFlop({ type }: { type: FF }) {
  const t = useT(), lang = useLang()
  const [x, setX] = useState<In>(START[type])
  const [q, setQ] = useState<V>(0)
  const [play, setPlay] = useState<{ f: Frame[]; i: number } | null>(null)
  const [hist, setHist] = useState<{ x: In; from: V; to: V }[]>([])
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (!play) return
    if (play.i >= play.f.length - 1) { setPlay(null); return }
    timer.current = window.setTimeout(() => setPlay({ ...play, i: play.i + 1 }), 420)
    return () => clearTimeout(timer.current)
  }, [play])
  const pulse = () => {
    const f = trace(type, x, q), to = f.at(-1)!.q
    setHist((h) => [...h.slice(-20), { x, from: q, to }]); setQ(to)
    if (!reduced()) setPlay({ f, i: 1 })
  }
  const f = play ? play.f[play.i] : rest(q), last = hist.at(-1), pins = PINS[type], a = action(type, x)
  const stage = !play ? 0 : play.i <= 1 ? 1 : play.i === 2 ? 2 : 3
  return (
    <div className="uni ff">
      <div className="toggles row">{pins.map((p) => <Toggle key={p} label={p} value={x[p]} onChange={(b) => !play && setX({ ...x, [p]: b })} />)}
        <button type="button" className="btn" disabled={!!play} onClick={pulse}>{t('ক্লক পালস দাও', 'Send a clock pulse')}</button><span className={f.q ? 'read v1' : 'read'}>Q = {show(f.q)}</span></div>
      <FFCircuit type={type} x={x} f={f} />
      <p className="ffs" aria-live="polite">{stage === 1 ? t('CP = 1 হলো। ইনপুটের দরজা খুলছে।', 'CP is now 1. The input gates open.') : stage === 2 ? t('G1 ও G2 ইনপুট পড়ছে।', 'G1 and G2 read the inputs.') : stage === 3 ? t('CP আবার 0। G3 ও G4 নতুন মান ধরে রাখছে।', 'CP is 0 again. G3 and G4 settle on the new value.')
        : last && last.x === x ? <><b>{t(...ACT[a])}:</b> {t(`Q ছিল ${show(last.from)}, এখন ${show(last.to)}।`, `Q was ${show(last.from)}, now ${show(last.to)}.`)}{a === 'bad' && t(' Q ও তার পূরক দুটিই 1 হতে চেয়েছিল, পালস শেষে কোনটি থাকবে বলা যায় না।', ' Both Q and its complement tried to be 1. After the pulse either may win.')}</>
          : t('ইনপুট বসানো হয়েছে, কিন্তু পালস না আসা পর্যন্ত Q বদলাবে না।', 'The inputs are set, but Q will not change until a pulse arrives.')}</p>
      <div className="ffb">
        <table className="tt tight"><thead><tr>{pins.map((p) => <th key={p}>{p}</th>)}<th>{t('নতুন Q', 'New Q')}</th><th>{t('কাজ', 'Action')}</th></tr></thead>
          <tbody>{combinations(pins.length).map((r) => { const e = toEnv(pins, r); return <tr key={r.join('')} className={pins.every((p) => e[p] === x[p]) ? 'now' : ''} onClick={() => !play && setX(e)}>{r.map((b, i) => <td key={i}>{b}</td>)}<td className="o">{result(type, e)}</td><td>{t(...ACT[action(type, e)])}</td></tr> })}</tbody></table>
        <div className="wavebox"><Waves type={type} hist={play ? hist.slice(0, -1) : hist} />{hist.length > 0 && <button type="button" className="link" onClick={() => { if (!play) { setHist([]); setQ(0) } }}>{t(`${num(hist.length, lang)}টি পালস, মুছে শুরু করো`, `${hist.length} pulse${hist.length === 1 ? '' : 's'}, clear`)}</button>}</div>
      </div>
    </div>
  )
}

/** ক্লক ছাড়া SR ল্যাচ */
export function Latch() {
  const t = useT()
  const [op, setOp] = useState<'NOR' | 'NAND'>('NOR')
  const [[s, r], setIn] = useState<[Bit, Bit]>([0, 0])
  const [f, setF] = useState<{ list: { q: V; qn: V }[]; i: number }>({ list: [{ q: 0, qn: 1 }], i: 0 })
  useEffect(() => { if (f.i >= f.list.length - 1) return; const id = setTimeout(() => setF({ ...f, i: f.i + 1 }), reduced() ? 0 : 380); return () => clearTimeout(id) }, [f])
  const nor = op === 'NOR', cur = f.list[f.i], top: Bit = nor ? r : s, bot: Bit = nor ? s : r
  // NAND ল্যাচে s, r হলো S̅ ও R̅ এর মান
  const go = (S: Bit, R: Bit) => { setIn([S, R]); setF({ list: latch(op, nor ? R : S, nor ? S : R, f.list.at(-1)!), i: 0 }) }
  const pick = (o: 'NOR' | 'NAND') => { setOp(o); setIn(o === 'NOR' ? [0, 0] : [1, 1]); setF({ list: [{ q: 0, qn: 1 }], i: 0 }) }
  const kind = (S: Bit, R: Bit): keyof typeof ACT => { const [a, b] = nor ? [S, R] : [1 - S, 1 - R]; return a && b ? 'bad' : a ? 'set' : b ? 'reset' : 'hold' }
  const k = kind(s, r), nm = nor ? ['S', 'R'] : ["S'", "R'"], order = combinations(2)
  const lab = (n: string, y: number) => <g><text x="212" y={y + 6} className="lab" textAnchor="middle">{n[0]}</text>{n[1] && <path d={`M206 ${y - 10}H218`} className="obar" />}</g>
  return (
    <div className="uni ff">
      <Tabs items={[['NOR', t('NOR দিয়ে', 'With NOR')], ['NAND', t('NAND দিয়ে', 'With NAND')]]} value={op} onChange={pick} />
      <div className="toggles row"><Toggle label={<Eq src={nm[0]} />} value={s} onChange={(b) => go(b, r)} /><Toggle label={<Eq src={nm[1]} />} value={r} onChange={(b) => go(s, b)} /><span className={cur.q ? 'read v1' : 'read'}>Q = {show(cur.q)}</span></div>
      <div className="side2">
        <div className="circuit"><svg viewBox="196 34 300 182" role="img" aria-label={t(`${op} ল্যাচ, Q = ${show(cur.q)}`, `${op} latch, Q = ${show(cur.q)}`)}>
          <L d="M228 62H306" v={top} /><L d="M228 188H306" v={bot} />{lab(nor ? 'R' : "S'", 62)}{lab(nor ? 'S' : "R'", 188)}<Cross op={op} q={cur.q} qn={cur.qn} /></svg></div>
        <table className="tt tight"><thead><tr><th><Eq src={nm[0]} /></th><th><Eq src={nm[1]} /></th><th>Q</th><th>{t('কাজ', 'Action')}</th></tr></thead>
          <tbody>{order.map(([a, b]) => { const w = kind(a, b); return <tr key={`${a}${b}`} className={a === s && b === r ? 'now' : ''} onClick={() => go(a, b)}><td>{a}</td><td>{b}</td><td className="o">{w === 'hold' ? t('আগের', 'same') : w === 'set' ? 1 : w === 'reset' ? 0 : '×'}</td><td>{w === 'bad' ? t('নিষিদ্ধ', 'forbidden') : t(...ACT[w])}</td></tr> })}</tbody></table>
      </div>
      <p className="why" aria-live="polite">{k === 'hold' ? (cur.q === null ? t('নিষিদ্ধ অবস্থা থেকে সরাসরি ধরে রাখায় ফিরলে Q কত হবে বলা যায় না। সেট বা রিসেট করে নাও।', 'Going straight from the forbidden state to hold leaves Q unknown. Set or reset it.') : t(`দুই ইনপুটই নিষ্ক্রিয়, তবু Q = ${cur.q} রয়ে গেছে। এটাই স্মৃতি।`, `Both inputs are idle, yet Q stays ${cur.q}. This is memory.`))
        : k === 'bad' ? t('সেট ও রিসেট একসঙ্গে চাওয়া হয়েছে। Q ও তার পূরক সমান হয়ে গেছে, তাই এই ইনপুট নিষিদ্ধ।', 'Set and reset are asked for together. Q and its complement are equal, so this input is forbidden.')
          : k === 'set' ? t('সেট: Q = 1। এবার ইনপুটটি ফিরিয়ে নাও, দেখো Q বদলায় কি না।', 'Set: Q = 1. Now release the input and see whether Q changes.') : t('রিসেট: Q = 0। এবার ইনপুটটি ফিরিয়ে নাও, দেখো Q বদলায় কি না।', 'Reset: Q = 0. Now release the input and see whether Q changes.')}</p>
    </div>
  )
}

/** চার ধরনের প্রতীক */
export function FFSymbols() {
  return <div className="ffsym">{T4.map((k) => { const p = PINS[k], y = p.length === 2 ? [26, 78] : [26]; return <div key={k}><svg viewBox="0 0 130 104" role="img" aria-label={k}>
    {p.map((n, i) => <Fragment key={n}><path d={`M8 ${y[i]}H34`} className="ln" /><text x="45" y={y[i] + 5} className="lab" textAnchor="middle">{n}</text></Fragment>)}
    <path d={`M8 ${p.length === 2 ? 52 : 78}H34`} className="ln" /><path d={`M34 ${(p.length === 2 ? 52 : 78) - 8}l12 8l-12 8`} className="ln" /><path d="M96 26H122M96 78H122" className="ln" /><rect x="34" y="6" width="62" height="92" rx="3" className="ln" /><QLabel x={84} y={26} /><QLabel x={84} y={78} bar /></svg><b>{k}</b></div> })}</div>
}

/** পালসের পরে Q কত হবে বলো */
const DECK = T4.flatMap((type) => combinations(PINS[type].length).flatMap((r) => ([0, 1] as Bit[]).map((q) => ({ type, x: toEnv(PINS[type], r) as In, q }))))
export function Predict() {
  const t = useT(), lang = useLang()
  const [i, setI] = useState(0)
  const [ans, setAns] = useState<V | undefined>(undefined)
  const [ok, setOk] = useState(0)
  const [n, setN] = useState(0)
  const c = DECK[(i * 11 + 13) % DECK.length], want = next(c.type, c.x, c.q), a = action(c.type, c.x)
  const say = (v: V) => { if (ans !== undefined) return; setAns(v); setN(n + 1); if (v === want) setOk(ok + 1) }
  const opts: V[] = [0, 1, null]
  return (
    <div className="uni pred">
      <p className="tf-s">{t(`${c.type} ফ্লিপ-ফ্লপ: `, `${c.type} flip-flop: `)}{PINS[c.type].map((p) => `${p} = ${c.x[p]}`).join(', ')}{t(`, এখন Q = ${c.q}`, `, now Q = ${c.q}`)}</p>
      <p>{t('একটি ক্লক পালস এল। Q কত হবে?', 'One clock pulse arrives. What is Q now?')}</p>
      <div className="tabs">{opts.map((o) => <button type="button" key={String(o)} disabled={ans !== undefined} className={ans === undefined ? '' : o === want ? 'ok' : o === ans ? 'bad' : ''} onClick={() => say(o)}>{o === null ? t(...ACT.bad) : o}</button>)}
        {ans !== undefined && <button type="button" className="btn nx" onClick={() => { setI(i + 1); setAns(undefined) }}>{t('পরেরটি', 'Next')}</button>}</div>
      <p className="why" aria-live="polite">{ans !== undefined && <><b>{ans === want ? t('সঠিক।', 'Correct.') : t('হয়নি।', 'Not right.')}</b> {a === 'bad' ? t('S ও R দুটিই 1, SR এ এটি নিষিদ্ধ।', 'S and R are both 1, which SR does not allow.') : a === 'hold' ? t('ধরে রাখার অবস্থা, তাই Q আগের মতোই।', 'This is hold, so Q stays the same.') : a === 'toggle' ? t('টগল, তাই Q উল্টে যায়।', 'This is toggle, so Q flips.') : a === 'set' ? t('সেট, আগের মান যা-ই হোক Q = 1।', 'This is set, so Q = 1 whatever it was.') : t('রিসেট, আগের মান যা-ই হোক Q = 0।', 'This is reset, so Q = 0 whatever it was.')} {t(`${num(n, lang)}টির মধ্যে ${num(ok, lang)}টি ঠিক।`, `${ok} of ${n} right.`)}</>}</p>
    </div>
  )
}

export function FFLab() {
  const t = useT()
  const [m, setM] = useState<FF>('SR')
  return <><Tabs items={T4.map((k) => [k, k] as [FF, string])} value={m} onChange={setM} /><FlipFlop key={m} type={m} /><p className="hint">{t('সারণির সারিতে চাপ দিলে ইনপুট বসে যায়।', 'Press a table row to set the inputs.')}</p></>
}
