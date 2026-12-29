import { useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent as PE } from 'react'
import { combinations, equivalent, evaluate, parse, toEnv, toText, variables, type Bit, type Node, type Op } from '../lib/logic'
import { boardFromNet, connect, expression, inPin, isGate, levels, nextName, outPin, route, source, values, wirePath, type BNode, type Board, type Pt } from '../lib/board'
import { mergeInverters, netFromNode } from '../lib/netlist'
import { GH, GW, SCALE } from '../lib/layout'
import { simplify } from '../lib/simplify'
import type { Uni } from '../lib/universal'
import { num, useLang, useT, type Tx } from '../lib/i18n'
import { Expr, Fmt } from '../components/Fmt'
import { GateShape, Lamp, Wire, useClock } from './parts'
import { Field, useExpr } from './Laws'
import { Tabs } from './GateSim'

type Kind = 'in' | 'out' | Op
const OPS: Op[] = ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR']
const TASKS: { e: string; only?: Uni; hint: Tx }[] = [
  { e: "A.B'", hint: ['B কে আগে NOT এ দাও, তারপর AND।', 'Send B through NOT first, then AND.'] },
  { e: "A'+B", hint: ['একটি NOT ও একটি OR।', 'One NOT and one OR.'] },
  { e: '(A+B).C', hint: ['বন্ধনীর কাজ আগে: OR, তারপর AND।', 'Brackets first: OR, then AND.'] },
  { e: "A'.B+A.B'", hint: ['এটি XOR। এক গেটেও হয়, মৌলিক গেটেও হয়।', 'This is XOR. One gate will do, or basic gates.'] },
  { e: "(A.B)'+C", hint: ['NAND দিয়ে শুরু করো।', 'Start with a NAND.'] },
  { e: 'A+B', only: 'NAND', hint: ['দুই ইনপুট আগে উল্টাও। একটি গেটের দুই ইনপুটে একই তার দিলে NOT হয়।', 'Invert both inputs first. Joining both inputs of a gate makes a NOT.'] },
  { e: 'A.B', only: 'NOR', hint: ["§A.B = (A'+B')'§", "§A.B = (A'+B')'§"] },
  { e: 'A.B+B.C+A.C', hint: ['তিনটি AND, তারপর তিন ইনপুটের OR। গেট বেছে নিয়ে "৩ ইনপুট" চাপো।', 'Three ANDs, then a three-input OR. Select the gate and press "3 inputs".'] },
]
const START: Board = { nodes: [{ id: 'a', t: 'in', x: 48, y: 90, name: 'A', n: 0, v: 1 }, { id: 'b', t: 'in', x: 48, y: 190, name: 'B', n: 0, v: 0 }, { id: 'y', t: 'out', x: 430, y: 140, name: 'Y', n: 1 }], wires: [] }
const load = (key: string): Board | null => { try { const b = JSON.parse(localStorage.getItem(key) ?? 'null'); return b && Array.isArray(b.nodes) && Array.isArray(b.wires) && b.nodes.length ? b : null } catch { return null } }
const line = (p: Pt[]) => 'M' + p.map((q) => q.join(' ')).join('L')
let uid = Date.now() % 1e6

type Pin = { id: string; dir: 'out' | 'in'; pin: number }
type Sel = { k: 'node'; id: string } | { k: 'wire'; to: string; pin: number } | null

export function Builder({ save = 'board', tasks = true }: { save?: string; tasks?: boolean }) {
  const t = useT(), lang = useLang()
  const [mode, setMode] = useState<'free' | 'task'>('free')
  const [ti, setTi] = useState(0)
  const [hint, setHint] = useState(false)
  const [free, setFree] = useState<Board>(() => load(save) ?? START)
  const [job, setJob] = useState<Board>(START)
  const b = mode === 'free' ? free : job, put = mode === 'free' ? setFree : setJob
  const [hist, setHist] = useState<Board[]>([])
  const [sel, setSel] = useState<Sel>(null)
  const [pend, setPend] = useState<Pin | null>(null)
  const [cur, setCur] = useState<{ from: Pin; at: Pt; snap: Pin | null } | null>(null)
  const [ghost, setGhost] = useState<{ t: Kind; x: number; y: number } | null>(null)
  const [msg, setMsg] = useState('')
  const [run, setRun] = useState(0)
  const [src, setSrc] = useState("A.B + C'")
  const svg = useRef<SVGSVGElement>(null), box = useRef<HTMLDivElement>(null)
  const drag = useRef<{ kind: 'node'; id: string; dx: number; dy: number; moved: boolean; start: Pt; base: Board } | { kind: 'pin'; pin: Pin; moved: boolean; start: Pt } | null>(null)
  const [cw, setCw] = useState(560)
  useLayoutEffect(() => { const el = box.current!; const f = () => setCw(el.clientWidth || 560); f(); const o = new ResizeObserver(f); o.observe(el); return () => o.disconnect() }, [])
  useEffect(() => { try { localStorage.setItem(save, JSON.stringify(free)) } catch { /* ব্যক্তিগত মোড */ } }, [free, save])

  // দৃশ্যের মাপ: সব অংশ যেন দেখা যায়; টানার সময় স্থির থাকে
  const fit = (x: Board) => { const small = cw < 400; return { w: Math.max(small ? cw / 0.82 : cw, ...x.nodes.map((n) => n.x + 48)), h: Math.max(small ? 380 : cw < 640 ? 262 : 330, ...x.nodes.map((n) => n.y + 56)) } }
  const held = useRef(fit(b))
  if (!drag.current?.moved) held.current = fit(b)
  const V = held.current

  const vals = useMemo(() => values(b), [b]), lev = useMemo(() => levels(b), [b])
  const T = Math.max(1, ...lev.values())
  const c = useClock(run, 350 + T * 480)
  const change = (n: Board) => { setHist((h) => [...h.slice(-40), b]); put(n); setMsg('') }
  const undo = () => { const p = hist.at(-1); if (p) { put(p); setHist(hist.slice(0, -1)); setSel(null); setPend(null); setMsg('') } }
  const reset = (n: Board) => { change(n); setSel(null); setPend(null) }
  const remove = () => {
    if (!sel) return
    change(sel.k === 'node' ? { nodes: b.nodes.filter((n) => n.id !== sel.id), wires: b.wires.filter((w) => w.from !== sel.id && w.to !== sel.id) } : { ...b, wires: b.wires.filter((w) => !(w.to === sel.to && w.pin === sel.pin)) })
    setSel(null); setPend(null)
  }
  const at = (e: { clientX: number; clientY: number }): Pt => { const m = svg.current!.getScreenCTM()!; return [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d] }
  const keep = ([x, y]: Pt): Pt => [Math.max(38, Math.min(V.w - 34, x)), Math.max(28, Math.min(V.h - 40, y))]

  const add = (k: Kind, p?: Pt) => {
    if (b.nodes.length >= 40) return setMsg(t('এক বর্তনীতে সর্বোচ্চ ৪০টি অংশ রাখা যায়।', 'A circuit can hold at most 40 parts.'))
    const name = k === 'in' || k === 'out' ? nextName(b, k) : ''
    if (name === undefined) return setMsg(k === 'in' ? t('সর্বোচ্চ ৮টি ইনপুট দেওয়া যায়।', 'At most 8 inputs.') : t('সর্বোচ্চ ৬টি আউটপুট দেওয়া যায়।', 'At most 6 outputs.'))
    const clear = ([x, y]: Pt) => !b.nodes.some((n) => Math.abs(n.x - x) < 74 && Math.abs(n.y - y) < 58)
    let spot = p && keep(p)
    if (!spot) {
      const xs = k === 'in' ? [48] : k === 'out' ? [V.w - 50] : Array.from({ length: Math.max(1, Math.floor((V.w - 220) / 90)) }, (_, i) => 150 + i * 90)
      const all = xs.flatMap((x) => Array.from({ length: Math.floor((V.h - 60) / 66) + 3 }, (_, i): Pt => [x, 48 + i * 66]))
      spot = all.find(clear) ?? [V.w / 2, V.h / 2]
    }
    const id = `n${++uid}`
    change({ ...b, nodes: [...b.nodes, { id, t: k, x: Math.round(spot[0]), y: Math.round(spot[1]), name, n: k === 'in' ? 0 : k === 'out' || k === 'NOT' ? 1 : 2, ...(k === 'in' ? { v: 0 as Bit } : {}) }] })
    setSel(k === 'in' ? null : { k: 'node', id })
  }

  // ── পিন ও তার
  const pinAt = (p: Pin): Pt => { const n = b.nodes.find((x) => x.id === p.id)!; return p.dir === 'out' ? outPin(n) : inPin(n, p.pin) }
  const pinsOf = (n: BNode): Pin[] => [...(n.t === 'out' ? [] : [{ id: n.id, dir: 'out' as const, pin: 0 }]), ...Array.from({ length: n.n }, (_, i) => ({ id: n.id, dir: 'in' as const, pin: i }))]
  const nearest = (p: Pt, from: Pin): Pin | null => {
    let best: Pin | null = null, d = 30
    for (const n of b.nodes) for (const q of pinsOf(n)) { if (q.dir === from.dir) continue; const [x, y] = pinAt(q), e = Math.hypot(x - p[0], y - p[1]); if (e < d) { d = e; best = q } }
    return best
  }
  const join = (p: Pin, q: Pin) => {
    const [o, i] = p.dir === 'out' ? [p, q] : [q, p]
    const r = connect(b, o.id, i.id, i.pin)
    if (r === 'loop') setMsg(t('এভাবে তার দিলে আউটপুট নিজের ইনপুটেই ফিরে আসে। এই বোর্ডে এমন লুপ চলে না।', 'That wire would feed an output back into its own input. This board does not allow loops.'))
    else { change(r); setRun((x) => x + 1) }
    setPend(null)
  }
  const downPin = (e: PE, pin: Pin) => { e.stopPropagation(); setMsg(''); svg.current!.setPointerCapture(e.pointerId); drag.current = { kind: 'pin', pin, moved: false, start: at(e) } }
  const downNode = (e: PE, n: BNode) => { e.stopPropagation(); setMsg(''); svg.current!.setPointerCapture(e.pointerId); const p = at(e); drag.current = { kind: 'node', id: n.id, dx: n.x - p[0], dy: n.y - p[1], moved: false, start: p, base: b } }
  const move = (e: PE) => {
    const d = drag.current
    if (!d) return
    const p = at(e)
    if (!d.moved && Math.hypot(p[0] - d.start[0], p[1] - d.start[1]) < 5) return
    if (d.kind === 'node') {
      d.moved = true
      const [x, y] = keep([p[0] + d.dx, p[1] + d.dy])
      put({ nodes: b.nodes.map((n) => (n.id === d.id ? { ...n, x, y } : n)), wires: b.wires.map((w) => (w.pts && (w.from === d.id || w.to === d.id) ? { ...w, pts: undefined } : w)) })
      return
    }
    if (!d.moved) {
      d.moved = true; setPend(null); setSel(null)
      // লাগানো তারের মাথা ধরে টানলে সেটি খুলে আসে
      const s = d.pin.dir === 'in' ? source(b, d.pin.id, d.pin.pin) : undefined
      if (s) { const { id, pin } = d.pin; change({ ...b, wires: b.wires.filter((w) => !(w.to === id && w.pin === pin)) }); d.pin = { id: s, dir: 'out', pin: 0 } }
    }
    setCur({ from: d.pin, at: p, snap: nearest(p, d.pin) })
  }
  const up = (e: PE) => {
    const d = drag.current
    drag.current = null
    if (!d) return
    if (d.kind === 'node') {
      if (d.moved) { setHist((h) => [...h.slice(-40), d.base]); put({ ...b }); return }
      const n = b.nodes.find((x) => x.id === d.id)!
      setPend(null); setSel({ k: 'node', id: n.id })
      if (n.t === 'in' && e.type === 'pointerup') { put({ ...b, nodes: b.nodes.map((x) => (x.id === n.id ? { ...x, v: (1 - (x.v ?? 0)) as Bit } : x)) }); setRun((r) => r + 1) }
      return
    }
    if (d.moved) { if (cur?.snap && e.type === 'pointerup') join(d.pin, cur.snap); setCur(null); return }
    if (pend && pend.dir !== d.pin.dir) join(pend, d.pin)
    else { setPend(pend && pend.id === d.pin.id && pend.pin === d.pin.pin ? null : d.pin); setSel(null) }
  }
  // ── তালিকা থেকে টেনে আনা
  const palette = (k: Kind) => ({
    onPointerDown: (e: PE<HTMLButtonElement>) => { if (e.button) return; e.currentTarget.setPointerCapture(e.pointerId); setGhost({ t: k, x: e.clientX, y: e.clientY }) },
    onPointerMove: (e: PE) => { if (ghost) setGhost({ ...ghost, x: e.clientX, y: e.clientY }) },
    onPointerUp: (e: PE<HTMLButtonElement>) => {
      if (!ghost) return
      setGhost(null)
      const r = svg.current!.getBoundingClientRect(), q = e.currentTarget.getBoundingClientRect()
      if (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) add(k, at(e))
      else if (e.clientX > q.left - 8 && e.clientX < q.right + 8 && e.clientY > q.top - 8 && e.clientY < q.bottom + 8) add(k)
    },
    onPointerCancel: () => setGhost(null),
    onClick: (e: React.MouseEvent) => { if (e.detail === 0) add(k) }, // কিবোর্ড
  })

  const x = useExpr(src, 5), eqn = 'node' in x ? x.node! : null
  const chosen = sel?.k === 'node' ? b.nodes.find((n) => n.id === sel.id) : undefined
  const setInputs = (n: number) => change({ nodes: b.nodes.map((q) => (q.id === chosen!.id ? { ...q, n } : q)), wires: b.wires.filter((w) => w.to !== chosen!.id || w.pin < n).map((w) => (w.to === chosen!.id ? { ...w, pts: undefined } : w)) })
  const p = (from: string) => (c >= 1 ? 1 : Math.max(0, Math.min(1, c * T - (lev.get(from) ?? 0))))
  const task = TASKS[ti]
  const label = (k: Kind): string => (k === 'in' ? t('ইনপুট', 'Input') : k === 'out' ? t('আউটপুট', 'Output') : k)

  return (
    <div className="builder" ref={box}>
      {tasks && <Tabs items={[['free', t('নিজে বানাও', 'Free build')], ['task', t('চ্যালেঞ্জ', 'Challenges')]]} value={mode} onChange={(m) => { setMode(m); setHist([]); setSel(null); setPend(null); setMsg('') }} />}
      {mode === 'free' ? <form className="eqrow" onSubmit={(e) => { e.preventDefault(); if (eqn) { reset(boardFromNet(mergeInverters(netFromNode(eqn)), { A: 1, C: 1 })); setRun(run + 1) } }}>
        <Field src={src} set={setSrc} /><button type="submit" className="btn" disabled={!eqn}>{t('বর্তনী বানাও', 'Build it')}</button>{'err' in x && <p className="why err">{x.err}</p>}</form>
        : <Task task={task} i={ti} b={b} hint={hint} setHint={setHint} next={(d) => { setTi((ti + d + TASKS.length) % TASKS.length); setHint(false); setJob(START); setHist([]); setSel(null); setPend(null) }} />}
      <div className="pal" role="group" aria-label={t('অংশের তালিকা', 'Parts')}>{(['in', ...OPS, 'out'] as Kind[]).map((k) => <button type="button" key={k} {...palette(k)}>{isOp(k) ? <svg viewBox="-12 -3 104 70" aria-hidden><GateShape op={k} /></svg> : <i className={k}>{k === 'in' ? '0/1' : 'Y'}</i>}<span>{label(k)}</span></button>)}</div>
      <svg ref={svg} className="board" viewBox={`0 0 ${V.w} ${V.h}`} style={{ aspectRatio: `${V.w}/${V.h}` }} tabIndex={0} role="application" aria-label={t('বর্তনীর ক্যানভাস', 'Circuit canvas')}
        onPointerDown={() => { setSel(null); setPend(null) }} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onKeyDown={(e) => { if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); remove() } if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); undo() } }}>
        <defs><pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" /></pattern></defs>
        <rect width={V.w} height={V.h} fill="url(#dots)" className="dots" />
        {b.wires.map((w) => {
          const pts = wirePath(b, w), to = b.nodes.find((n) => n.id === w.to)!, last = pts.at(-1)!, d = line(isGate(to) ? [...pts, [last[0] + 6, last[1]]] : pts), v = vals.get(w.from) ?? null, on = sel?.k === 'wire' && sel.to === w.to && sel.pin === w.pin
          return <g key={`${w.to}-${w.pin}`} className={on ? 'bw on' : 'bw'}>{v === null ? <path d={d} className="wire open" /> : <Wire d={d} v={v} p={p(w.from)} />}
            <path d={d} className="hit" onPointerDown={(e) => { e.stopPropagation(); setPend(null); setSel({ k: 'wire', to: w.to, pin: w.pin }) }} /></g>
        })}
        {b.nodes.map((n) => {
          const v = vals.get(n.id) ?? null, on = sel?.k === 'node' && sel.id === n.id
          return <g key={n.id} className={`bn${on ? ' on' : ''}`} onPointerDown={(e) => downNode(e, n)}>
            {n.t === 'in' ? <><rect x={n.x - 30} y={n.y - 16} width="54" height="32" rx="7" className="ibox" /><text x={n.x - 15} y={n.y + 6}>{n.name}</text><rect x={n.x - 3} y={n.y - 11} width="22" height="22" rx="5" className={`ival v${v}`} /><text x={n.x + 8} y={n.y + 6} className="iv">{v}</text></>
              : n.t === 'out' ? <g transform={`translate(${n.x} ${n.y}) scale(.78)`}><circle r="30" fill="transparent" /><Lamp x={0} y={0} on={v === 1 && c >= 1} label={`${n.name}=${v ?? '?'}`} /></g>
                : <g transform={`translate(${n.x - GW / 2} ${n.y - GH / 2}) scale(${SCALE})`}><rect x="-6" y="-6" width="98" height="76" fill="transparent" /><GateShape op={n.t} /></g>}
          </g>
        })}
        {cur && <path d={line(cur.from.dir === 'out' ? route(pinAt(cur.from), cur.snap ? pinAt(cur.snap) : cur.at) : route(cur.snap ? pinAt(cur.snap) : cur.at, pinAt(cur.from)))} className={cur.snap ? 'draft ok' : 'draft'} />}
        {b.nodes.flatMap(pinsOf).map((q) => {
          const [px, py] = pinAt(q), same = (r?: Pin | null) => !!r && r.id === q.id && r.dir === q.dir && r.pin === q.pin
          const used = q.dir === 'in' ? !!source(b, q.id, q.pin) : b.wires.some((w) => w.from === q.id)
          const call = pend && pend.dir !== q.dir && pend.id !== q.id
          return <g key={`${q.id}${q.dir}${q.pin}`} className={`pin${used ? ' used' : ''}${same(pend) || same(cur?.snap) || same(cur?.from) ? ' on' : ''}${call ? ' call' : ''}`} onPointerDown={(e) => downPin(e, q)}><circle cx={px + (q.dir === 'in' ? -7 : 7)} cy={py} r={q.dir === 'in' ? 11 : 15} className="hit" /><circle cx={px} cy={py} r="4.6" /></g>
        })}
      </svg>
      <div className="tools">
        <button type="button" onClick={undo} disabled={!hist.length}>{t('আগের অবস্থা', 'Undo')}</button>
        <button type="button" onClick={remove} disabled={!sel}>{t('মুছো', 'Delete')}</button>
        {chosen && isGate(chosen) && chosen.t !== 'NOT' && <button type="button" onClick={() => setInputs(chosen.n === 2 ? 3 : 2)}>{chosen.n === 2 ? t('৩ ইনপুট', '3 inputs') : t('২ ইনপুট', '2 inputs')}</button>}
        <button type="button" className="clear" onClick={() => reset(START)}>{t('নতুন করে শুরু', 'Start over')}</button>
      </div>
      <p className="hint" aria-live="polite">{msg ? <b className="bad">{msg}</b> : pend ? t('এবার অন্য পাশের একটি পিন চাপো।', 'Now press a pin on the other side.') : t('পিন থেকে পিনে টেনে তার দাও, অথবা পরপর দুটি পিন চাপো। ইনপুটে চাপ দিলে 0/1 বদলায়।', 'Drag from pin to pin to add a wire, or press two pins in turn. Press an input to change 0/1.')}</p>
      <Readout b={b} lang={lang} />
      {ghost && <div className="ghost" style={{ left: ghost.x, top: ghost.y }}>{isOp(ghost.t) ? <svg viewBox="-12 -3 104 70"><GateShape op={ghost.t} /></svg> : label(ghost.t)}</div>}
    </div>
  )
}
const isOp = (k: Kind): k is Op => k !== 'in' && k !== 'out'

/** বর্তনী থেকে সমীকরণ, সরল রূপ ও সারণি */
function Readout({ b, lang }: { b: Board; lang: 'bn' | 'en' }) {
  const t = useT()
  const [table, setTable] = useState(false)
  const outs = b.nodes.filter((n) => n.t === 'out'), ex = outs.map((o) => [o, expression(b, o.id)] as const)
  const done = ex.filter((e): e is readonly [BNode, Node] => !!e[1])
  const names = [...new Set(done.flatMap(([, e]) => variables(e)))].sort(), vals = new Map(b.nodes.filter((n) => n.t === 'in').map((n) => [n.name, n.v ?? 0]))
  const open = b.nodes.filter((n) => n.t !== 'in' && Array.from({ length: n.n }).some((_, i) => !source(b, n.id, i))).length
  return <div className="readout">
    {!outs.length && <p>{t('আউটপুট না থাকলে সমীকরণ দেখানো যায় না। তালিকা থেকে একটি আউটপুট বসাও।', 'There is no output yet, so there is no equation. Add an output from the list.')}</p>}
    {ex.map(([o, e]) => { const s = e && variables(e).length <= 5 && toText(e).length < 160 ? simplify(e).end : null; return <p key={o.id} className="req"><b>{o.name} =</b> {e ? <><Expr node={e} />{s && toText(s).length < toText(e).length && <span className="simp-to"> = <Expr node={s} /> <small>{t('(সরল রূপ)', '(simplified)')}</small></span>}</> : <span className="soft">{t(`অসম্পূর্ণ, ${num(open, lang)}টি অংশের ইনপুট খালি`, `incomplete: ${open} part${open === 1 ? ' has' : 's have'} an empty input`)}</span>}</p> })}
    {done.length > 0 && names.length > 0 && names.length <= 5 && <><button type="button" className="link" aria-expanded={table} onClick={() => setTable(!table)}>{table ? t('সত্যক সারণি লুকাও', 'Hide truth table') : t('সত্যক সারণি দেখাও', 'Show truth table')}</button>
      {table && <div className="scrollx tall"><table className="tt tight"><thead><tr>{names.map((n) => <th key={n}>{n}</th>)}{done.map(([o]) => <th key={o.id}>{o.name}</th>)}</tr></thead><tbody>{combinations(names.length).map((r) => { const env = toEnv(names, r); return <tr key={r.join('')} className={names.every((n) => vals.get(n) === env[n]) ? 'now' : ''}>{r.map((q, i) => <td key={i}>{q}</td>)}{done.map(([o, e]) => <td key={o.id} className="o">{evaluate(e, env)}</td>)}</tr> })}</tbody></table></div>}</>}
  </div>
}

function Task({ task, i, b, hint, setHint, next }: { task: (typeof TASKS)[0]; i: number; b: Board; hint: boolean; setHint: (h: boolean) => void; next: (d: number) => void }) {
  const t = useT(), lang = useLang(), want = parse(task.e)
  const out = b.nodes.find((n) => n.t === 'out' && n.name === 'Y'), e = out ? expression(b, out.id) : null
  const gates = b.nodes.filter(isGate), wrong = !!task.only && gates.some((g) => g.t !== task.only)
  const ok = !!e && variables(e).length <= 6 && equivalent(e, want)
  let bad = ''
  if (e && !ok) { const v = [...new Set([...variables(e), ...variables(want)])].sort(), r = combinations(v.length).find((x) => evaluate(e, toEnv(v, x)) !== evaluate(want, toEnv(v, x))); if (r) bad = v.map((n, k) => `${n} = ${r[k]}`).join(', ') }
  return <div className={`task${ok && !wrong ? ' done' : ''}`}>
    <p><b>{num(i + 1, lang)}/{num(TASKS.length, lang)}</b> {task.only ? t(`শুধু ${task.only} দিয়ে বানাও: `, `Build with ${task.only} only: `) : t('এই সমীকরণের বর্তনী বানাও: ', 'Build the circuit for: ')}<span className="eq">Y = </span><Expr node={want} /></p>
    <p aria-live="polite">{ok && !wrong ? t(`হয়েছে। সব বিন্যাসে আউটপুট মিলেছে, গেট লেগেছে ${num(gates.length, lang)}টি।`, `Done. The output matches in every combination, with ${gates.length} gate${gates.length === 1 ? '' : 's'}.`)
      : ok ? t(`আউটপুট ঠিক, তবে শুধু ${task.only} গেট ব্যবহার করতে হবে।`, `The output is right, but only ${task.only} gates are allowed.`)
        : bad ? t(`এখনো মেলেনি। যেমন ${bad} হলে আউটপুট আলাদা।`, `Not yet. For example, the output differs when ${bad}.`) : hint ? <Hint x={task.hint} /> : t('বর্তনী সম্পূর্ণ হলেই নিজে থেকে মিলিয়ে দেখা হবে।', 'It is checked automatically once the circuit is complete.')}</p>
    <div className="tools"><button type="button" onClick={() => next(-1)}>{t('আগেরটি', 'Previous')}</button>{!ok && <button type="button" onClick={() => setHint(!hint)}>{t('ইঙ্গিত', 'Hint')}</button>}<button type="button" onClick={() => next(1)}>{t('পরেরটি', 'Next')}</button></div>
  </div>
}
const Hint = ({ x }: { x: Tx }) => { const t = useT(); return <Fmt s={t(x)} /> }
