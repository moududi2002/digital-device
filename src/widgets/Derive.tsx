import { useEffect, useMemo, useState } from 'react'
import { evaluate, parse, toEnv } from '../lib/logic'
import { num, useLang, useT, type Tx } from '../lib/i18n'
import { Eq, Fmt } from '../components/Fmt'
import { CASES, derive, maxterm, minterm, type Case, type CaseId } from '../content/derive'
import { reduced } from './parts'
import { Tabs } from './GateSim'

/** সত্যক সারণি → মিনটার্ম ও ম্যাক্সটার্ম → SOP ও POS → সরল সমীকরণ */
export function Derive({ id, check = false }: { id: CaseId; /** প্রতিটি সারিতে SOP ও POS এর মান দেখাও */ check?: boolean }) {
  const t = useT(), lang = useLang()
  const c: Case = CASES[id], d = useMemo(() => derive(c), [c]), O = c.out
  const last = 2 + Math.max(c.sop.length, c.pos.length)
  const [sel, setSel] = useState(() => d.rows.findIndex((x) => x.y))
  const [st, setSt] = useState(last)
  const [auto, setAuto] = useState(false)
  useEffect(() => { if (!auto) return; if (st >= last) { setAuto(false); return } const id = setTimeout(() => setSt(st + 1), st === 0 ? 1100 : 1500); return () => clearTimeout(id) }, [auto, st, last])
  const S = useMemo(() => [parse(d.sop), parse(d.pos)], [d])
  const cur = d.rows[sel], one = cur.y === 1
  const btn = <button type="button" className="link" onClick={() => { if (auto) { setAuto(false); setSt(last); return } if (reduced()) { setSt(st >= last ? 0 : st + 1); return } setSt(0); setAuto(true) }}>{auto ? t('পুরোটা দেখাও', 'Show everything') : st < last ? t(`পরের ধাপ (${num(st, lang)}/${num(last, lang)})`, `Next step (${st}/${last})`) : t('ধাপে ধাপে দেখাও', 'Show step by step')}</button>, wide = c.inputs.length === 3
  const col = (h: Tx, sub: Tx, first: string, steps: Case['sop'], cls: string) => (
    <div className={cls}><h5>{t(h)} <small>{t(sub)}</small>{wide && cls === 'sop' && btn}</h5>
      <div className="dl">{st >= 2 && [[first, null] as const, ...steps].map(([e, why], i) => st >= 2 + i && <div key={i} className={i === steps.length ? 'fin' : ''}><span>{i ? '=' : <Eq src={`${O} =`} />}</span><span><Eq src={e} />{why && <em><Fmt s={t(why)} /></em>}</span></div>)}</div></div>)
  return (
    <div className="derive">
      <table className="tt tight"><thead><tr>{c.inputs.map((x) => <th key={x}><Eq src={x} /></th>)}<th className="o"><Eq src={O} /></th><th>{t('মিনটার্ম', 'Minterm')}</th><th>{t('ম্যাক্সটার্ম', 'Maxterm')}</th>{check && <><th>SOP</th><th>POS</th><th>{t('মিল', 'Same')}</th></>}</tr></thead>
        <tbody>{d.rows.map(({ r, y }, i) => { const env = toEnv(c.inputs, r), v = S.map((e) => evaluate(e, env)); return (
          <tr key={r.join('')} className={`${y ? 'one' : 'zero'}${i === sel ? ' sel' : ''}`} onClick={() => setSel(i)}>{r.map((b, k) => <td key={k}>{b}</td>)}<td className="o">{y}</td>
            <td>{y && st >= 1 ? <Eq src={minterm(c.inputs, r)} /> : ''}</td><td>{!y && st >= 1 ? <Eq src={maxterm(c.inputs, r)} /> : ''}</td>
            {check && <><td>{v[0]}</td><td>{v[1]}</td><td className={v[0] === y && v[1] === y ? 'yes' : 'no'}>{v[0] === y && v[1] === y ? '✓' : '✗'}</td></>}</tr>) })}</tbody></table>
      <p className="dw" aria-live="polite"><Eq src={O} /> = {cur.y}: {t(one ? 'মিনটার্ম নাও। ' : 'ম্যাক্সটার্ম নাও। ', one ? 'take the minterm. ' : 'take the maxterm. ')}
        {cur.r.map((b, k) => <span key={k}><Eq src={`${c.inputs[k]} = ${b}`} /> → <Eq src={c.inputs[k] + ((b === 1) === one ? '' : "'")} />{k < cur.r.length - 1 ? ', ' : ''}</span>)}{t('। ', '. ')}
        {cur.r.length > 1 && t(one ? 'গুণ করলে ' : 'যোগ করলে ', one ? 'Multiplied: ' : 'Added: ')}{cur.r.length > 1 && <Eq src={one ? minterm(c.inputs, cur.r) : maxterm(c.inputs, cur.r)} />}</p>
      <div className={wide ? 'dcols one' : 'dcols'}>
        {col(['SOP', 'SOP'], [`${O.replace('_', '')} = 1 এর সারি যোগ`, `add rows with ${O.replace('_', '')} = 1`], d.sop, c.sop, 'sop')}
        {col(['POS', 'POS'], [`${O.replace('_', '')} = 0 এর সারি গুণ`, `multiply rows with ${O.replace('_', '')} = 0`], d.pos, c.pos, 'pos')}
      </div>
      {!wide && btn}
    </div>
  )
}
const TAB: Record<string, CaseId[]> = { dec: ['dec-0', 'dec-1', 'dec-2', 'dec-3'], gates: ['NOT', 'OR', 'AND', 'NAND', 'NOR', 'XOR', 'XNOR'] }
export function DeriveTabs({ set }: { set: keyof typeof TAB }) {
  const [k, setK] = useState(TAB[set][0])
  return <><Tabs items={TAB[set].map((x) => [x, set === 'gates' ? x : 'D' + '₀₁₂₃'[+x.slice(-1)]])} value={k} onChange={setK} /><Derive key={k} id={k} check={set === 'gates'} /></>
}
