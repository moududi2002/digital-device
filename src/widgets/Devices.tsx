import { useMemo, useState } from 'react'
import { toEnv, type Bit } from '../lib/logic'
import { decTerm, decoder, encEq, encoder, toBits, toNum } from '../lib/coder'
import { runNet } from '../lib/netlist'
import { num, useLang, useT } from '../lib/i18n'
import { Eq } from '../components/Fmt'
import { GateShape, Name, Toggle, Wire, useClock } from './parts'
import { Tabs } from './GateSim'

const ABC = ['A', 'B', 'C']
/** বইয়ের মতো বর্তনী: খাড়া তার থেকে বিন্দু দিয়ে শাখা যায় গেটে */
interface Rail { n: string; v: Bit; /** আগের তারটির NOT */ inv?: boolean }
function Bus({ op, rails, rows, run, label }: { op: 'AND' | 'OR'; rails: Rail[]; rows: { taps: number[]; n: string; v: Bit }[]; run: number; label: string }) {
  const c = useClock(run, 1700), part = (a: number, z: number) => (c >= 1 ? 1 : Math.max(0, Math.min(1, (c - a) / (z - a))))
  const pins = Math.max(...rows.map((r) => r.taps.length)), S = pins === 4 ? 0.86 : pins === 3 ? 0.62 : 0.68, H = 64 * S, gap = pins === 3 ? 7 : 20, inv = rails.some((r) => r.inv)
  const top = inv ? 58 : 34, step = inv ? 34 : rails.length > 4 ? 25 : 34, x = (k: number) => 20 + k * step, gx = x(rails.length - 1) + 30, y = (r: number) => top + H / 2 + r * (H + gap), end = y(rows.length - 1) + H / 2 + 2, ox = gx + 86 * S, W = ox + 74
  const pin = (r: number, k: number, n: number) => y(r) + (n === 1 ? 0 : (k / (n - 1) - 0.5) * H * (n === 2 ? 0.5 : 0.68))
  return (
    <div className="circuit bus"><svg viewBox={`0 0 ${W} ${end + 6}`} style={{ maxWidth: W * 1.35 }} role="img" aria-label={label}>
      {rails.map((r, k) => <g key={r.n}><text x={x(k)} y="17" textAnchor="middle" className="lab"><Name n={r.n[0] + r.n.slice(1).replace("'", '')} /></text>{r.inv && <path d={`M${x(k) - 6} 3H${x(k) + 6}`} className="obar" />}
        <Wire d={`M${x(k)} ${r.inv ? 40 : 23}V${end}`} v={r.v} p={part(0, 0.4)} />
        {r.inv && <><Wire d={`M${x(k - 1)} 40H${x(k - 1) + 9}`} v={rails[k - 1].v} p={part(0, 0.1)} /><circle cx={x(k - 1)} cy="40" r="3" className={`dot v${rails[k - 1].v}`} /><g transform={`translate(${x(k - 1) + 8} 30.4) scale(.3)`}><GateShape op="NOT" /></g></>}</g>)}
      {rows.map((r, i) => <g key={r.n}>
        {r.taps.map((k, j) => { const py = pin(i, j, r.taps.length); return <g key={k}><Wire d={`M${x(k)} ${py}H${gx + (op === 'OR' ? 9 : 1)}`} v={rails[k].v} p={part(0.3, 0.65)} /><circle cx={x(k)} cy={py} r="3.6" className={`dot v${rails[k].v}`} /></g> })}
        <g transform={`translate(${gx} ${y(i) - H / 2}) scale(${S})`} className={c < 1 && c > 0.62 && c < 0.8 ? 'busy' : ''}><GateShape op={op} /></g>
        <Wire d={`M${ox - 3} ${y(i)}H${ox + 16}`} v={r.v} p={part(0.78, 1)} /><circle cx={ox + 27} cy={y(i)} r="10.5" className={r.v && c >= 1 ? 'bulb on' : 'bulb'} /><text x={ox + 55} y={y(i) + 5} textAnchor="middle" className="lab"><Name n={r.n} /></text></g>)}
    </svg></div>
  )
}

/** 2ⁿ-থেকে-n এনকোডার: এক সময়ে একটি লাইন, চাইলে একাধিক চেপে ভুলটাও দেখা যায় */
export function Encoder({ w }: { w: 2 | 3 }) {
  const t = useT(), lang = useLang()
  const net = useMemo(() => encoder(w), [w])
  const [on, setOn] = useState<number[]>([w === 2 ? 2 : 5])
  const [many, setMany] = useState(false)
  const [run, setRun] = useState(0)
  const env = Object.fromEntries(net.inputs.map((n, i) => [n, +on.includes(i) as Bit])), v = runNet(net, env), y = net.outs.map((o) => v[o.from]), code = y.join('')
  const press = (i: number) => { setOn(many ? (on.includes(i) ? on.filter((x) => x !== i) : [...on, i].sort()) : [i]); setRun(run + 1) }
  const list = on.map((i) => `I_${i}`)
  return (
    <div className="uni dev">
      <div className="keys" role="group" aria-label={t('ইনপুট লাইন', 'Input lines')}>{net.inputs.map((n, i) => <button type="button" key={n} aria-pressed={on.includes(i)} onClick={() => press(i)}><Eq src={n} /></button>)}</div>
      <div className={w === 2 ? 'side2' : ''}>
        <Bus op="OR" run={run} label={t('এনকোডারের বর্তনী', 'Encoder circuit')} rails={net.inputs.map((n) => ({ n, v: env[n] }))} rows={net.gates.map((g, k) => ({ taps: g.in.map((x) => net.inputs.indexOf(x)), n: ABC[k], v: y[k] }))} />
        {w === 2 && <table className="tt tight"><thead><tr>{net.inputs.map((n) => <th key={n}><Eq src={n} /></th>)}<th>A</th><th>B</th></tr></thead>
          <tbody>{net.inputs.map((_, i) => <tr key={i} className={on.length === 1 && on[0] === i ? 'now' : ''} onClick={() => { setOn([i]); setRun(run + 1) }}>{net.inputs.map((_, k) => <td key={k}>{+(k === i)}</td>)}{toBits(i, w).map((b, k) => <td key={k} className="o">{b}</td>)}</tr>)}</tbody></table>}
      </div>
      <div className="eqline">{encEq(w).map((e) => <Eq key={e} src={e} />)}</div>
      <p className="why" aria-live="polite">{on.length === 1 ? <><b>{t(`আউটপুট ${code}।`, `Output ${code}.`)}</b> {t(`দশমিক ${on[0]} এর বাইনারি রূপ।`, `This is ${on[0]} in binary.`)}{on[0] === 0 && <> <Eq src="I_0" /> {t('কোনো গেটে যায় না, কারণ তার কোডে কোনো 1 নেই।', 'goes to no gate, because its code has no 1.')}</>}</>
        : on.length === 0 ? <><b>{t(`আউটপুট ${code}।`, `Output ${code}.`)}</b> {t('কোনো লাইনে 1 নেই, তবু আউটপুট 0 নম্বর লাইনের কোডের মতোই।', 'No line is 1, yet the output looks the same as the code of line 0.')}</>
          : <><b className="bad">{t(`আউটপুট ${code}, অর্থাৎ ${toNum(y)}।`, `Output ${code}, that is ${toNum(y)}.`)}</b> {list.map((x, i) => <span key={x}>{i > 0 && ', '}<Eq src={x} /></span>)}{t(`: ${num(on.length, lang)}টি লাইন একসঙ্গে 1, তাই কোডগুলো মিশে গেছে।`, ' are 1 together, so their codes are mixed up.')}</>}</p>
      <label className="check"><input type="checkbox" checked={many} onChange={(e) => { setMany(e.target.checked); if (!e.target.checked) setOn(on.slice(-1).length ? on.slice(-1) : [0]) }} /> {t('একসঙ্গে একাধিক লাইন 1 করে দেখি', 'Let me set several lines to 1')}</label>
    </div>
  )
}

/** n-থেকে-2ⁿ ডিকোডার */
export function Decoder({ w }: { w: 2 | 3 }) {
  const t = useT()
  const names = ABC.slice(0, w), net = useMemo(() => decoder(w), [w])
  const [bits, setBits] = useState<Bit[]>(w === 2 ? [1, 0] : [1, 0, 1])
  const [run, setRun] = useState(0)
  const env = toEnv(names, bits), i = toNum(bits), v = runNet(net, env)
  const set = (b: Bit[]) => { setBits(b); setRun(run + 1) }
  return (
    <div className="uni dev">
      <div className="toggles row">{names.map((n, k) => <Toggle key={n} label={n} value={bits[k]} onChange={(b) => set(bits.map((x, j) => (j === k ? b : x)))} />)}<span className="read v1"><Eq src={`D_${i} = 1`} /></span></div>
      <div className={w === 2 ? 'side2' : 'side2 wide3'}>
        <Bus op="AND" run={run} label={t('ডিকোডারের বর্তনী', 'Decoder circuit')} rails={names.flatMap((n, k): Rail[] => [{ n, v: bits[k] }, { n: `${n}'`, v: (1 - bits[k]) as Bit, inv: true }])} rows={net.outs.map((o, r) => ({ taps: toBits(r, w).map((b, k) => 2 * k + (b ? 0 : 1)), n: o.name, v: v[o.from] }))} />
        <table className="tt tight"><thead><tr>{names.map((n) => <th key={n}>{n}</th>)}{w === 2 ? net.outs.map((o) => <th key={o.name}><Eq src={o.name} /></th>) : <th>{t('সক্রিয় লাইন', 'Active line')}</th>}</tr></thead>
          <tbody>{net.outs.map((_, r) => { const b = toBits(r, w); return <tr key={r} className={r === i ? 'now' : ''} onClick={() => set(b)}>{b.map((x, k) => <td key={k}>{x}</td>)}{w === 2 ? net.outs.map((_, k) => <td key={k} className="o">{+(k === r)}</td>) : <td className="o"><Eq src={`D_${r} = ${decTerm(r, 3)}`} /></td>}</tr> })}</tbody></table>
      </div>
      <p className="why" aria-live="polite">{t(`${names.join('')} = ${bits.join('')}, দশমিকে ${i}। তাই কেবল ${i} নম্বর লাইনে 1, বাকি সব 0। `, `${names.join('')} = ${bits.join('')}, which is ${i} in decimal. So only line ${i} is 1 and the rest are 0. `)}<Eq src={`D_${i} = ${decTerm(i, w)}`} /></p>
    </div>
  )
}

/** কী চাপা → এনকোডার → তিন তার → ডিকোডার → বাতি */
export function Chain() {
  const t = useT()
  const [i, setI] = useState(6)
  const [run, setRun] = useState(0)
  const c = useClock(run, 2600)
  const b = toBits(i, 3), part = (a: number, z: number) => (c >= 1 ? 1 : Math.max(0, Math.min(1, (c - a) / (z - a))))
  const y = (k: number) => 18 + k * 25, m = (k: number) => 55 + k * 50
  return (
    <div className="uni dev chain">
      <div className="keys" role="group" aria-label={t('কী', 'Keys')}>{Array.from({ length: 8 }, (_, k) => <button type="button" key={k} aria-pressed={k === i} onClick={() => { setI(k); setRun(run + 1) }}>{k}</button>)}</div>
      <div className="circuit"><svg viewBox="0 0 560 212" role="img" aria-label={t(`${i} চাপলে তারে ${b.join('')} যায়, শেষে ${i} নম্বর বাতি জ্বলে`, `Pressing ${i} sends ${b.join('')} and lights lamp ${i}`)}>
        {Array.from({ length: 8 }, (_, k) => <g key={k}><text x="16" y={y(k) + 5} className="lab" textAnchor="middle">{k}</text><Wire d={`M28 ${y(k)}H90`} v={+(k === i) as Bit} p={part(0, 0.3)} /><Wire d={`M450 ${y(k)}H512`} v={+(k === i) as Bit} p={part(0.7, 1)} /><circle cx="526" cy={y(k)} r="9.5" className={k === i && c >= 1 ? 'bulb on' : 'bulb'} /><text x="548" y={y(k) + 5} className="lab" textAnchor="middle">{k}</text></g>)}
        {b.map((x, k) => <g key={k}><Wire d={`M190 ${m(k)}H350`} v={x} p={part(0.35, 0.65)} /><text x="270" y={m(k) - 9} className="lab" textAnchor="middle">{ABC[k]} = {c >= 0.65 ? x : '…'}</text></g>)}
        <rect x="90" y="4" width="100" height="204" rx="6" className="blk" /><text x="140" y="112" className="blk-t">{t('এনকোডার', 'Encoder')}</text>
        <rect x="350" y="4" width="100" height="204" rx="6" className="blk" /><text x="400" y="112" className="blk-t">{t('ডিকোডার', 'Decoder')}</text>
      </svg></div>
      <p className="why" aria-live="polite">{t(`${i} চাপলে মাঝের তিন তারে যায় ${b.join('')}। ডিকোডার তা পড়ে আবার ${i} নম্বর লাইন খুঁজে নেয়। ৮টি তারের কাজ হলো ৩টিতে।`, `Pressing ${i} sends ${b.join('')} down the three middle wires. The decoder reads it and finds line ${i} again. Three wires do the work of eight.`)}</p>
    </div>
  )
}

export function CoderLab() {
  const t = useT()
  const [m, setM] = useState('e2')
  return <><Tabs items={[['e2', t('4-থেকে-2 এনকোডার', '4-to-2 encoder')], ['e3', t('8-থেকে-3 এনকোডার', '8-to-3 encoder')], ['d2', t('2-থেকে-4 ডিকোডার', '2-to-4 decoder')], ['d3', t('3-থেকে-8 ডিকোডার', '3-to-8 decoder')]]} value={m} onChange={setM} />{m[0] === 'e' ? <Encoder key={m} w={+m[1] as 2 | 3} /> : <Decoder key={m} w={+m[1] as 2 | 3} />}</>
}
