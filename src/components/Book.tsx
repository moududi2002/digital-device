import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState, type CSSProperties, type PointerEvent as PE } from 'react'
import { PAGES } from '../content/book'
import { reduced } from '../widgets/parts'
import { PageView } from './PageView'

export interface BookApi { go: (page: number) => void; step: (d: 1 | -1) => void }
interface Turn { to: number; q: number }

const ease = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2)

/**
 * পৃষ্ঠা উল্টানো।  pos = কতগুলো পাতা বামে গেছে (দুই পৃষ্ঠার বিন্যাসে), অথবা পৃষ্ঠা নম্বর (এক পৃষ্ঠায়)।
 * q = ঘুরন্ত পাতার অবস্থান: 0 ডানে শোয়ানো, 1 বামে শোয়ানো।
 */
export const Book = forwardRef<BookApi, { page: number; onPage: (p: number) => void; spread: boolean; pw: number; ph: number; fs: number }>(
  function Book({ page, onPage, spread, pw, ph, fs }, ref) {
    const N = PAGES.length
    const max = spread ? N / 2 : N - 1
    const pos = spread ? Math.ceil(page / 2) : page
    const [turn, setTurn] = useState<Turn | null>(null)
    const live = useRef({ pos, turn, busy: false }); live.current.pos = pos; live.current.turn = turn
    const raf = useRef(0)
    const box = useRef<HTMLDivElement>(null)
    const drag = useRef<{ x: number; y: number; id: number; on: boolean; edge: boolean; t: number; dir: 0 | 1 | -1; dx: number } | null>(null)

    const pageAt = useCallback((k: number) => (spread ? Math.max(0, 2 * k - 1) : k), [spread])

    /** q থেকে শেষ অবস্থানে নেয়; commit হলে পৃষ্ঠা বদলায় */
    const settle = useCallback((to: number, q0: number, commit: boolean, target?: number) => {
      const fwd = to > live.current.pos
      const end = commit === fwd ? 1 : 0
      const finish = () => { live.current.busy = false; setTurn(null); if (commit) onPage(target ?? pageAt(to)) }
      cancelAnimationFrame(raf.current)
      if (reduced()) return finish()
      live.current.busy = true
      const cover = spread && (Math.min(to, live.current.pos) === 0 || Math.max(to, live.current.pos) === max)
      const ms = (spread ? (cover ? 1150 : 780) : 460) * Math.max(0.35, Math.abs(end - q0))
      const t0 = performance.now()
      const tick = (now: number) => {
        const x = Math.min(1, Math.max(0, (now - t0) / ms))
        if (x >= 1) return finish()
        setTurn({ to, q: q0 + (end - q0) * ease(x) })
        raf.current = requestAnimationFrame(tick)
      }
      setTurn({ to, q: q0 })
      raf.current = requestAnimationFrame(tick)
    }, [max, onPage, pageAt, spread])

    const goPos = useCallback((to: number, target?: number) => {
      if (live.current.busy || drag.current?.on) return
      const p = live.current.pos
      if (to < 0 || to > max) return
      if (to === p) { if (target !== undefined) onPage(target); return }
      settle(to, to > p ? 0 : 1, true, target)
    }, [max, onPage, settle])

    useImperativeHandle(ref, () => ({
      go: (pg) => goPos(spread ? Math.ceil(pg / 2) : pg, pg),
      step: (d) => goPos(live.current.pos + d),
    }), [goPos, spread])
    const go = useCallback((pg: number) => goPos(spread ? Math.ceil(pg / 2) : pg, pg), [goPos, spread])

    useEffect(() => { cancelAnimationFrame(raf.current); live.current.busy = false; drag.current = null; setTurn(null) }, [spread])
    useEffect(() => () => cancelAnimationFrame(raf.current), [])
    // দুই আঙুলে জুম করা থাকলে আঙুল টানা মানে পাতা সরিয়ে দেখা, উল্টানো নয়
    const [zoomed, setZoomed] = useState(false)
    useEffect(() => {
      const v = window.visualViewport; if (!v) return
      const f = () => setZoomed(v.width < document.documentElement.clientWidth * 0.96)
      f(); v.addEventListener('resize', f); return () => v.removeEventListener('resize', f)
    }, [])

    // ── টেনে উল্টানো
    const qOf = (dx: number, dir: 1 | -1) => {
      const far = Math.min(1, Math.max(0, (dir === 1 ? -dx : dx) / (spread ? 2 * pw : pw)))
      const a = spread ? Math.acos(1 - 2 * far) / Math.PI : far
      return dir === 1 ? a : 1 - a
    }
    const down = (e: PE) => {
      const was = drag.current // দ্বিতীয় আঙুল: জুম শুরু, উল্টানো বাতিল
      if (was) { drag.current = null; if (was.on) settle(pos + was.dir, qOf(was.dx, was.dir as 1 | -1), false); return }
      if (zoomed && e.pointerType !== 'mouse') return
      if (live.current.busy || (e.pointerType === 'mouse' && e.button !== 0)) return
      if ((e.target as Element).closest('button,input,a,summary,[data-nodrag]')) return
      const r = box.current!.getBoundingClientRect()
      const zone = Math.max(44, pw * 0.085)
      const edge = e.clientX - r.left < zone || r.right - e.clientX < zone
      if (e.pointerType === 'mouse' && !edge) return
      if (e.pointerType === 'mouse') e.preventDefault()
      drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId, on: false, edge, t: performance.now(), dir: 0, dx: 0 }
    }
    const move = (e: PE) => {
      const d = drag.current
      if (!d || d.id !== e.pointerId) return
      const dx = e.clientX - d.x, dy = e.clientY - d.y
      if (!d.on) {
        if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { drag.current = null; return }
        if (Math.abs(dx) < 9) return
        const dir = dx < 0 ? 1 : -1
        if (pos + dir < 0 || pos + dir > max) { drag.current = null; return }
        d.on = true; d.dir = dir; box.current!.setPointerCapture(d.id)
      }
      d.dx = dx
      setTurn({ to: pos + d.dir, q: qOf(dx, d.dir as 1 | -1) })
    }
    const up = (e: PE) => {
      const d = drag.current
      drag.current = null
      if (!d || d.id !== e.pointerId) return
      if (!d.on) { // কিনারায় শুধু ক্লিক
        if (d.edge && e.type === 'pointerup' && e.pointerType === 'mouse') { const r = box.current!.getBoundingClientRect(); goPos(pos + (d.x > r.left + r.width / 2 ? 1 : -1)) }
        return
      }
      const dir = d.dir as 1 | -1, far = (dir === 1 ? -d.dx : d.dx) / pw, fast = far > 0.08 && performance.now() - d.t < 280
      settle(pos + dir, qOf(d.dx, dir), e.type === 'pointerup' && (far > (spread ? 0.6 : 0.3) || fast))
    }

    // ── কোন পৃষ্ঠা কোথায়
    type Slot = { p: number; side: 'l' | 'r'; z: number; angle: number; shade: number }
    const slots: Slot[] = []
    const add = (p: number, side: 'l' | 'r', z: number, angle = 0, shade = 0) => { if (p >= 0 && p < N && !slots.some((s) => s.p === p)) slots.push({ p, side, z, angle, shade }) }
    let lean = pos
    if (!turn) { if (spread) { add(2 * pos - 1, 'l', 1); add(2 * pos, 'r', 1) } else add(pos, 'r', 1) }
    else {
      const lo = Math.min(pos, turn.to), hi = Math.max(pos, turn.to), q = turn.q, ang = q * 180
      lean = lo + (hi - lo) * q
      if (spread) {
        const lift = Math.sin(q * Math.PI)
        if (ang < 90) add(2 * lo, 'r', 5, -ang, lift * 0.35); else add(2 * hi - 1, 'l', 5, 180 - ang, lift * 0.35)
        add(2 * lo - 1, 'l', 1, 0, ang > 90 ? lift * 0.3 : 0); add(2 * hi, 'r', 1, 0, ang < 90 ? lift * 0.3 : 0)
      } else { add(lo, 'r', 5, -q * 105, q * 0.25); add(hi, 'r', 1, 0, (1 - q) * 0.25) }
    }
    const closed = spread ? Math.max(0, 1 - lean) * -0.5 + Math.max(0, lean - (max - 1)) * 0.5 : 0
    const left = spread ? lean / max : 0
    const open = spread && lean > 0 && lean < max

    return (
      <div className={spread ? 'book spread' : 'book single'} style={{ width: spread ? 2 * pw : pw, height: ph, transform: `translateX(${closed * pw}px)`, '--fs': `${fs}px` } as CSSProperties}>
        {spread && <><i className="edges l" style={{ width: open || lean >= 1 ? 3 + left * 9 : 0, right: '50%', marginRight: pw - 1 }} /><i className="edges r" style={{ width: lean <= max - 1 ? 3 + (1 - left) * 9 : 0, left: '50%', marginLeft: pw - 1 }} /></>}
        <div ref={box} className={zoomed ? 'leaves zoomed' : 'leaves'} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          {slots.map((s) => (
            <article key={s.p} className={`leaf ${s.side}`} aria-hidden={s.z === 5 || undefined} style={{ width: pw, height: ph, left: s.side === 'r' && spread ? pw : 0, zIndex: s.z, transform: s.angle ? `perspective(${pw * 4}px) rotateY(${s.angle}deg)` : undefined }}>
              <PageView i={s.p} go={go} />
              {s.shade > 0 && <i className="shade" style={{ opacity: s.shade }} />}
            </article>))}
        </div>
      </div>
    )
  })
