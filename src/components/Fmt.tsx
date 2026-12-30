import { Fragment, type ReactNode } from 'react'
import { needsParen, parse, type Node } from '../lib/logic'

/** ⊕ চিহ্নটি আঁকা, কারণ অক্ষরটি ফন্টে নেই; একেক ফোনে একেক মাপে দেখাত */
const Xor = () => <span className="xor"><span className="sr">⊕</span></span>
const marks = (x: string): ReactNode => (x.includes('⊕') ? x.split('⊕').map((a, i) => <Fragment key={i}>{i > 0 && <Xor />}{a}</Fragment>) : x)

function expr(n: Node): ReactNode {
  if (n.k === 'const') return n.v
  if (n.k === 'var') { const [v, s] = n.n.split('_'); return s ? <>{v}<sub>{s}</sub></> : v }
  // দাগটি চোখে দেখা যায়; স্ক্রিন রিডার ও কপি করার জন্য ' চিহ্ন লুকানো অবস্থায় থাকে
  if (n.k === 'not') { const long = n.a.k !== 'var' && n.a.k !== 'const'; return <span className="bar">{long && <span className="sr">(</span>}{expr(n.a)}<span className="sr">{long ? ")'" : "'"}</span></span> }
  const side = (c: Node, right = false) => (needsParen(c, n.k, right) ? <>({expr(c)})</> : expr(c))
  const op = n.k === 'or' ? <><i className="op">+</i>{'\u200b'}</> : n.k === 'xor' ? <><i className="op"><Xor /></i>{'\u200b'}</> : n.dot ? <><i className="dot">.</i>{'\u200b'}</> : null
  return <>{side(n.a)}{op}{side(n.b, true)}</>
}
export const Expr = ({ node }: { node: Node }) => <span className="eq">{expr(node)}</span>

/** "Y = A.B + C" বা "A+0 = A" ধরনের সমীকরণ */
export function Eq({ src }: { src: string }) {
  return (
    <span className="eq">
      {src.split('=').map((side, i) => {
        let body: ReactNode = marks(side.trim())
        try { body = expr(parse(side)) } catch { /* সাধারণ বীজগণিতের লেখা যেমন আছে তেমনই থাকে */ }
        return <Fragment key={i}>{i > 0 && <>{'\u200b'}<i className="op">=</i></>}<span className="es">{body}</span></Fragment>
      })}
    </span>
  )
}

/** **মোটা**, $সমীকরণ$, §প্রমাণযোগ্য অভেদ§ */
export function Fmt({ s }: { s: string }) {
  return (
    <>
      {s.split(/(\*\*.+?\*\*|\$.+?\$|§.+?§)/).map((x, i) =>
        x.startsWith('**') ? <b key={i}><Fmt s={x.slice(2, -2)} /></b>
          : /^\$[+.]\$$/.test(x) ? <span key={i} className="sign">{x[1]}</span>
          : /^[$§].+[$§]$/.test(x) ? <Eq key={i} src={x.slice(1, -1)} />
            : <Fragment key={i}>{marks(x)}</Fragment>)}
    </>
  )
}
