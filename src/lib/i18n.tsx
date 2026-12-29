import { createContext, useContext } from 'react'
export type Lang = 'bn' | 'en'
/** [বাংলা, English] */
export type Tx = readonly [string, string]
export const LangCtx = createContext<Lang>('bn')
export const useLang = () => useContext(LangCtx)
export function useT() {
  const lang = useLang()
  return (bn: string | Tx, en?: string) => (typeof bn === 'string' ? (lang === 'bn' ? bn : en ?? bn) : bn[lang === 'bn' ? 0 : 1])
}
export const num = (n: number | string, lang: Lang) =>
  lang === 'bn' ? String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[+d]) : String(n)
