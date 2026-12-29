import { useEffect, useState } from 'react'
import type { Bit } from '../lib/logic'
import type { V } from '../lib/flipflop'
import { toBits, toNum } from '../lib/coder'
import { countOf, ffNeeded, rippleFrames, shift, syncNext, syncT, type Reg } from '../lib/register'
import { num, useLang, useT } from '../lib/i18n'
import { GateShape, Name, Toggle, Wire, reduced, useClock } from './parts'
import { Tabs } from './GateSim'

const W = ({ d, v, p = 1 }: { d: string; v: V; p?: number }) => (v === null ? <path d={d} className="wire nil" /> : <Wire d={d} v={v} p={p} />)
const Box = ({ x, y, v, s = 24 }: { x: number; y: number; v: V | undefined; s?: number }) => <g><rect x={x - s / 2} y={y - s / 2} width={s} height={s} rx="5" className={v === undefined ? 'ival none' : v === null ? 'ival' : `ival v${v}`} /><text x={x} y={y + 6} className="lab" textAnchor="middle">{v === undefined ? '' : v ?? '?'}</text></g>
const Tri = ({ x, y, left }: { x: number; y: number; left?: boolean }) => <path d={left ? `M${x} ${y - 7}l-11 7l11 7` : `M${x} ${y - 7}l11 7l-11 7`} className="ln" />

/** ৪ বিটের প্যারালাল লোড রেজিস্টার: লেখো, রাখো, পড়ো */
export function ParallelReg() {
  const t = useT()
  const [d, setD] = useState<Reg>([1, 0, 1, 1])
  const [s, setS] = useState<{ q: V[]; was: V[] }>({ q: [0, 0, 0, 0], was: [0, 0, 0, 0] })
  const [act, setAct] = useState<'' | 'load' | 'read' | 'off'>('')
  const [run, setRun] = useState(0)
  const c = useClock(run, act === 'load' ? 1500 : 900), loading = act === 'load' && c < 1
  const q = loading && c < 0.55 ? s.was : s.q
  const go = (a: typeof act, nq: V[]) => { setS({ q: nq, was: s.q }); setAct(a); setRun(run + 1) }
  const cp: Bit = loading && c > 0.2 && c < 0.75 ? 1 : 0, on = s.q[0] !== null
  const X = (j: number) => 40 + j * 132
  return (
    <div className="uni add">
      <div className="toggles row"><div className="bits" role="group" aria-label={t('ইনপুট', 'Input')}><b>D</b>{d.map((v, i) => <button type="button" key={i} className={`bitbox v${v}`} aria-label={t(`D${3 - i}, এখন ${v}`, `D${3 - i}, now ${v}`)} onClick={() => { setD(d.map((b, k) => (k === i ? ((1 - b) as Bit) : b))); if (act !== 'off') setAct('') }}>{v}</button>)}</div>
        <span className="acts"><button type="button" className="btn" disabled={loading} onClick={() => go('load', d)}>{t('ক্লক পালস: জমা রাখো', 'Clock pulse: store')}</button><button type="button" className="btn alt" disabled={loading || !on} onClick={() => go('read', s.q)}>{t('পড়ো', 'Read')}</button></span></div>
      <div className="circuit"><svg viewBox="0 0 560 236" role="img" aria-label={t(`রেজিস্টারে জমা ${q.map((v) => v ?? '?').join('')}`, `The register holds ${q.map((v) => v ?? '?').join('')}`)}>
        <W d="M16 178H540" v={cp} />
        {[0, 1, 2, 3].map((j) => { const x = X(j), i = 3 - j; return <g key={j}>
          <text x={x + 14} y="16" className="lab sm" textAnchor="middle"><Name n={`D_${i}`} /></text><Box x={x + 42} y={18} v={d[j]} /><W d={`M${x + 42} 30V72`} v={d[j]} />
          <W d={`M${x - 14} 178V122H${x}`} v={cp} /><circle cx={x - 14} cy="178" r="3.6" className={`dot v${cp}`} />
          <W d={`M${x + 42} 142V212`} v={q[j]} p={act === 'read' ? c : 0} />
          <rect x={x} y="72" width="84" height="70" rx="5" className="habox solid" /><Tri x={x} y={122} /><text x={x + 42} y="88" className="lab sm" textAnchor="middle">D</text><text x={x + 42} y="138" className="lab sm" textAnchor="middle">Q</text>
          <Box x={x + 42} y={108} v={q[j]} s={28} />
          <Box x={x + 42} y={222} v={act === 'read' && c >= 1 ? q[j] : undefined} /><text x={x + 70} y="227" className="lab sm" textAnchor="middle"><Name n={`Q_${i}`} /></text></g> })}
        <text x="16" y="196" className="lab sm">CP</text>
      </svg></div>
      <p className="why" aria-live="polite">{act === 'off' ? t('বিদ্যুৎ চলে গেছে, জমা তথ্য মুছে গেছে। আবার জমা রাখতে হবে।', 'The power went off and the data is lost. It has to be stored again.')
        : loading ? t('পালস এলো। চারটি ফ্লিপ-ফ্লপ একসঙ্গে নিজের D পড়ছে।', 'The pulse arrives. All four flip-flops read their D together.')
          : act === 'load' ? t(`${s.q.join('')} জমা হলো। এখন D বদলাও, দেখো জমা মান বদলায় কি না।`, `${s.q.join('')} is stored. Change D now and see whether the stored value changes.`)
            : act === 'read' ? t(`পড়া হলো ${s.q.join('')}। পড়লে জমা মান মুছে যায় না।`, `Read ${s.q.join('')}. Reading does not erase the stored value.`)
              : s.q.join() === d.join() ? t('D ও জমা মান এখন সমান।', 'D and the stored value are the same now.') : t(`D = ${d.join('')}, কিন্তু জমা আছে ${s.q.map((v) => v ?? '?').join('')}। পালস না দেওয়া পর্যন্ত বদলাবে না।`, `D = ${d.join('')}, but ${s.q.map((v) => v ?? '?').join('')} is stored. It will not change until a pulse comes.`)}</p>
      <button type="button" className="link" onClick={() => go('off', [null, null, null, null])}>{t('বিদ্যুৎ বন্ধ করে দেখো', 'Switch the power off')}</button>
    </div>
  )
}

/** ৪ বিটের শিফট রেজিস্টার */
export function ShiftReg() {
  const t = useT(), lang = useLang()
  const [dir, setDir] = useState<'right' | 'left'>('right')
  const [r, setR] = useState<Reg>([1, 0, 1, 1])
  const [old, setOld] = useState<{ r: Reg; into: Bit }>({ r: [1, 0, 1, 1], into: 0 })
  const [into, setInto] = useState<Bit>(0)
  const [out, setOut] = useState<Bit[]>([])
  const [run, setRun] = useState(0)
  const c = useClock(run, 1300), busy = c < 1, now = busy && c < 0.8 ? old.r : r
  const pulse = () => { const x = shift(r, dir, into); setOld({ r, into }); setR(x.r); setOut([...out, x.out].slice(-8)); setRun(run + 1) }
  const reset = (d = dir) => { setDir(d); setR([1, 0, 1, 1]); setOut([]); setRun(0) }
  const right = dir === 'right', X = (j: number) => 72 + j * 114, p = busy ? Math.min(1, c / 0.75) : 1, src = busy ? old.r : r, si = busy ? old.into : into
  const seg = (j: number) => (right ? `M${X(j) + 74} 60H${X(j) + 114}` : `M${X(j)} 60H${X(j) - 40}`)
  return (
    <div className="uni add">
      <div className="toggles row"><Tabs items={[['right', t('ডানে সরাও', 'Shift right')], ['left', t('বামে সরাও', 'Shift left')]]} value={dir} onChange={reset} /><Toggle label={t('ঢুকবে', 'Input')} value={into} onChange={(b) => !busy && setInto(b)} /><button type="button" className="btn" disabled={busy} onClick={pulse}>{t('ক্লক পালস', 'Clock pulse')}</button></div>
      <div className="circuit"><svg viewBox="0 0 560 142" role="img" aria-label={t(`শিফট রেজিস্টারে ${now.join('')}`, `Shift register holds ${now.join('')}`)}>
        <W d={right ? 'M40 60H72' : 'M520 60H488'} v={si} p={p} /><Box x={right ? 26 : 534} y={60} v={si} />
        <W d="M50 124H510" v={busy && c < 0.5 ? 1 : 0} />
        {[0, 1, 2, 3].map((j) => { const cx = right ? X(j) - 12 : X(j) + 86, last = right ? j === 3 : j === 0; return <g key={j}>
          {!last && <W d={seg(j)} v={src[j]} p={p} />}
          <W d={right ? `M${cx} 124V82H${X(j)}` : `M${cx} 124V82H${X(j) + 74}`} v={busy && c < 0.5 ? 1 : 0} />
          <rect x={X(j)} y="28" width="74" height="70" rx="5" className="habox solid" /><Tri x={right ? X(j) : X(j) + 74} y={82} left={!right} /><Box x={X(j) + 37} y={62} v={now[j]} s={30} />
          <text x={X(j) + (right ? 11 : 63)} y="65" className="lab sm" textAnchor="middle">D</text><text x={X(j) + (right ? 63 : 11)} y="65" className="lab sm" textAnchor="middle">Q</text></g> })}
        <W d={right ? 'M488 60H520' : 'M72 60H40'} v={right ? src[3] : src[0]} p={p} /><text x={right ? 534 : 26} y="48" className="lab sm" textAnchor="middle">{t('বেরোয়', 'out')}</text><text x="34" y="129" className="lab sm" textAnchor="middle">CP</text>
      </svg></div>
      <div className="tape"><span>{t('এ পর্যন্ত বেরিয়েছে:', 'Out so far:')}</span>{out.length ? out.map((b, i) => <i key={i} className={`v${b}`}>{b}</i>) : <em>{t('কিছু না', 'nothing')}</em>}<button type="button" className="link" onClick={() => reset()}>{t('1011 থেকে আবার', 'Restart from 1011')}</button></div>
      <p className="why" aria-live="polite">{out.length === 0 ? t('প্রতি পালসে প্রতিটি বিট পাশের ঘরে যাবে, খালি ঘরে ঢুকবে নতুন বিট।', 'On each pulse every bit moves to the next place, and a new bit enters the empty one.')
        : <><b>{old.r.join('')} → {r.join('')}</b>. {t(`দশমিকে ${toNum(old.r)} থেকে ${toNum(r)}। `, `In decimal, ${toNum(old.r)} to ${toNum(r)}. `)}{old.into === 0 && (right ? t('ডানে সরে 0 ঢুকলে সংখ্যা 2 দিয়ে ভাগ হয় (ভাগশেষ বেরিয়ে যায়)।', 'Shifting right with 0 divides by 2; the remainder drops out.') : toNum(old.r) * 2 < 16 ? t('বামে সরে 0 ঢুকলে সংখ্যা 2 দিয়ে গুণ হয়।', 'Shifting left with 0 multiplies by 2.') : t('2 গুণ করলে ৪ বিটে ধরে না, তাই বামের 1 বেরিয়ে গেছে।', 'Twice the number does not fit in 4 bits, so the left 1 dropped out.'))}</>}</p>
      <p className="hint">{t(`পালস দেওয়া হয়েছে ${num(run, lang)}টি।`, `${run} pulse${run === 1 ? '' : 's'} sent.`)}</p>
    </div>
  )
}

/** অবস্থার চক্র */
function Ring({ n, at, w }: { n: number; at: number; w: number }) {
  const t = useT(), R = n > 12 ? 92 : 84, r = n > 12 ? 17 : w > 3 ? 21 : 20, pt = (i: number, rr = R) => { const a = (i / n) * 2 * Math.PI - Math.PI / 2; return [115 + rr * Math.cos(a), 115 + rr * Math.sin(a)] }
  const gap = ((r + 5) / R)
  return <svg viewBox="0 0 230 230" className="ring" role="img" aria-label={t(`${n}টি অবস্থার চক্র, এখন ${toBits(at, w).join('')}`, `Cycle of ${n} states, now ${toBits(at, w).join('')}`)}>
    {Array.from({ length: n }, (_, i) => { const a0 = (i / n) * 2 * Math.PI - Math.PI / 2 + gap, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2 - gap; if (a1 - a0 < 0.03) return null; const x = 115 + R * Math.cos(a1), y = 115 + R * Math.sin(a1), T = a1 + Math.PI / 2; return <g key={i} className="arc"><path d={`M${115 + R * Math.cos(a0)} ${115 + R * Math.sin(a0)}A${R} ${R} 0 0 1 ${x} ${y}`} /><path d={`M${x + 6 * Math.cos(T + 2.5)} ${y + 6 * Math.sin(T + 2.5)}L${x} ${y}L${x + 6 * Math.cos(T - 2.5)} ${y + 6 * Math.sin(T - 2.5)}`} /></g> })}
    {Array.from({ length: n }, (_, i) => { const [x, y] = pt(i); return <g key={i} className={i === at ? 'st on' : 'st'}><circle cx={x} cy={y} r={r} /><text x={x} y={y + 5} textAnchor="middle" style={{ fontSize: w > 3 ? 12.5 : 14 }}>{toBits(i, w).join('')}</text></g> })}
    <text x="115" y="126" textAnchor="middle" className="big">{at}</text>
  </svg>
}

export function ModRing() {
  const t = useT(), lang = useLang()
  const [N, setN] = useState(8)
  const [k, setK] = useState(0)
  const w = ffNeeded(N), skip = 2 ** w - N
  return (
    <div className="uni add">
      <div className="toggles row"><span>{t('মডিউলাস', 'Modulus')}</span><div className="tabs">{[4, 5, 6, 8, 10, 12, 16].map((n) => <button type="button" key={n} aria-pressed={n === N} onClick={() => { setN(n); setK(0) }}>{num(n, lang)}</button>)}</div></div>
      <div className="side2 ringw"><Ring n={N} at={k % N} w={w} /><div>
        <button type="button" className="btn" onClick={() => setK(k + 1)}>{t('একটি পালস', 'One pulse')}</button>
        <p aria-live="polite">{t(`পালস এসেছে ${num(k, lang)}টি, এখন ${toBits(k % N, w).join('')}।`, `${k} pulse${k === 1 ? '' : 's'} so far; the state is ${toBits(k % N, w).join('')}.`)}</p>
        <ul><li>{t(`ফ্লিপ-ফ্লপ লাগে ${num(w, lang)}টি`, `${w} flip-flops needed`)}</li><li>{t(`গোনে 0 থেকে ${N - 1}`, `Counts from 0 to ${N - 1}`)}</li><li>{skip ? t(`${num(2 ** w, lang)}টি অবস্থার ${num(skip, lang)}টি বাদ থাকে`, `${skip} of the ${2 ** w} states are skipped`) : t('সব অবস্থাই কাজে লাগে', 'Every state is used')}</li></ul></div></div>
    </div>
  )
}

/** সময়চিত্র: মান বদলায় CP নামার মুহূর্তে */
function CountWaves({ hist, n }: { hist: Bit[][]; n: number }) {
  const t = useT(), S = 9, h = hist.slice(-S), w = 34, X0 = 30, RH = 24, rows = ['CP', ...Array.from({ length: n }, (_, i) => `Q_${i}`)]
  return <svg className="waves" viewBox={`0 0 ${X0 + (S - 1) * w + 6} ${rows.length * RH + 4}`} role="img" aria-label={t('সময়চিত্র', 'Timing diagram')}>
    {rows.map((name, r) => { const y = (r + 1) * RH - 4, m = h.length - 1; let d = ''
      if (r === 0) { d = `M${X0} ${y}`; for (let i = 0; i < m; i++) d += `H${X0 + i * w + 8}V${y - 14}H${X0 + i * w + 22}V${y}`; d += `H${X0 + m * w}` }
      else { d = `M${X0} ${y - h[0][r - 1] * 14}`; for (let i = 1; i <= m; i++) d += `H${X0 + (i - 1) * w + 22}V${y - h[i][r - 1] * 14}`; d += `H${X0 + m * w}` }
      return <g key={name}><text x="13" y={y - 1} textAnchor="middle" className="wl"><Name n={name} /></text>{m > 0 && <path d={d} className={`wv ${r ? 'q' : 'cp'}`} />}</g> })}
    {h.length < 2 && <text x={X0 + 4} y={RH * 1.9} className="wn0">{t('পালস দিলে এখানে আঁকা হবে।', 'Pulses will be drawn here.')}</text>}
  </svg>
}

export function Counter({ kind }: { kind: 'ripple' | 'sync' }) {
  const t = useT(), lang = useLang(), rip = kind === 'ripple'
  const [n, setN] = useState<'3' | '4'>('3')
  const [dir, setDir] = useState<'up' | 'down'>('up')
  const [q, setQ] = useState<Bit[]>([0, 0, 0])
  const [play, setPlay] = useState<{ f: Bit[][]; i: number } | null>(null)
  const [hist, setHist] = useState<Bit[][]>([[0, 0, 0]])
  const [auto, setAuto] = useState(false)
  const N = +n, now = play ? play.f[play.i] : q, cp: Bit = play && play.i === 0 ? 1 : 0, T = rip ? now.map(() => 1 as Bit) : syncT(now)
  const reset = (m = N) => { const z = Array<Bit>(m).fill(0); setQ(z); setHist([z]); setPlay(null); setAuto(false) }
  const pulse = () => { const f = rip ? rippleFrames(q, dir) : [q, syncNext(q)], z = f.at(-1)!; setQ(z); setHist([...hist.slice(-20), z]); if (!reduced()) setPlay({ f, i: 0 }) }
  useEffect(() => { if (!play) return; const id = setTimeout(() => setPlay(play.i + 1 >= play.f.length ? null : { ...play, i: play.i + 1 }), play.i === 0 ? 420 : 380); return () => clearTimeout(id) }, [play])
  useEffect(() => { if (!auto || play) return; const id = setTimeout(pulse, 650); return () => clearTimeout(id) }, [auto, play, q]) // eslint-disable-line
  const step = N === 4 ? 134 : 180, X = (i: number) => 440 - i * step, bw = 78, up = dir === 'up'
  return (
    <div className="uni add">
      <div className="toggles row">{rip && <><Tabs items={[['3', t('৩ বিট', '3 bits')], ['4', t('৪ বিট', '4 bits')]]} value={n} onChange={(x) => { setN(x); reset(+x) }} /><Tabs items={[['up', t('উপরে গোনে', 'Up')], ['down', t('নিচে গোনে', 'Down')]]} value={dir} onChange={(x) => { setDir(x); reset() }} /></>}
        <span className="acts"><button type="button" className="btn" disabled={!!play || auto} onClick={pulse}>{t('পালস', 'Pulse')}</button><button type="button" className="btn alt" onClick={() => setAuto(!auto)}>{auto ? t('থামাও', 'Stop') : t('নিজে চলুক', 'Auto')}</button><button type="button" className="link" onClick={() => reset()}>{t('শূন্য করো', 'Clear')}</button></span></div>
      <div className="circuit"><svg viewBox={`0 0 566 ${rip ? 160 : 186}`} role="img" aria-label={t(`কাউন্টারে ${countOf(now)}`, `The counter shows ${countOf(now)}`)}>
        {now.map((v, i) => { const x = X(i), cx = x + bw + 13, L = x - 22; return <g key={i}>
          {/* Q থেকে বাতি ও পরের অংশ */}
          <W d={`M${x} 78H${L}V34`} v={v} /><circle cx={L} cy="78" r="3.6" className={i < N - 1 && (up || !rip) ? `dot v${v}` : 'hit'} />
          {rip && i < N - 1 && (up ? <W d={`M${L} 78V122H${X(i + 1) + bw + 13}`} v={v} /> : <W d={`M${x} 122H${X(i + 1) + bw + 13}`} v={(1 - v) as Bit} />)}
          {!rip && i === 0 && <W d={`M${L} 78H${X(1) + bw}`} v={v} />}
          <Box x={L} y={22} v={v} /><text x={L + 25} y="27" className="lab sm" textAnchor="middle"><Name n={`Q_${i}`} /></text>
          <rect x={x} y="56" width={bw} height="82" rx="5" className="habox solid" /><text x={x + bw / 2} y="102" className="lab" textAnchor="middle">FF<tspan fontSize=".72em" dy=".3em">{i}</tspan></text><text x={x + 10} y="83" className="lab sm" textAnchor="middle">Q</text><text x={x + bw - 10} y="83" className="lab sm" textAnchor="middle">T</text>
          {rip && !up && <><text x={x + 11} y="127" className="lab sm" textAnchor="middle">Q</text><path d={`M${x + 6} 113H${x + 16}`} className="obar" /></>}
          <Tri x={x + bw} y={122} left /><circle cx={x + bw + 6.5} cy="122" r="5.5" className="nb" />
          {(rip || i === 0) && <><W d={`M${x + bw} 78H${x + bw + 16}`} v={1} /><text x={x + bw + 25} y="83" className="lab sm" textAnchor="middle">1</text></>}
          {!rip && <><W d={`M${cx + 6} 168V122H${cx}`} v={cp} /><circle cx={cx + 6} cy="168" r="3.6" className={`dot v${cp}`} /></>}</g> })}
        {rip ? <><W d={`M556 122H${X(0) + bw + 13}`} v={cp} /><text x="548" y="112" className="lab sm" textAnchor="middle">CP</text></>
          : <><W d={`M556 168H${X(2) + bw + 19}`} v={cp} /><text x="548" y="158" className="lab sm" textAnchor="middle">CP</text>
            <W d={`M${X(0) - 22} 48H${X(1) - 34}V69H${X(1) - 42}`} v={now[0]} /><circle cx={X(0) - 22} cy="48" r="3.6" className={`dot v${now[0]}`} /><W d={`M${X(1) - 22} 87H${X(1) - 42}`} v={now[1]} /><W d={`M${X(1) - 22} 78V87`} v={now[1]} />
            <W d={`M${X(1) - 90} 78H${X(2) + bw}`} v={T[2]} /><g transform={`translate(${X(1) - 40} 60.4) scale(-.55 .55)`}><GateShape op="AND" /></g></>}
      </svg></div>
      <div className="ctr"><div><b className="cnt" aria-live="polite">{[...now].reverse().join('')} <small>= {countOf(now)}</small></b><p>{play && rip && play.i > 0 ? t(`FF${play.i - 1} বদলাল।`, `FF${play.i - 1} changed.`) : play && play.i > 0 ? t('সবাই একসঙ্গে বদলাল।', 'All changed together.') : t(`পালস: ${num(hist.length - 1, lang)}টি`, `Pulses: ${hist.length - 1}`)}</p></div><div className="wavebox"><CountWaves hist={play ? hist.slice(0, -1) : hist} n={N} /></div></div>
    </div>
  )
}
export function CounterLab() {
  const t = useT()
  const [k, setK] = useState<'ripple' | 'sync'>('ripple')
  return <><Tabs items={[['ripple', t('রিপল', 'Ripple')], ['sync', t('সিনক্রোনাস', 'Synchronous')]]} value={k} onChange={setK} /><Counter key={k} kind={k} /></>
}
