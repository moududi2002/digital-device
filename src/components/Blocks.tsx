import { useState } from 'react'
import type { Block, Mcq, Widget } from '../content/types'
import { num, useLang, useT } from '../lib/i18n'
import { Eq, Fmt } from './Fmt'
import { Figure } from '../widgets/parts'
import { GateSim, SwitchLamp } from '../widgets/GateSim'
import { Combos, Compare, ConstVar, Evaluator, TrueFalse, VoltageMeter } from '../widgets/Basics'
import { BarBreaker, DeMorgan, DualMaker, Proof, Simplifier, TheoremTry } from '../widgets/Laws'
import { PROOFS } from '../content/proofs'

const WIDGETS: Record<Widget, () => React.JSX.Element> = {
  volt: () => <VoltageMeter />, tf: () => <TrueFalse />, cmp: () => <Compare />, cv: () => <ConstVar />, combos: () => <Combos />,
  eval: () => <Evaluator />, puzzle: () => <Evaluator start="A.B + B.C + A.C" samples={[]} hint={false} />,
  th: () => <TheoremTry />, dual: () => <DualMaker />, dm: () => <DeMorgan />, bar: () => <BarBreaker />,
  'pf-a': () => <Proof items={PROOFS.a} />, 'pf-d2': () => <Proof items={PROOFS.d2} />, 'pf-d3': () => <Proof items={PROOFS.d3} />,
  simp: () => <Simplifier />, simp2: () => <Simplifier samples={["(A+B+C')'.B'.C", "A.B.C' + A.B'.C' + A.B", "A.B + A'.C + B.C"]} />,
  'sw-AND': () => <SwitchLamp op="AND" />, 'sw-OR': () => <SwitchLamp op="OR" />, 'sw-NOT': () => <SwitchLamp op="NOT" />,
  'gate-AND': () => <GateSim op="AND" />, 'gate-OR': () => <GateSim op="OR" />, 'gate-NOT': () => <GateSim op="NOT" />,
}

function Quiz({ items, from = 1 }: { items: Mcq[]; from?: number }) {
  const t = useT(), lang = useLang()
  const [ans, setAns] = useState<(number | undefined)[]>([])
  const done = items.filter((_, i) => ans[i] !== undefined).length
  const right = items.filter((q, i) => ans[i] === q.a).length
  const L = lang === 'bn' ? 'কখগঘ' : 'abcd'
  return (
    <div className="quiz">
      {items.map((q, i) => {
        const p = ans[i], shown = p !== undefined
        return (
          <div className="mcq" key={i} role="group" aria-label={t(`প্রশ্ন ${num(i + from, lang)}`, `Question ${i + from}`)}>
            <p className="q"><span>{num(i + from, lang)}.</span> <Fmt s={t(q.q)} /></p>
            <div className="opts">{q.o.map((o, k) => (
              <button type="button" key={k} disabled={shown} className={shown ? (k === q.a ? 'ok' : k === p ? 'bad' : '') : ''} onClick={() => setAns((x) => { const n = [...x]; n[i] = k; return n })}>
                <span>{[...L][k]}</span> <Fmt s={t(o)} />
              </button>))}</div>
            {shown && <p className={p === q.a ? 'fb ok' : 'fb bad'} role="status"><b>{p === q.a ? t('সঠিক।', 'Correct.') : t('ভুল।', 'Not right.')}</b> <Fmt s={t(q.w)} /></p>}
          </div>)
      })}
      {done > 0 && <p className="score">{t(`${num(done, lang)}টির মধ্যে ${num(right, lang)}টি সঠিক।`, `${right} of ${done} correct.`)} <button type="button" className="link" onClick={() => setAns([])}>{t('আবার দাও', 'Try again')}</button></p>}
    </div>
  )
}

export function BlockView({ b }: { b: Block }) {
  const t = useT()
  switch (b.t) {
    case 'h': return <h3><Fmt s={t(b.x)} /></h3>
    case 'p': return <p><Fmt s={t(b.x)} /></p>
    case 'def': return <p className="def"><Fmt s={t(b.x)} /></p>
    case 'exam': return <p className="exam"><b>{t('পরীক্ষার জন্য', 'For the exam')}</b> <Fmt s={t(b.x)} /></p>
    case 'sum': return <p className="sum"><b>{t('সারকথা', 'Summary')}</b> <Fmt s={t(b.x)} /></p>
    case 'ul': return <ul>{b.x.map((x, i) => <li key={i}><Fmt s={t(x)} /></li>)}</ul>
    case 'ol': return <ol>{b.x.map((x, i) => <li key={i}><Fmt s={t(x)} /></li>)}</ol>
    case 'eq': return <div className="eqs">{b.x.map((x, i) => <div key={i}><Eq src={x} /></div>)}</div>
    case 'prf': return <div className="prf">{b.x.map(([e, r], i) => <div key={i}><span className="lhs">{i > 0 && '='}</span><Eq src={e} />{r && <em>{<Fmt s={t(r)} />}</em>}</div>)}</div>
    case 'tbl': return (
      <table className={b.mono ? 'tbl mono' : 'tbl'}>
        <thead><tr>{b.head.map((h, i) => <th key={i}><Fmt s={t(h)} /></th>)}</tr></thead>
        <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, k) => <td key={k}><Fmt s={t(c)} /></td>)}</tr>)}</tbody>
      </table>)
    case 'w': { const W = WIDGETS[b.w]; return <Figure cap={b.cap}><W /></Figure> }
    case 'mcq': return <Quiz items={b.x} from={b.from} />
    case 'qa': return <div className="qa">{b.x.map((x, i) => <details key={i}><summary><Fmt s={t(x.q)} /></summary><p><Fmt s={t(x.a)} /></p></details>)}</div>
    case 'cq': return (
      <div className="cq"><p className="stem"><Fmt s={t(b.x.stem)} /></p>
        <div className="qa">{b.x.parts.map((x, i) => <details key={i}><summary><Fmt s={t(x.q)} /></summary><p><Fmt s={t(x.a)} /></p></details>)}</div></div>)
  }
}
