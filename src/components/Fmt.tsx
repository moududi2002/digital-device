import { Fragment, type ReactNode } from 'react'
import { needsParen, parse, type Node } from '../lib/logic'

function expr(n: Node): ReactNode {
  if (n.k === 'const') return n.v
  if (n.k === 'var') { const [v, s] = n.n.split('_'); return s ? <>{v}<sub>{s}</sub></> : v }
  if (n.k === 'not') return <span className="bar">{expr(n.a)}</span>
  const side = (c: Node, right = false) => (needsParen(c, n.k, right) ? <>({expr(c)})</> : expr(c))
  const op = n.k === 'or' ? <i className="op">+</i> : n.k === 'xor' ? <i className="op">⊕</i> : n.dot ? <i className="dot">.</i> : null
  return <>{side(n.a)}{op}{side(n.b, true)}</>
}
export const Expr = ({ node }: { node: Node }) => <span className="eq">{expr(node)}</span>

/** "Y = A.B + C" বা "A+0 = A" ধরনের সমীকরণ */
export function Eq({ src }: { src: string }) {
  return (
    <span className="eq">
      {src.split('=').map((side, i) => {
        let body: ReactNode = side.trim()
        try { body = expr(parse(side)) } catch { /* সাধারণ বীজগণিতের লেখা যেমন আছে তেমনই থাকে */ }
        return <Fragment key={i}>{i > 0 && <i className="op">=</i>}{body}</Fragment>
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
          : /^[$§].+[$§]$/.test(x) ? <Eq key={i} src={x.slice(1, -1)} />
            : <Fragment key={i}>{x}</Fragment>)}
    </>
  )
}
