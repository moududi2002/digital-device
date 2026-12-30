import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { PAGES, pageOfTopic } from './content/book'
import { PARTS } from './content/toc'
import { LangCtx, num, type Lang } from './lib/i18n'
import { Book, type BookApi } from './components/Book'
import { TocPart } from './components/PageView'
import { GatePicker, SwitchPicker } from './widgets/GateSim'
import { Combos, Compare, Evaluator, VoltageMeter } from './widgets/Basics'
import { DeMorgan, DualMaker, Proof, Simplifier } from './widgets/Laws'
import { Equiv, GateWall, Mystery, TruthLab } from './widgets/Truth'
import { Builder } from './widgets/Builder'
import { DeriveTabs } from './widgets/Derive'
import { SignalPicker } from './widgets/Gates'
import { Equivalence, Forms, SwapGate } from './widgets/Convert'
import { AdderLab, ColumnAdd, Parallel, Race, SerialAdder, TwoHalf } from './widgets/Adders'
import { CounterLab, ModRing, ParallelReg, ShiftReg } from './widgets/Registers'
import { Chain, CoderLab } from './widgets/Devices'
import { FFLab, Latch, Predict } from './widgets/FlipFlops'
import { UniLab } from './widgets/Universal'
import { PROOFS } from './content/proofs'

const store = { get: (k: string) => { try { return localStorage.getItem(k) } catch { return null } }, set: (k: string, v: string) => { try { localStorage.setItem(k, v) } catch { /* ব্যক্তিগত মোড */ } } }
const clampPage = (n: number) => (Number.isFinite(n) ? Math.min(PAGES.length - 1, Math.max(0, Math.round(n))) : 0)
const fromHash = () => { const m = /^#\/p\/(\d+)$/.exec(location.hash); return m ? clampPage(+m[1]) : null }

const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" aria-hidden><path d={d} /></svg>

function useStage() {
  // .app এর মাপ নেওয়া হয়, কারণ দুই আঙুলে জুম করলে কিছু ব্রাউজারে innerWidth বদলে যায়
  const get = () => { const a = document.querySelector('.app'); return a ? { w: a.clientWidth, h: a.clientHeight } : { w: innerWidth, h: innerHeight } }
  const [s, set] = useState(get)
  useEffect(() => {
    const f = () => set((o) => { const n = get(); return n.w === o.w && n.h === o.h ? o : n })
    const ro = new ResizeObserver(f); ro.observe(document.querySelector('.app')!)
    return () => ro.disconnect()
  }, [])
  return s
}

/**
 * দুই পৃষ্ঠা না এক পৃষ্ঠা। ফোনে "ডেস্কটপ সাইট" চাইলে ব্রাউজার চওড়া ৯৮০ বা বেশি দেখায়, অথচ পর্দা লম্বাটে থাকে;
 * তখনও দুই পৃষ্ঠা দেওয়া হয়। ট্যাবলেট খাড়া ধরলে (অনুপাত ০.৬৮ এর বেশি) এক পৃষ্ঠাই থাকে।
 */
function layout(w: number, h: number): { spread: boolean; view?: 'tall' | 'short' } {
  if (w < 900) return { spread: false }
  if (matchMedia('(any-pointer: coarse)').matches) {
    if (w / h < 0.68) return { spread: true, view: 'tall' }
    if (h < 560) return w > Math.max(screen.width, screen.height) + 20 ? { spread: true, view: 'short' } : { spread: false }
  }
  return { spread: w / h > 1.05 }
}

export function App() {
  const [lang, setLang] = useState<Lang>(() => (store.get('lang') === 'en' ? 'en' : 'bn'))
  const [page, setPage] = useState(() => fromHash() ?? clampPage(+(store.get('page') ?? 0)))
  const [mode, setMode] = useState<'read' | 'lab'>(() => (location.hash === '#/lab' ? 'lab' : 'read'))
  const [toc, setToc] = useState(false)
  const [focus, setFocus] = useState(false)
  const book = useRef<BookApi>(null)
  const t = (bn: string, en: string) => (lang === 'bn' ? bn : en)
  const { w, h } = useStage()

  useEffect(() => { store.set('lang', lang); document.documentElement.lang = lang; document.title = lang === 'bn' ? 'ডিজিটাল ডিভাইস | HSC ICT তৃতীয় অধ্যায় (দ্বিতীয় অংশ)' : 'Digital Devices | HSC ICT Chapter 3 (Part 2)' }, [lang])
  useEffect(() => { store.set('page', String(page)); history.replaceState(null, '', mode === 'lab' ? '#/lab' : `#/p/${page}`) }, [page, mode])
  useEffect(() => { const f = () => { if (location.hash === '#/lab') return setMode('lab'); const p = fromHash(); if (p !== null) { setMode('read'); setPage(p) } }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setToc(false); if (!document.fullscreenElement) setFocus(false); return }
      if (toc || mode !== 'read' || (e.target as Element).closest?.('input,dialog') || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); book.current?.step(1) }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); book.current?.step(-1) }
      if (e.key === 'Home') book.current?.go(0)
      if (e.key === 'End') book.current?.go(PAGES.length - 1)
    }
    addEventListener('keydown', f); return () => removeEventListener('keydown', f)
  }, [toc, mode])
  useEffect(() => { const f = () => setFocus(!!document.fullscreenElement); document.addEventListener('fullscreenchange', f); return () => document.removeEventListener('fullscreenchange', f) }, [])
  const full = async () => {
    if (focus) { setFocus(false); if (document.fullscreenElement) await document.exitFullscreen().catch(() => {}) }
    else { setFocus(true); await document.documentElement.requestFullscreen?.().catch(() => {}) } // iPhone এ শুধু বার লুকায়
  }

  // মঞ্চের মাপ
  const { spread, view } = layout(w, h)
  const { pw, ph, fs } = useMemo(() => {
    if (view) { // ফোনে "ডেস্কটপ সাইট": দুই পৃষ্ঠা, লম্বা পর্দায় পাতাও একটু লম্বা
      const tall = view === 'tall', pw = Math.round((w - 44) / 2), room = h - (tall ? (focus ? 84 : 174) : focus ? 52 : 104) - 20
      return { pw, ph: Math.round(tall ? Math.min(room, pw * 1.5) : room), fs: pw / (tall ? 35.8 : 38.7) }
    }
    const bars = focus ? 60 : w < 700 ? 104 : 124
    if (!spread) { const pw = Math.min(w, 720); return { pw, ph: h - bars + (w < 700 ? 0 : -16), fs: Math.min(18.5, Math.max(16, pw / 21.5)) } }
    const ph0 = Math.min(h - bars - 24, 1000)
    const pw0 = Math.min((w - 70) / 2, ph0 * 0.87)
    const ph = Math.round(Math.min(ph0, pw0 / 0.8)); return { pw: Math.round(pw0), ph, fs: ph / 44.5 }
  }, [w, h, spread, view, focus])

  const jump = useCallback((p: number) => { setToc(false); setMode('read'); requestAnimationFrame(() => requestAnimationFrame(() => (book.current ? book.current.go(p) : setPage(p)))) }, [])
  const last = PAGES.length - 1
  const shown = spread && page > 0 && page < last ? [2 * Math.ceil(page / 2) - 1, 2 * Math.ceil(page / 2)] : [page]
  const pct = Math.round((Math.max(...shown) / last) * 100)

  return (
    <LangCtx.Provider value={lang}>
      <div className={`app${focus ? ' focus' : ''}${view ? ` dv-${view}` : ''}`}>
        <header className="top">
          <button type="button" className="ib" onClick={() => setToc(true)} aria-label={t('সূচিপত্র', 'Contents')}><Icon d="M4 6h16M4 12h11M4 18h14" /><span>{t('সূচিপত্র', 'Contents')}</span></button>
          <div className="seg" role="group" aria-label={t('মোড', 'Mode')}>
            <button type="button" aria-pressed={mode === 'read'} onClick={() => setMode('read')}>{t('বই', 'Book')}</button>
            <button type="button" aria-pressed={mode === 'lab'} onClick={() => setMode('lab')}>{t('পরীক্ষাগার', 'Laboratory')}</button>
          </div>
          <div className="right">
            <div className="seg" role="group" aria-label="ভাষা / Language">
              <button type="button" lang="bn" aria-pressed={lang === 'bn'} onClick={() => setLang('bn')}>বাংলা</button>
              <button type="button" lang="en" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>{w < 420 ? 'EN' : 'English'}</button>
            </div>
          </div>
        </header>

        {mode === 'read' ? (
          <main className="stage"><Book ref={book} page={page} onPage={setPage} spread={spread} pw={pw} ph={ph} fs={fs} /></main>
        ) : <Lab t={t} />}

        {mode === 'read' && (
          <footer className="bot">
            <button type="button" className="ib" disabled={page === 0} onClick={() => book.current?.step(-1)}><Icon d="M15 5l-7 7 7 7" /><span>{t('আগের পৃষ্ঠা', 'Previous')}</span></button>
            <div className="prog">
              <input type="range" min={0} max={last} value={page} onChange={(e) => setPage(+e.target.value)} aria-label={t('পড়ার অগ্রগতি', 'Reading progress')} style={{ '--p': `${(page / last) * 100}%` } as React.CSSProperties} />
              <span>{page === 0 ? t('মলাট', 'Cover') : page === last ? t('শেষ মলাট', 'Back cover') : `${t('পৃষ্ঠা', 'Page')} ${shown.map((x) => num(x, lang)).join('–')} / ${num(last - 1, lang)}`} <b>{num(pct, lang)}%</b></span>
            </div>
            <button type="button" className="ib fs" onClick={full} aria-pressed={focus} aria-label={focus ? t('পূর্ণপর্দা বন্ধ করো', 'Exit full screen') : t('পূর্ণপর্দায় পড়ো', 'Read full screen')}><Icon d={focus ? 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5' : 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'} /></button>
            <button type="button" className="ib" disabled={shown.at(-1) === last} onClick={() => book.current?.step(1)}><span>{t('পরের পৃষ্ঠা', 'Next')}</span><Icon d="M9 5l7 7-7 7" /></button>
          </footer>)}
        {toc && <Drawer close={() => setToc(false)} title={t('সূচিপত্র', 'Contents')} closeLabel={t('বন্ধ করো', 'Close')}>
          <ul className="quick">{PAGES.map((p, i) => (p.open && !p.topic && p.kind !== 'toc' && p.title ? <li key={p.id}><button type="button" onClick={() => jump(i)}><span className="x">{p.title[lang === 'bn' ? 0 : 1]}</span><span className="pg">{num(i, lang)}</span></button></li> : null))}</ul>
          {PARTS.map((_, i) => <TocPart key={i} i={i} go={jump} label />)}
        </Drawer>}
      </div>
    </LangCtx.Provider>
  )
}

function Drawer({ children, close, title, closeLabel }: { children: ReactNode; close: () => void; title: string; closeLabel: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  return <dialog ref={ref} className="drawer" onClose={close} onClick={(e) => { if (e.target === ref.current) close() }}><div><h2>{title}<button type="button" className="ib" onClick={close} aria-label={closeLabel}><Icon d="M6 6l12 12M18 6L6 18" /></button></h2>{children}</div></dialog>
}

function Lab({ t }: { t: (bn: string, en: string) => string }) {
  const topic = (n: number) => <a href={`#/p/${pageOfTopic(n)}`}>{t('এই বিষয়টি বইয়ে পড়ো', 'Read this topic in the book')}</a>
  const items: [string, string, number, ReactNode][] = [
    [t('বর্তনী বানানোর ক্যানভাস', 'Circuit builder'), t('তালিকা থেকে গেট টেনে বসাও, পিন থেকে পিনে তার দাও। সমীকরণ নিজে থেকেই দেখাবে।', 'Drag gates from the list and connect pin to pin. The equation appears by itself.'), 25, <Builder key="bd" save="board-lab" />],
    [t('কাউন্টার', 'Counter'), t('পালস দাও, ফ্লিপ-ফ্লপগুলো কীভাবে গোনে দেখো।', 'Send pulses and see how the flip-flops count.'), 47, <CounterLab key="cn" />],
    [t('রেজিস্টার: লেখো ও পড়ো', 'Register: write and read'), t('পালসে চার বিট জমা হয়, পড়লেও থেকে যায়।', 'A pulse stores four bits, and reading leaves them there.'), 44, <ParallelReg key="pr4" />],
    [t('শিফট রেজিস্টার', 'Shift register'), t('প্রতি পালসে বিট এক ঘর সরে।', 'Bits move one place on each pulse.'), 45, <ShiftReg key="sr4" />],
    [t('মডিউলাস', 'Modulus'), t('কত পর্যন্ত গুনে কাউন্টার শূন্যে ফেরে।', 'How far a counter goes before it returns to zero.'), 46, <ModRing key="mr" />],
    [t('হাফ ও ফুল অ্যাডার', 'Half and full adder'), t('সাধারণ গেট, শুধু NAND বা শুধু NOR দিয়ে একই যোগ।', 'The same addition with ordinary gates, NAND only or NOR only.'), 34, <AdderLab key="ad" />],
    [t('দুই হাফ অ্যাডারে ফুল অ্যাডার', 'Full adder from two half adders'), t('প্রথমটির ফল দ্বিতীয়টিতে যায়, OR গেট শেষ ক্যারি বানায়।', 'The first feeds the second, and an OR gate makes the final carry.'), 36, <TwoHalf key="th2" />],
    [t('সিরিয়াল অ্যাডার', 'Serial adder'), t('প্রতি পালসে এক বিট করে যোগ।', 'One bit is added on each pulse.'), 41, <SerialAdder key="se" />],
    [t('প্যারালাল অ্যাডার', 'Parallel adder'), t('চার বিট একসঙ্গে, ক্যারি ডান থেকে বামে।', 'Four bits at once, with the carry moving right to left.'), 42, <Parallel key="pa" />],
    [t('সিরিয়াল বনাম প্যারালাল', 'Serial versus parallel'), t('একই যোগে কার কত পালস লাগে।', 'How many pulses each needs for the same sum.'), 43, <Race key="ra" />],
    [t('ঘর ধরে যোগ', 'Column addition'), t('খাতায় যেভাবে বাইনারি যোগ করো।', 'Binary addition as you do it on paper.'), 33, <ColumnAdd key="ca" />],
    [t('ফ্লিপ-ফ্লপ', 'Flip-flops'), t('ইনপুট বসাও, ক্লক পালস দাও, Q কখন বদলায় দেখো।', 'Set the inputs, send a clock pulse and watch when Q changes.'), 32, <FFLab key="ff" />],
    [t('এনকোডার ও ডিকোডার', 'Encoder and decoder'), t('একটি লাইন থেকে কোড, আবার কোড থেকে লাইন।', 'From a line to a code, and from a code back to a line.'), 29, <CoderLab key="cd" />],
    [t('কী থেকে বাতি', 'From key to lamp'), t('এনকোডার ও ডিকোডার একসঙ্গে: আট লাইনের খবর যায় তিন তারে।', 'Encoder and decoder together: three wires carry the news of eight lines.'), 30, <Chain key="ch" />],
    [t('SR ল্যাচ', 'SR latch'), t('ইনপুট সরিয়ে নিলেও মান থেকে যায়।', 'The value stays even after the input is released.'), 31, <Latch key="la" />],
    [t('Q কত হবে?', 'What will Q be?'), t('পালসের পরে Q এর মান বলো।', 'Say the value of Q after the pulse.'), 32, <Predict key="pr" />],
    [t('সর্বজনীন গেট ল্যাব', 'Universal gate lab'), t('যেকোনো রাশি শুধু NAND অথবা শুধু NOR দিয়ে বানাও।', 'Build any expression with NAND alone or NOR alone.'), 17, <UniLab key="ul" />],
    [t('SOP ও POS', 'SOP and POS'), t('একই সারণি থেকে দুই আকারের সমীকরণ।', 'Two forms of equation from the same table.'), 24, <Forms key="fo" />],
    [t('সাত গেটে SOP ও POS', 'SOP and POS on the seven gates'), t('গেট বেছে নাও, সারণি থেকে দুই আকারের সমীকরণ বের করে মিলিয়ে দেখো।', 'Pick a gate, derive both forms from its table and check them.'), 24, <DeriveTabs key="dg" set="gates" />],
    [t('বর্তনী সমতুল্য কি না', 'Are two circuits equivalent?'), t('দুটি রাশি লিখে বর্তনী ও আউটপুট মেলাও।', 'Type two expressions and compare their circuits.'), 28, <Equivalence key="eqi" />],
    [t('গেট বদলাও', 'Swap a gate'), t('কোন গেট বদলালে চাওয়া আউটপুট পাওয়া যায়, খুঁজে বের করো।', 'Find which gate to change to get the wanted output.'), 27, <SwapGate key="sw" />],
    [t('সত্যক সারণি ল্যাব', 'Truth table lab'), t('সমীকরণ থেকে সারণি, আবার সারণি থেকে সমীকরণ।', 'From equation to table, and from table back to equation.'), 11, <TruthLab key="tl" />],
    [t('সাতটি লজিক গেট', 'Seven logic gates'), t('ইনপুট বদলাও, সংকেতের পথ আর সারণির সারি মিলিয়ে দেখো।', 'Change the inputs and follow the signal and the table row.'), 13, <GatePicker key="g" ops={['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR']} />],
    [t('একই ইনপুট, সাত আউটপুট', 'Same inputs, seven outputs'), t('কোন কোন গেট একসঙ্গে জ্বলে দেখো।', 'See which gates are on together.'), 16, <GateWall key="w" />],
    [t('সমতুল্য বর্তনী: XNOR', 'Equivalent circuits: XNOR'), t('তিন বর্তনীর আউটপুট মেলাও।', 'Compare three circuits.'), 15, <Equiv key="eqv" op="XNOR" />],
    [t('লুকানো গেট', 'Hidden gate'), t('সারণি দেখে গেটের নাম বলো।', 'Name the gate from its table.'), 16, <Mystery key="my" />],
    [t('ধাপে ধাপে সরলীকরণ', 'Step-by-step simplifier'), t('একটি রাশি লেখো। প্রতি ধাপে কোন সূত্র লাগল এবং কেন, তা দেখাবে।', 'Type an expression. Each step shows which law was used and why.'), 6, <Simplifier key="si" />],
    [t('রাশির মান নির্ণয়', 'Expression evaluator'), t('যেকোনো বুলিয়ান রাশি লিখে ধাপে ধাপে মান বের করো।', 'Type any Boolean expression and work out its value step by step.'), 2, <Evaluator key="e" />],
    [t('ডিজিটাল সিগন্যাল', 'Digital signals'), t('ইনপুটের তরঙ্গ বদলাও, গেটের আউটপুটের তরঙ্গ দেখো।', 'Change the input waves and watch the output wave of the gate.'), 13, <SignalPicker key="sg" />],
    [t('সুইচের বর্তনী', 'Switch circuits'), t('ছবির সুইচ বা নিচের টগল চাপো।', 'Press a switch in the drawing or a toggle below it.'), 4, <SwitchPicker key="s" />],
    [t('ডি-মরগ্যানের সূত্র', "De Morgan's theorems"), t('একই ইনপুটে দুটি বর্তনীর আউটপুট মেলাও।', 'Compare two circuits with the same inputs.'), 8, <DeMorgan key="dm" />],
    [t('সারণি দিয়ে প্রমাণ', 'Proof by truth table'), t('একটি সূত্র বেছে নিয়ে কলামগুলো একে একে পূরণ করো।', 'Choose a theorem and fill in the columns one by one.'), 9, <Proof key="pf" items={[...PROOFS.d2, ...PROOFS.a, ...PROOFS.a3, ...PROOFS.d3]} />],
    [t('দ্বৈত রূপ', 'Dual maker'), t('সমীকরণ লেখো, তার দ্বৈত রূপ দেখো।', 'Type an equation and see its dual.'), 7, <DualMaker key="du" />],
    [t('চলকের বিন্যাস', 'Variable combinations'), t('চলক বাড়ালে অবস্থা কীভাবে দ্বিগুণ হয় দেখো।', 'See how each new variable doubles the states.'), 3, <Combos key="c" />],
    [t('দুই বীজগণিতের তুলনা', 'Two algebras compared'), t('কোন মানে ফল আলাদা হয় খুঁজে বের করো।', 'Find where the results differ.'), 1, <Compare key="m" />],
    [t('ভোল্টেজ থেকে বিট', 'From voltage to bit'), t('কোন ভোল্টেজ 0 আর কোনটি 1, স্লাইডারে দেখো।', 'Use the slider to see which voltages mean 0 and which mean 1.'), 1, <VoltageMeter key="v" />],
  ]
  return <main className="lab"><h1>{t('পরীক্ষাগার', 'Laboratory')}</h1><div className="lab-g">{items.map(([h, d, n, w], i) => <section key={h} className={i === 0 ? 'wide' : ''}><h2>{h}</h2><p>{d} {topic(n)}</p>{w}</section>)}</div></main>
}
