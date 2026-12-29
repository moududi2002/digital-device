import { memo } from 'react'
import { PAGES, pageOfTopic } from '../content/book'
import { PARTS, TOPICS } from '../content/toc'
import { num, useLang, useT } from '../lib/i18n'
import { BlockView } from './Blocks'
import { Back, Cover, Inside } from './Cover'

export function TocPart({ i, go, label }: { i: number; go: (p: number) => void; label?: boolean }) {
  const t = useT(), lang = useLang()
  const first = PARTS.slice(0, i).reduce((a, p) => a + p.topics.length, 1)
  return (
    <section className="toc-part">
      <h3>{t(PARTS[i].name)}</h3>
      <ol>{PARTS[i].topics.map((x, k) => {
        const p = pageOfTopic(first + k), body = <><span className="n">{num(first + k, lang)}</span><span className="x">{t(x)}</span></>
        return <li key={k}>{p > 0 ? <button type="button" onClick={() => go(p)}>{body}<span className="pg">{num(p, lang)}</span></button> : <span className="soon">{body}{label && <span className="pg">{t('আসছে', 'soon')}</span>}</span>}</li>
      })}</ol>
    </section>
  )
}

export const PageView = memo(function PageView({ i, go }: { i: number; go: (p: number) => void }) {
  const t = useT(), lang = useLang()
  const p = PAGES[i]
  if (p.kind === 'cover') return <Cover onOpen={() => go(1)} />
  if (p.kind === 'inside') return <Inside />
  if (p.kind === 'back') return <Back />
  const name = p.topic ? t(TOPICS[p.topic - 1]) : ''
  return (
    <div className={i % 2 ? 'paper left' : 'paper right'}>
      <header><span className="no">{num(i, lang)}</span><span>{i % 2 ? t('তৃতীয় অধ্যায়: ডিজিটাল ডিভাইস', 'Chapter 3: Digital Devices') : p.topic ? name : t(p.title!)}</span></header>
      <div className="body">
        {p.open && <h2>{p.topic && <span className="tn">{num(p.topic, lang)}</span>}<span>{p.topic ? name : t(p.title!)}{p.topic && <small>{TOPICS[p.topic - 1][lang === 'bn' ? 1 : 0]}</small>}</span></h2>}
        {!p.open && p.title && <h2 className="sub">{t(p.title)}{name && `: ${name}`}</h2>}
        {p.kind === 'toc' && <>
          {p.part === 0 && <p className="toc-note">{t('পৃষ্ঠা নম্বর দেওয়া বিষয়গুলো এখন পড়া যাবে। বাকিগুলো ধাপে ধাপে যুক্ত হবে।', 'Topics with a page number can be read now. The rest will be added step by step.')}</p>}
          <TocPart i={p.part! * 2} go={go} /><TocPart i={p.part! * 2 + 1} go={go} /></>}
        {p.blocks?.map((b, k) => <BlockView key={k} b={b} />)}
      </div>
    </div>
  )
})
