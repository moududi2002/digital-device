import { useState } from 'react'
import type { Block, GateWidget, Mcq, UniWidget, Widget } from '../content/types'
import { num, useLang, useT, type Tx } from '../lib/i18n'
import type { Op } from '../lib/logic'
import { Eq, Fmt } from './Fmt'
import { Figure, GateShape } from '../widgets/parts'
import { GateSim, SwitchLamp, eqOf } from '../widgets/GateSim'
import { Combos, Compare, ConstVar, Evaluator, TrueFalse, VoltageMeter } from '../widgets/Basics'
import { BarBreaker, DeMorgan, DualMaker, Proof, Simplifier, TheoremTry } from '../widgets/Laws'
import { EqToTable, Equiv, FillTable, GateWall, Mystery, Pattern, TableToEq } from '../widgets/Truth'
import { Builder } from '../widgets/Builder'
import { Cover, Equivalence, Forms, Multi, StepCircuit, SwapGate } from '../widgets/Convert'
import { Adder, ColumnAdd, Parallel, Race, SerialAdder, TwoHalf } from '../widgets/Adders'
import { Counter, ModRing, ParallelReg, ShiftReg } from '../widgets/Registers'
import { ModelTest } from '../widgets/ModelTest'
import { Chain, Decoder, Encoder } from '../widgets/Devices'
import { FFSymbols, FlipFlop, Latch, Predict } from '../widgets/FlipFlops'
import { GateSignal, GateSymbols } from '../widgets/Gates'
import { Derive, DeriveTabs } from '../widgets/Derive'
import type { CaseId } from '../content/derive'
import { UniGate, UniLab, UniNots } from '../widgets/Universal'
import type { Uni } from '../lib/universal'
import { PROOFS } from '../content/proofs'
import { LAWTABLE, type LawGroup } from '../content/lawtable'

const HalfTabs = () => { const t = useT(); return <Adder kinds={[['ha', t('XOR ও AND', 'XOR and AND')], ['ha-basic', t('মৌলিক গেট', 'Basic gates')]]} /> }

const STEPS: Tx[] = [['সংজ্ঞা', 'Definition'], ['প্রতীক', 'Symbol'], ['লাইভ সার্কিট ও সত্যক সারণি', 'Live circuit and truth table'], ['সমীকরণ', 'Equation'], ['সুইচিং সার্কিট', 'Switching circuit'], ['ডিজিটাল সিগন্যাল', 'Digital signal']]
/** sym-OR, swt-OR, sig-OR, dv-ha-S, dvc-OR */
function gateWidget(w: string) {
  const i = w.indexOf('-'), k = w.slice(0, i), v = w.slice(i + 1)
  return k === 'sym' ? <GateSymbols op={v as Op} /> : k === 'swt' ? <SwitchLamp op={v as Op} /> : k === 'sig' ? <GateSignal op={v as Op} /> : k === 'dvs' ? <DeriveTabs set={v} /> : k === 'dv' || k === 'dvc' ? <Derive id={v as CaseId} check={k === 'dvc'} /> : null
}
type Plain = Exclude<Widget, UniWidget | GateWidget>
const WIDGETS: Record<Plain, () => React.JSX.Element> = {
  volt: () => <VoltageMeter />, tf: () => <TrueFalse />, cmp: () => <Compare />, cv: () => <ConstVar />, combos: () => <Combos />,
  eval: () => <Evaluator />, puzzle: () => <Evaluator start="A.B + B.C + A.C" samples={[]} hint={false} />,
  th: () => <TheoremTry />, dual: () => <DualMaker />, dm: () => <DeMorgan />, bar: () => <BarBreaker />,
  preg: () => <ParallelReg />, sreg: () => <ShiftReg />, ring: () => <ModRing />, ripple: () => <Counter kind="ripple" />, sync: () => <Counter kind="sync" />, model: () => <ModelTest />,
  simp3: () => <Simplifier samples={["(A+B).(A+B').(A'+C)", "A.B.C+A.B'.C+A'", "(A'+C)'+(B+D')'", "C.(B+C).(A+B+C)", "(A.B+C).(A.B+D)", "(A+B)'+A'.B'.C"]} />,
  coladd: () => <ColumnAdd />, ha: () => <HalfTabs />, fa: () => <Adder kinds={[['fa', '']]} />, twoha: () => <TwoHalf />, par: () => <Parallel />, ser: () => <SerialAdder />, race: () => <Race />,
  'ha-nand': () => <Adder kinds={[['ha-nand', '']]} />, 'ha-nor': () => <Adder kinds={[['ha-nor', '']]} />, 'fa-nand': () => <Adder kinds={[['fa-nand', '']]} />, 'fa-nor': () => <Adder kinds={[['fa-nor', '']]} />,
  enc4: () => <Encoder w={2} />, enc8: () => <Encoder w={3} />, dec4: () => <Decoder w={2} />, dec8: () => <Decoder w={3} />, chain: () => <Chain />, latch: () => <Latch />, ffsym: () => <FFSymbols />, predict: () => <Predict />,
  'ff-SR': () => <FlipFlop type="SR" />, 'ff-D': () => <FlipFlop type="D" />, 'ff-JK': () => <FlipFlop type="JK" />, 'ff-T': () => <FlipFlop type="T" />,
  cover: () => <Cover />, forms: () => <Forms />, builder: () => <Builder />, swap: () => <SwapGate />, equal: () => <Equivalence />, multi: () => <Multi />,
  stepb: () => <StepCircuit dir="build" list={["A'.B+C", "(A+B.C')'.B'", "A'.B.C+A.B'.C+A.B.C'"]} />, stept: () => <StepCircuit dir="trace" list={["(A'+B).C", "(A'.B+B'.C')'", "((A+B)'.(B+C)')'"]} />,
  nots: () => <UniNots />, t2e2: () => <TableToEq vars={2} />,
  nandp: () => <EqToTable start="((A.A)'.(B.B)')'" samples={[]} />,
  e2t: () => <EqToTable />, t2e: () => <TableToEq />, pattern: () => <Pattern />, fill: () => <FillTable />, wall: () => <GateWall />, mystery: () => <Mystery />,
  'g3-AND': () => <GateSim op="AND" three />, 'g3-OR': () => <GateSim op="OR" three />, 'g3-NOT': () => <GateSim op="NOT" />, 'g3-NAND': () => <GateSim op="NAND" three />, 'g3-NOR': () => <GateSim op="NOR" three />, 'g3-XOR': () => <GateSim op="XOR" three />, 'g3-XNOR': () => <GateSim op="XNOR" three />,
  'eq-NAND': () => <Equiv op="NAND" />, 'eq-NOR': () => <Equiv op="NOR" />, 'eq-XOR': () => <Equiv op="XOR" />, 'eq-XNOR': () => <Equiv op="XNOR" />,
  'pf-a3': () => <Proof items={PROOFS.a3} />, 'pf-a': () => <Proof items={PROOFS.a} />, 'pf-d2': () => <Proof items={PROOFS.d2} />, 'pf-d3': () => <Proof items={PROOFS.d3} />,
  simp: () => <Simplifier />, simp2: () => <Simplifier samples={["(A+B+C')'.B'.C", "A.B.C' + A.B'.C' + A.B", "A.B + A'.C + B.C"]} />,
  'sw-AND': () => <SwitchLamp op="AND" />, 'sw-OR': () => <SwitchLamp op="OR" />, 'sw-NOT': () => <SwitchLamp op="NOT" />,
  'gate-AND': () => <GateSim op="AND" />, 'gate-OR': () => <GateSim op="OR" />, 'gate-NOT': () => <GateSim op="NOT" />,
}

function Step({ n }: { n: number }) { const t = useT(), lang = useLang(); return <h4 className="step"><i>{lang === 'bn' ? '০' : '0'}{num(n, lang)}</i>{t(STEPS[n - 1])}</h4> }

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

const SYM: [Op, Tx, Tx][] = [
  ['AND', ['অ্যান্ড', 'অ্যান্ড'], ['সব ইনপুট 1', 'every input is 1']], ['OR', ['অর', 'অর'], ['অন্তত একটি ইনপুট 1', 'at least one input is 1']], ['NOT', ['নট', 'নট'], ['ইনপুট 0', 'the input is 0']],
  ['NAND', ['ন্যান্ড', 'ন্যান্ড'], ['অন্তত একটি ইনপুট 0', 'at least one input is 0']], ['NOR', ['নর', 'নর'], ['সব ইনপুট 0', 'every input is 0']],
  ['XOR', ['এক্স-অর', 'এক্স-অর'], ['ইনপুট দুটি আলাদা', 'the inputs differ']], ['XNOR', ['এক্স-নর', 'এক্স-নর'], ['ইনপুট দুটি সমান', 'the inputs are equal']],
]
function SymbolTable() {
  const t = useT()
  return <table className="tbl symtab"><thead><tr><th>{t('গেট', 'Gate')}</th><th>{t('প্রতীক', 'Symbol')}</th><th>{t('সমীকরণ', 'Equation')}</th><th>{t('আউটপুট 1 যখন', 'Output is 1 when')}</th></tr></thead>
    <tbody>{SYM.map(([op, n, w]) => <tr key={op}><td><b>{op}</b> <small>{t(n)}</small></td><td><svg viewBox="-16 -3 112 70" aria-hidden>{op === 'NOT' ? <path d="M-16 32H4" className="wire-v" /> : <path d="M-16 16H8M-16 48H8" className="wire-v" />}<GateShape op={op} /></svg></td><td><Eq src={'Y = ' + eqOf(op, ['A', 'B'])} /></td><td>{t(w)}</td></tr>)}</tbody></table>
}

/** নাম ও শিরোনাম সব সময় দুই ভাষায়; নির্বাচিত ভাষাটি আগে */
function LawTable({ g }: { g: LawGroup }) {
  const lang = useLang(), i = lang === 'bn' ? 0 : 1, T = LAWTABLE[g]
  const both = (x: readonly [string, string]) => <>{x[i]}<small lang={i ? 'bn' : 'en'}>{x[1 - i]}</small></>
  return (
    <div className="lawtable">
      <h3>{T.title[i]} <small>({T.title[1 - i]})</small></h3>
      <table className="tbl"><thead><tr>{T.cols.map((c) => <th key={c[1]}>{both(c)}</th>)}</tr></thead>
        <tbody>{T.rows.map((r, k) => <tr key={k}>{r.name && <td className="nm">{both(r.name)}</td>}{r.f.map((f, m) => <td key={m} colSpan={r.name && r.f.length === 1 ? 2 : 1}>{f.map((e) => <div key={e}><Eq src={e} /></div>)}</td>)}</tr>)}</tbody></table>
    </div>)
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
    case 'sym': return <SymbolTable />
    case 'step': return <Step n={b.n} />
    case 'laws': return <>{b.g.map((g) => <LawTable key={g} g={g} />)}</>
    case 'prf': return <div className="prf">{b.x.map(([e, r], i) => <div key={i}><span className="lhs">{i > 0 && '='}</span><Eq src={e} />{r && <em>{<Fmt s={t(r)} />}</em>}</div>)}</div>
    case 'tbl': return (
      <table className={b.mono ? 'tbl mono' : 'tbl'}>
        <thead><tr>{b.head.map((h, i) => <th key={i}><Fmt s={t(h)} /></th>)}</tr></thead>
        <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, k) => <td key={k}><Fmt s={t(c)} /></td>)}</tr>)}</tbody>
      </table>)
    case 'w': {
      const [k, m, op] = b.w.split(':')
      if (m) return <Figure cap={b.cap}>{k === 'ul' ? <UniLab fixed={m as Uni} start={m === 'NAND' ? "A.B + C'" : '(A+B).C'} /> : <UniGate mode={m as Uni} op={(op ?? (m === 'NAND' ? 'XOR' : 'XNOR')) as Op} four={k === 'u4'} />}</Figure>
      const G = gateWidget(b.w); if (G) return <Figure cap={b.cap}>{G}</Figure>
      const W = WIDGETS[b.w as Plain]; return <Figure cap={b.cap}><W /></Figure> }
    case 'mcq': return <Quiz items={b.x} from={b.from} />
    case 'qa': return <div className="qa">{b.x.map((x, i) => <details key={i}><summary><Fmt s={t(x.q)} /></summary><p><Fmt s={t(x.a)} /></p></details>)}</div>
    case 'cq': return (
      <div className="cq"><p className="stem"><Fmt s={t(b.x.stem)} /></p>
        <div className="qa">{b.x.parts.map((x, i) => <details key={i}><summary><Fmt s={t(x.q)} /></summary><p><Fmt s={t(x.a)} /></p></details>)}</div></div>)
  }
}
