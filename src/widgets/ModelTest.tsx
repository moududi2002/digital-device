import { useEffect, useState } from 'react'
import { MODEL } from '../content/model'
import { pageOfTopic } from '../content/book'
import { TOPICS } from '../content/toc'
import { num, useLang, useT, type Tx } from '../lib/i18n'
import { Fmt } from '../components/Fmt'

const KEY = 'model-test', MIN = 25
interface S { ans: (number | null)[]; start: number | null; end: number | null; at: number }
const NEW = (): S => ({ ans: MODEL.map(() => null), start: null, end: null, at: 0 })
const load = (): S => { try { const x = JSON.parse(localStorage.getItem(KEY) ?? 'null') as S | null; return x && Array.isArray(x.ans) && x.ans.length === MODEL.length ? x : NEW() } catch { return NEW() } }
const PART: [Tx, (t: number) => boolean][] = [[['ক. বুলিয়ান বীজগণিত', 'A. Boolean algebra'], (t) => t <= 10], [['খ. সারণি ও গেট', 'B. Tables and gates'], (t) => t > 10 && t <= 21], [['গ. সমীকরণ ও বর্তনী', 'C. Equations and circuits'], (t) => t > 21 && t <= 28], [['ঘ. ডিজিটাল ডিভাইস', 'D. Digital devices'], (t) => t > 28]]

export function ModelTest() {
  const t = useT(), lang = useLang()
  const [s, setS] = useState(load)
  const [now, setNow] = useState(() => Date.now())
  const [sure, setSure] = useState(false)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* ব্যক্তিগত মোড */ } }, [s])
  const running = s.start !== null && s.end === null, over = s.end !== null
  useEffect(() => { if (!running) return; const id = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(id) }, [running])
  const left = s.start === null ? MIN * 60 : Math.max(0, MIN * 60 - Math.floor(((s.end ?? now) - s.start) / 1000))
  useEffect(() => { if (running && left === 0) setS((x) => ({ ...x, end: x.start! + MIN * 60000, at: 0 })) }, [running, left])
  const right = MODEL.filter((q, i) => s.ans[i] === q.a).length, given = s.ans.filter((x) => x !== null).length, N = MODEL.length
  const q = MODEL[s.at], L = lang === 'bn' ? 'কখগঘ' : 'abcd', go = (at: number) => { setS({ ...s, at }); setSure(false) }
  if (s.start === null) return <div className="mt"><p>{t(`প্রশ্ন ${num(N, lang)}টি, সময় ${num(MIN, lang)} মিনিট, প্রতিটিতে ১ নম্বর। পরীক্ষার মাঝে ঠিক-ভুল দেখানো হবে না, জমা দিলে ব্যাখ্যাসহ ফল আসবে। পাতা উল্টালেও উত্তর থেকে যাবে।`, `${N} questions, ${MIN} minutes, 1 mark each. Right and wrong are not shown during the test; after you submit you get the result with explanations. Your answers stay even if you turn the page.`)}</p><button type="button" className="btn" onClick={() => { setNow(Date.now()); setS({ ...NEW(), start: Date.now() }) }}>{t('পরীক্ষা শুরু করো', 'Start the test')}</button></div>
  return (
    <div className="mt">
      <div className="mt-top">{over ? <span className="mt-s" role="status">{t(`${num(N, lang)} এ ${num(right, lang)}`, `${right} out of ${N}`)}</span> : <><span className="time">{t('বাকি', 'Left')} {num(Math.floor(left / 60), lang)}:{num(left % 60, lang).padStart(2, lang === 'bn' ? '০' : '0')}</span><span>{t(`উত্তর দেওয়া ${num(given, lang)}/${num(N, lang)}`, `Answered ${given}/${N}`)}</span></>}
        {over ? <button type="button" className="link" onClick={() => setS(NEW())}>{t('আবার পরীক্ষা দাও', 'Take it again')}</button>
          : sure ? <span className="acts"><span>{t(`${num(N - given, lang)}টি বাকি আছে।`, `${N - given} left blank.`)}</span><button type="button" className="btn" onClick={() => setS({ ...s, end: Date.now(), at: 0 })}>{t('তবু জমা দাও', 'Submit anyway')}</button></span>
            : <button type="button" className="btn" onClick={() => (given < N ? setSure(true) : setS({ ...s, end: Date.now(), at: 0 }))}>{t('জমা দাও', 'Submit')}</button>}</div>
      <div className="mt-n" role="group" aria-label={t('প্রশ্ন নম্বর', 'Question numbers')}>{MODEL.map((m, i) => <button type="button" key={i} aria-current={i === s.at} className={over ? (s.ans[i] === m.a ? 'ok' : 'bad') : s.ans[i] !== null ? 'a' : ''} onClick={() => go(i)}>{num(i + 1, lang)}</button>)}</div>
      <div className="mcq" role="group" aria-label={t(`প্রশ্ন ${num(s.at + 1, lang)}`, `Question ${s.at + 1}`)}>
        <p className="q"><span>{num(s.at + 1, lang)}.</span> <Fmt s={t(q.q)} /></p>
        <div className="opts">{q.o.map((o, k) => <button type="button" key={k} disabled={over} aria-pressed={s.ans[s.at] === k} className={over ? (k === q.a ? 'ok' : k === s.ans[s.at] ? 'bad' : '') : s.ans[s.at] === k ? 'pick' : ''} onClick={() => { const ans = [...s.ans]; ans[s.at] = ans[s.at] === k ? null : k; setS({ ...s, ans }); setSure(false) }}><span>{[...L][k]}</span> <Fmt s={t(o)} /></button>)}</div>
        {over && <p className={s.ans[s.at] === q.a ? 'fb ok' : 'fb bad'}><b>{s.ans[s.at] === null ? t('উত্তর দাওনি।', 'Not answered.') : s.ans[s.at] === q.a ? t('সঠিক।', 'Correct.') : t('ভুল।', 'Not right.')}</b> <Fmt s={t(q.w)} /> <a href={`#/p/${pageOfTopic(q.topic)}`}>{t(`বিষয় ${num(q.topic, lang)}: `, `Topic ${q.topic}: `)}{t(TOPICS[q.topic - 1])}</a></p>}
      </div>
      <div className="tools"><button type="button" disabled={s.at === 0} onClick={() => go(s.at - 1)}>{t('আগেরটি', 'Previous')}</button><button type="button" disabled={s.at === N - 1} onClick={() => go(s.at + 1)}>{t('পরেরটি', 'Next')}</button></div>
      {over && <table className="tbl"><tbody>{PART.map(([n, f]) => { const xs = MODEL.map((m, i) => [m, i] as const).filter(([m]) => f(m.topic)), r = xs.filter(([m, i]) => s.ans[i] === m.a).length; return <tr key={n[1]}><td>{t(n)}</td><td><b>{num(r, lang)}/{num(xs.length, lang)}</b></td><td>{r === xs.length ? t('সব ঠিক', 'all right') : r / xs.length >= 0.6 ? t('ভালো, ভুলগুলো দেখে নাও', 'good; look at the slips') : t('এই অংশটি আবার পড়ো', 'read this part again')}</td></tr> })}</tbody></table>}
    </div>
  )
}
