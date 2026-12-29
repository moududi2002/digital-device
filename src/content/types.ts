import type { Tx } from '../lib/i18n'
export interface Mcq { q: Tx; o: Tx[]; a: number; w: Tx }
export interface Creative { stem: Tx; parts: { q: Tx; a: Tx }[] }
export type Widget = 'volt' | 'tf' | 'cmp' | 'cv' | 'combos' | 'eval' | 'puzzle' | 'th' | 'pf-a' | 'pf-d2' | 'pf-d3' | 'simp' | 'simp2' | 'dual' | 'dm' | 'bar' | 'sw-AND' | 'sw-OR' | 'sw-NOT' | 'gate-AND' | 'gate-OR' | 'gate-NOT'
export type Block =
  | { t: 'h' | 'p' | 'def' | 'exam' | 'sum'; x: Tx }
  | { t: 'ul' | 'ol'; x: Tx[] }
  | { t: 'eq'; x: string[] }
  /** প্রমাণ বা সরলীকরণ: প্রতিটি সারি আগেরটির সমান */
  | { t: 'prf'; x: [string, Tx?][] }
  | { t: 'tbl'; head: Tx[]; rows: Tx[][]; mono?: boolean }
  | { t: 'w'; w: Widget; cap: Tx }
  | { t: 'mcq'; x: Mcq[]; from?: number }
  | { t: 'qa'; x: { q: Tx; a: Tx }[] }
  | { t: 'cq'; x: Creative }
export interface Page {
  id: string
  kind?: 'cover' | 'inside' | 'toc' | 'back'
  /** বিষয় নম্বর (1–47) */
  topic?: number
  title?: Tx
  /** বিষয়ের প্রথম পৃষ্ঠা */
  open?: boolean
  part?: 0 | 1
  blocks?: Block[]
}
export const s = (x: string): Tx => [x, x]
