import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { Bit, Op } from '../lib/logic'
import { useT } from '../lib/i18n'
import { Fmt } from '../components/Fmt'

export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function Toggle({ label, value, onChange }: { label: ReactNode; value: Bit; onChange: (b: Bit) => void }) {
  return (
    <button type="button" role="switch" aria-checked={value === 1} className="toggle" onClick={() => onChange((1 - value) as Bit)}>
      <span className="toggle-l">{label}</span>
      <span className="toggle-t"><span>0</span><span>1</span><i>{value}</i></span>
    </button>
  )
}

/** 0→1 সময়; run বদলালে আবার শুরু হয় */
export function useClock(run: number, ms: number) {
  const [t, setT] = useState(1)
  useEffect(() => {
    if (run === 0 || reduced()) { setT(1); return }
    let id = 0
    const t0 = performance.now()
    setT(0)
    const tick = (now: number) => {
      const v = Math.min(1, Math.max(0, (now - t0) / ms))
      setT(v)
      if (v < 1) id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [run, ms])
  return t
}

/** তার: মান 1 হলে সোনালি; p (0–1) পর্যন্ত সংকেত পৌঁছেছে */
export function Wire({ d, v, p = 1 }: { d: string; v: Bit; p?: number }) {
  const ref = useRef<SVGPathElement>(null)
  const [pt, setPt] = useState<{ x: number; y: number } | null>(null)
  const moving = p > 0 && p < 1
  useEffect(() => {
    const el = ref.current
    setPt(moving && el ? el.getPointAtLength(el.getTotalLength() * p) : null)
  }, [p, moving, d])
  return (
    <g>
      <path d={d} className="wire" />
      <path ref={ref} d={d} pathLength={1} className={`wire-v v${v}`} strokeDasharray="1 1" strokeDashoffset={1 - p} style={{ opacity: p > 0 ? 1 : 0 }} />
      {p === 1 && v === 1 && <path d={d} className="stitch" />}
      {pt && <g transform={`translate(${pt.x} ${pt.y})`}><circle r="10" className={`pulse v${v}`} /><text className="pulse-t" y="4">{v}</text></g>}
    </g>
  )
}

const BODY: Record<string, string> = {
  AND: 'M0 0H34A32 32 0 0 1 34 64H0Z',
  OR: 'M0 0Q18 32 0 64Q46 64 72 32Q46 0 0 0Z',
  NOT: 'M0 4L54 32L0 60Z',
}
/** গেটের প্রতীক (ANSI)। বাক্স 0–80 × 0–64, আউটপুট (80,32) */
export function GateShape({ op }: { op: Op }) {
  const inv = op === 'NOT' || op === 'NAND' || op === 'NOR' || op === 'XNOR'
  const base = op === 'NOT' ? 'NOT' : op === 'AND' || op === 'NAND' ? 'AND' : 'OR'
  const tip = base === 'NOT' ? 54 : base === 'AND' ? 66 : 72
  return (
    <g className="gate">
      {(op === 'XOR' || op === 'XNOR') && <path d="M-9 0Q9 32 -9 64" fill="none" />}
      <path d={BODY[base]} />
      {inv && <circle cx={tip + 6} cy="32" r="6" />}
      <path d={`M${inv ? tip + 12 : tip} 32H86`} />
    </g>
  )
}

/** I_0 → I এর নিচে ছোট 0, ছবির লেখায় */
export const Name = ({ n }: { n: string }) => { const [a, b] = n.split('_'); return b ? <>{a}<tspan fontSize=".72em" dy=".3em">{b}</tspan><tspan dy="-.22em">{'\u200b'}</tspan></> : <>{a}</> }

export function Lamp({ x, y, on, label }: { x: number; y: number; on: boolean; label?: ReactNode }) {
  const rays = useMemo(() => Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4), [])
  return (
    <g transform={`translate(${x} ${y})`} className={on ? 'lamp on' : 'lamp'}>
      {rays.map((a) => <line key={a} x1={Math.cos(a) * 24} y1={Math.sin(a) * 24} x2={Math.cos(a) * 31} y2={Math.sin(a) * 31} />)}
      <circle r="18" /><path d="M-7 5L-3 -6L3 5L7 -6" />
      {label && <text y="50">{label}</text>}
    </g>
  )
}

export function Figure({ cap, children }: { cap?: readonly [string, string]; children: ReactNode }) {
  const t = useT()
  return <figure className="fig" data-nodrag>{children}{cap && <figcaption><Fmt s={t(cap)} /></figcaption>}</figure>
}
