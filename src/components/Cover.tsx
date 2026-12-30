import { useMemo } from 'react'
import { useT } from '../lib/i18n'
import { GateShape } from '../widgets/parts'
import type { Op } from '../lib/logic'

const W = 690, H = 800

/** নকশিকাঁথার পাড়: AND, OR, NOT প্রতীক সেলাইয়ের ফোঁড়ে গাঁথা */
function Border() {
  const items = useMemo(() => {
    const ops: Op[] = ['AND', 'OR', 'NOT']
    const out: { x: number; y: number; r: number; op: Op }[] = []
    const side = (n: number, at: (i: number) => [number, number], r: number) => { for (let i = 0; i < n; i++) { const [x, y] = at(i); out.push({ x, y, r, op: ops[i % 3] }) } }
    const m = 48, nx = 9, ny = 11, sx = (W - 2 * m - 60) / (nx - 1), sy = (H - 2 * m - 60) / (ny - 1)
    side(nx, (i) => [m + 30 + i * sx, m], 0); side(ny, (i) => [W - m, m + 30 + i * sy], 90)
    side(nx, (i) => [W - m - 30 - i * sx, H - m], 180); side(ny, (i) => [m, H - m - 30 - i * sy], 270)
    return out
  }, [])
  return (
    <g>
      {[24, 72].map((k, i) => <rect key={k} x={k} y={k} width={W - 2 * k} height={H - 2 * k} rx={i ? 2 : 6} className="kantha" />)}
      {items.map((o, i) => <g key={i} transform={`translate(${o.x} ${o.y}) rotate(${o.r}) scale(.42) translate(-40 -32)`} className="motif"><path d="M-26 32H0" /><GateShape op={o.op} /></g>)}
    </g>
  )
}
/** আট পাপড়ির ফুল; প্রতিটি পাপড়ি একটি AND গেট */
function Flower({ r = 1 }: { r?: number }) {
  return (
    <g transform={`scale(${r})`} className="flower">
      {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`rotate(${i * 45 - 90}) translate(34 0)`}><path d="M0 -17H22A17 17 0 0 1 22 17H0Z" /><path d="M39 0H60" /><circle cx="65" r="4.5" className={i % 2 ? 'z' : 'o'} /></g>)}
      <circle r="25" /><circle r="17" /><text y="7">{'0 1'}</text>
    </g>
  )
}

export function Cover({ onOpen }: { onOpen: () => void }) {
  const t = useT()
  return (
    <div className="cover"><div className="cover-in">
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden><Border /><g transform={`translate(${W / 2} 545)`}><Flower r={1.25} /></g></svg>
      <div className="cover-t">
        <p>{t('তথ্য ও যোগাযোগ প্রযুক্তি', 'Information and Communication Technology')}<br />{t('একাদশ-দ্বাদশ শ্রেণি', 'Classes XI–XII')}</p>
        <h1><span>{t('ডিজিটাল ডিভাইস', 'Digital Devices')}</span><small>{t('Digital Devices', 'ডিজিটাল ডিভাইস')}</small></h1>
        <p>{t('তৃতীয় অধ্যায় (দ্বিতীয় অংশ)', 'Chapter 3 (Part 2)')}</p>
      </div>
      <button type="button" className="open" onClick={onOpen}>{t('বই খোলো', 'Open the book')}</button>
    </div></div>
  )
}
export const Inside = () => <div className="inside"><svg viewBox={`0 0 ${W} ${H}`} aria-hidden preserveAspectRatio="xMidYMid slice"><defs><pattern id="ep" width="172" height="200" patternUnits="userSpaceOnUse"><g transform="translate(86 100)"><Flower r={0.9} /></g></pattern></defs><rect width={W} height={H} fill="url(#ep)" /></svg></div>
export function Back() {
  const t = useT()
  return <div className="cover back"><div className="cover-in"><svg viewBox={`0 0 ${W} ${H}`} aria-hidden><Border /><g transform={`translate(${W / 2} 340)`}><Flower /></g></svg><p className="back-t">{t('HSC ICT, তৃতীয় অধ্যায় (দ্বিতীয় অংশ)', 'HSC ICT, Chapter 3 (Part 2)')}</p></div></div>
}
