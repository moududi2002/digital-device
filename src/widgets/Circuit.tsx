import { useMemo } from 'react'
import type { Env } from '../lib/logic'
import { isConst, runNet, type Net } from '../lib/netlist'
import { layout, SCALE } from '../lib/layout'
import { GateShape, Lamp, Wire, useClock } from './parts'

const clamp = (x: number) => Math.max(0, Math.min(1, x))

/** যেকোনো বর্তনী আঁকে; run বদলালে সংকেত স্তরে স্তরে এগোয় */
export function Circuit({ net, env, run = 0, label, numbers }: { net: Net; env: Env; run?: number; label?: string; /** গেটের গায়ে নম্বর */ numbers?: Record<string, number> }) {
  const L = useMemo(() => layout(net), [net])
  const c = useClock(run, 420 + L.levels * 520)
  const v = runNet(net, env)
  const op = new Map(net.gates.map((g) => [g.id, g.op]))
  /** l নম্বর স্তরের অগ্রগতি: a থেকে b অংশে */
  const at = (l: number, a: number, b: number) => (c >= 1 ? 1 : clamp((c * L.levels - (l - 1) - a) / (b - a)))
  return (
    <div className="scrollx circuit">
      <svg viewBox={`0 0 ${L.w} ${L.h}`} style={{ width: `min(100%, ${L.w * 1.28}px)`, '--mw': `${L.w * 0.6}px` } as React.CSSProperties} role="img" aria-label={label ?? net.outs.map((o) => `${o.name} = ${v[o.from]}`).join(', ')}>
        {L.wires.map((w, i) => {
          const pass = w.pts.length === 2 && w.pts[0][1] === w.pts[1][1] && L.wires.some((x) => x !== w && x.net === w.net && x.level === w.level && x.pts.at(-1)![0] === w.pts[0][0])
          return <Wire key={i} d={w.d} v={v[w.net]} p={pass ? at(w.level, 0.7, 1) : at(w.level, 0, 0.7)} />
        })}
        {L.dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r="3.4" className={at(d.level, 0, 0.7) > 0.4 ? `dot v${v[d.net]}` : 'dot'} />)}
        {L.gates.map((g) => <g key={g.id} transform={`translate(${g.x} ${g.y}) scale(${SCALE})`} className={c < 1 && at(g.level, 0.6, 1) > 0 && at(g.level, 0.6, 1) < 1 ? 'busy' : ''}><GateShape op={op.get(g.id)!} />{numbers && <text x="30" y="41" className="gno">G{numbers[g.id]}</text>}</g>)}
        {L.inputs.map((n) => <text key={n.id} x={n.x} y={n.y + 5} className="lab" textAnchor="middle">{isConst(n.id) ? n.id : n.id}</text>)}
        {L.outs.map((o) => <g key={o.name} transform={`translate(${o.x + 16} ${o.y}) scale(.78)`}><Lamp x={0} y={0} on={c >= 1 && v[o.from] === 1} label={c >= 1 ? `${o.name}=${v[o.from]}` : o.name} /></g>)}
      </svg>
    </div>
  )
}
