import { useId, useMemo, useState } from 'react'
import { combinations, evalSteps, evaluate, parse, ParseError, substitute, toEnv, variables, type Bit, type Env, type Node } from '../lib/logic'
import { num, useLang, useT, type Tx } from '../lib/i18n'
import { Expr } from '../components/Fmt'
import { Lamp, Toggle } from './parts'
import { Tabs } from './GateSim'

/** ভোল্টেজ → লজিক মান */
export function VoltageMeter() {
  const t = useT()
  const [v, setV] = useState(0.4)
  const s = v <= 0.8 ? 0 : v >= 2 ? 1 : null
  const id = useId()
  return (
    <div className="volt">
      <div className="volt-top">
        <svg viewBox="-34 -34 68 68" width="68" aria-hidden><Lamp x={0} y={0} on={s === 1} /></svg>
        <label htmlFor={id}>{t('ভোল্টেজ', 'Voltage')} <b>{v.toFixed(1)} V</b></label>
        <output className={s === null ? 'bitbox none' : `bitbox v${s}`}>{s ?? '?'}</output>
      </div>
      <div className="volt-bar" aria-hidden><i style={{ width: '16%' }}>0</i><i style={{ width: '24%' }} /><i style={{ width: '60%' }}>1</i></div>
      <input id={id} type="range" min="0" max="5" step="0.1" value={v} onChange={(e) => setV(+e.target.value)} />
      <p className="why" aria-live="polite">{s === 0 ? t('0 থেকে 0.8 ভোল্ট: সার্কিট এটিকে 0 হিসেবে পড়ে।', '0 to 0.8 volts: the circuit reads this as 0.') : s === 1 ? t('2 থেকে 5 ভোল্ট: সার্কিট এটিকে 1 হিসেবে পড়ে।', '2 to 5 volts: the circuit reads this as 1.') : t('0.8 ও 2 ভোল্টের মাঝখানে কোনো নির্দিষ্ট লজিক মান নেই। ভালো সার্কিট এই এলাকা এড়িয়ে চলে।', 'Between 0.8 and 2 volts there is no defined logic value. A good circuit stays out of this region.')}</p>
    </div>
  )
}

const LINES: { s: Tx; a: 0 | 1 | 2; w: Tx }[] = [
  { s: ['ঢাকা বাংলাদেশের রাজধানী।', 'Dhaka is the capital of Bangladesh.'], a: 1, w: ['বাক্যটি সত্য, তাই মান 1।', 'The statement is true, so its value is 1.'] },
  { s: ['৭ একটি জোড় সংখ্যা।', '7 is an even number.'], a: 0, w: ['৭ বিজোড়, বাক্যটি মিথ্যা, তাই মান 0।', '7 is odd. The statement is false, so its value is 0.'] },
  { s: ['তোমার নাম কী?', 'What is your name?'], a: 2, w: ['এটি প্রশ্ন। সত্য বা মিথ্যা কোনোটিই বলা যায় না, তাই বুলিয়ান মান নেই।', 'This is a question. It is neither true nor false, so it has no Boolean value.'] },
  { s: ['পানি ১০০° সেলসিয়াসে বরফ হয়।', 'Water turns to ice at 100 °C.'], a: 0, w: ['ওই তাপমাত্রায় পানি ফোটে। বাক্যটি মিথ্যা, তাই মান 0।', 'Water boils at that temperature. The statement is false, so its value is 0.'] },
  { s: ['দরজাটা বন্ধ করো।', 'Close the door.'], a: 2, w: ['এটি আদেশ, সত্য-মিথ্যা যাচাই করা যায় না।', 'This is a command. It cannot be checked as true or false.'] },
  { s: ['এক বাইটে ৮টি বিট থাকে।', 'One byte has 8 bits.'], a: 1, w: ['বাক্যটি সত্য, তাই মান 1।', 'The statement is true, so its value is 1.'] },
]
export function TrueFalse() {
  const t = useT(), lang = useLang()
  const [i, setI] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const q = LINES[i]
  const opts: [number, string][] = [[1, t('সত্য (1)', 'True (1)')], [0, t('মিথ্যা (0)', 'False (0)')], [2, t('কোনোটিই নয়', 'Neither')]]
  return (
    <div className="tf">
      <p className="tf-s">{t(q.s)}</p>
      <div className="tabs">{opts.map(([k, l]) => <button type="button" key={k} aria-pressed={pick === k} className={pick !== null && k === q.a ? 'ok' : pick === k ? 'bad' : ''} onClick={() => setPick(k)}>{l}</button>)}</div>
      <p className="why" aria-live="polite">{pick === null ? t('বাক্যটির মান বেছে নাও।', 'Choose a value for the statement.') : `${pick === q.a ? t('ঠিক।', 'Correct.') : t('আবার ভাবো।', 'Think again.')} ${t(q.w)}`}</p>
      <button type="button" className="link" onClick={() => { setI((i + 1) % LINES.length); setPick(null) }}>{t('পরের বাক্য', 'Next statement')} ({num(i + 1, lang)}/{num(LINES.length, lang)})</button>
    </div>
  )
}

/** সাধারণ যোগ-গুণ বনাম বুলিয়ান */
export function Compare() {
  const t = useT()
  const [op, setOp] = useState<'+' | '.'>('+')
  const [a, setA] = useState<Bit>(1)
  const [b, setB] = useState<Bit>(1)
  const ord = op === '+' ? a + b : a * b, boo = op === '+' ? a | b : a & b
  return (
    <div className="cmp">
      <Tabs items={[['+', t('যোগ (+)', 'Addition (+)')], ['.', t('গুণ (.)', 'Multiplication (.)')]]} value={op} onChange={setOp} />
      <div className="toggles row"><Toggle label="A" value={a} onChange={setA} /><Toggle label="B" value={b} onChange={setB} /></div>
      <div className="cmp-r">
        <div><span>{t('সাধারণ বীজগণিত', 'Ordinary algebra')}</span><b>{a} {op === '+' ? '+' : '×'} {b} = {ord}</b></div>
        <div className={ord !== boo ? 'diff' : ''}><span>{t('বুলিয়ান বীজগণিত', 'Boolean algebra')}</span><b>{a} {op} {b} = {boo}</b></div>
      </div>
      <p className="why" aria-live="polite">{ord !== boo ? t('এখানেই পার্থক্য। বুলিয়ান বীজগণিতে 2 নেই। "সত্য অথবা সত্য" এর ফল সত্যই, অর্থাৎ 1।', 'Here they differ. Boolean algebra has no 2. "True or true" is simply true, that is, 1.') : t('এই মানগুলোতে দুই বীজগণিতের ফল একই।', 'For these values both algebras agree.')}</p>
    </div>
  )
}

/** ধ্রুবক ও চলক: স্থির লাইন ও সুইচ */
export function ConstVar() {
  const t = useT()
  const [a, setA] = useState<Bit>(0)
  const rows: [string, Bit, string][] = [['1', 1, t('5 V এ স্থায়ীভাবে যুক্ত: ধ্রুবক', 'wired to 5 V for good: constant')], ['0', 0, t('0 V এ স্থায়ীভাবে যুক্ত: ধ্রুবক', 'wired to 0 V for good: constant')], ['A', a, t('সুইচে যুক্ত: চলক', 'wired to a switch: variable')]]
  return (
    <div className="cv">
      {rows.map(([n, v, l]) => (
        <div key={n} className="cv-r"><span className={`bitbox v${v}`}>{v}</span>
          <svg viewBox="0 0 200 44" aria-hidden><path d="M4 22H150" className={`wire-v v${v}`} />{v === 1 && <path d="M4 22H150" className="stitch" />}<g transform="translate(172 22) scale(.62)"><Lamp x={0} y={0} on={v === 1} /></g></svg>
          <span className="cv-l">{l}</span></div>
      ))}
      <div className="toggles row"><Toggle label="A" value={a} onChange={setA} /><span className="read">{t(`এখন A = ${a}, আর A এর পূরক = ${1 - a}`, `Now A = ${a} and its complement = ${1 - a}`)}</span></div>
    </div>
  )
}

/** n চলকের 2ⁿ বিন্যাস */
export function Combos() {
  const t = useT(), lang = useLang()
  const [n, setN] = useState(3)
  const [sel, setSel] = useState(0)
  const rows = combinations(n), vars = ['A', 'B', 'C', 'D'].slice(0, n)
  const cur = rows[Math.min(sel, rows.length - 1)]
  return (
    <div className="combos">
      <div className="stepper"><span>{t('চলকের সংখ্যা', 'Number of variables')}</span>
        {[1, 2, 3, 4].map((k) => <button type="button" key={k} aria-pressed={k === n} onClick={() => { setN(k); setSel(0) }}>{num(k, lang)}</button>)}
        <b>2<sup>{n}</sup> = {rows.length}</b></div>
      <div className="combo-grid" style={{ gridTemplateColumns: `repeat(${n === 4 ? 8 : Math.min(rows.length, 8)},1fr)` }}>
        {rows.map((r, i) => <button type="button" key={i} aria-pressed={r === cur} onClick={() => setSel(i)}>{r.join('')}</button>)}
      </div>
      <p className="why">{vars.map((v, i) => `${v} = ${cur[i]}`).join(', ')}{t(`। দশমিকে ${rows.indexOf(cur)}।`, `. In decimal, ${rows.indexOf(cur)}.`)}</p>
    </div>
  )
}

export const ERR: Record<string, Tx> = {
  empty: ['একটি রাশি লেখো, যেমন A.B + C', 'Type an expression, for example A.B + C'],
  end: ['রাশিটি অসম্পূর্ণ। শেষ চিহ্নের পরে একটি চলক বা মান লেখো।', 'The expression is unfinished. Add a variable or value after the last sign.'],
  bracket: ['একটি বন্ধনী খোলা আছে, ")" দিয়ে বন্ধ করো।', 'A bracket is still open. Close it with ")".'],
  operand: ['চিহ্নের আগে একটি চলক বা মান দরকার।', 'A variable or value is needed before this sign.'],
  char: ['এই চিহ্নটি এখানে চলে না', 'This symbol does not work here'],
}
const NAMES: Record<string, Tx> = { NOT: ['পূরক', 'complement'], AND: ['বুলিয়ান গুণ', 'Boolean multiplication'], OR: ['বুলিয়ান যোগ', 'Boolean addition'], XOR: ['XOR', 'XOR'] }

/** রাশি লিখে মান বসিয়ে ধাপে ধাপে হিসাব */
export function Evaluator({ start = "A.B + C'", samples = ["A.B + C'", "(A+B).C", "A'.B + A.B'", "(A.B)' + 0"], hint = true }: { start?: string; samples?: string[]; hint?: boolean }) {
  const t = useT(), lang = useLang()
  const [src, setSrc] = useState(start)
  const [env, setEnv] = useState<Env>({ A: 1, B: 0, C: 1 })
  const res = useMemo((): { node: Node } | { err: string } => {
    try {
      const node = parse(src)
      if (variables(node).length > 5) return { err: t('সর্বোচ্চ ৫টি চলক ব্যবহার করো।', 'Use at most 5 variables.') }
      return { node }
    } catch (e) { const p = e as ParseError; return { err: t(ERR[p.code]) + (p.code === 'char' ? `: ${p.ch}` : '') } }
  }, [src, lang]) // eslint-disable-line
  const vars = 'node' in res ? variables(res.node) : []
  const steps = 'node' in res ? evalSteps(substitute(res.node, toEnv(vars, vars.map((v) => env[v] ?? 0)))) : []
  return (
    <div className="evalr">
      <label className="field"><span>Y =</span><input value={src} onChange={(e) => setSrc(e.target.value)} maxLength={48} spellCheck={false} autoCapitalize="characters" autoComplete="off" aria-label={t('বুলিয়ান রাশি', 'Boolean expression')} aria-invalid={'err' in res} /></label>
      {hint && <p className="hint">{t("+ মানে OR, . মানে AND, A' মানে A এর পূরক।", "+ is OR, . is AND, A' is the complement of A.")}</p>}
      {samples.length > 0 && <div className="samples">{samples.map((s) => <button type="button" key={s} onClick={() => setSrc(s)}><Expr node={parse(s)} /></button>)}</div>}
      {'err' in res ? <p className="why err" role="alert">{res.err}</p> : <>
        {vars.length > 0 && <div className="toggles row">{vars.map((v) => <Toggle key={v} label={v} value={env[v] ?? 0} onChange={(x) => setEnv({ ...env, [v]: x })} />)}</div>}
        <ol className="steps-l">
          <li><span className="lhs">Y =</span><Expr node={res.node} /></li>
          {vars.length > 0 && <li><span className="lhs">=</span><Expr node={substitute(res.node, env)} /><em>{t('মান বসিয়ে', 'put in the values')}</em></li>}
          {steps.map((s, i) => <li key={i}><span className="lhs">=</span><Expr node={s.after} /><em>{t(NAMES[s.op])}: {s.op === 'NOT' ? t(`${s.a} এর পূরক ${s.r}`, `complement of ${s.a} is ${s.r}`) : `${s.a} ${{ AND: '.', OR: '+', XOR: '⊕' }[s.op]} ${s.b} = ${s.r}`}</em></li>)}
        </ol>
        <p className="ans"><b>Y = {evaluate(res.node, env)}</b></p>
      </>}
    </div>
  )
}
