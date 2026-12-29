import type { Tx } from '../lib/i18n'
import type { Op } from '../lib/logic'
import type { CaseId } from './derive'
import type { LawGroup } from './lawtable'
export interface Mcq { q: Tx; o: Tx[]; a: number; w: Tx }
export interface Creative { stem: Tx; parts: { q: Tx; a: Tx }[] }
/** u:মোড:গেট = বইয়ের পাতার সর্বজনীন গেট; u4 = চার গেটের রূপ; ul = পূর্ণ ল্যাব */
export type UniWidget = `u:${'NAND' | 'NOR'}:${Op}` | `u4:${'NAND' | 'NOR'}` | `ul:${'NAND' | 'NOR'}`
/** sym/sw/sig:গেট = গেটের ছয় অংশের ছবি; dv:যন্ত্র = সারণি থেকে SOP ও POS; dvc = যাচাইসহ */
export type GateWidget = `${'sym' | 'swt' | 'sig'}-${Op}` | `dv-${CaseId}` | `dvc-${CaseId}` | 'dvs-dec'
export type Widget = UniWidget | GateWidget | 'volt' | 'tf' | 'cmp' | 'cv' | 'combos' | 'eval' | 'puzzle' | 'th' | 'pf-a3' | 'e2t' | 't2e' | 'pattern' | 'fill' | 'g3-AND' | 'g3-OR' | 'g3-NOT' | 'g3-NAND' | 'g3-NOR' | 'g3-XOR' | 'g3-XNOR' | 'eq-NAND' | 'eq-NOR' | 'eq-XOR' | 'eq-XNOR' | 'preg' | 'sreg' | 'ring' | 'ripple' | 'sync' | 'model' | 'simp3' | 'coladd' | 'ha' | 'ha-nand' | 'ha-nor' | 'fa' | 'fa-nand' | 'fa-nor' | 'twoha' | 'par' | 'ser' | 'race' | 'enc4' | 'enc8' | 'dec4' | 'dec8' | 'chain' | 'latch' | 'ff-SR' | 'ff-D' | 'ff-JK' | 'ff-T' | 'ffsym' | 'predict' | 'cover' | 'forms' | 'stepb' | 'stept' | 'builder' | 'swap' | 'equal' | 'multi' | 'nandp' | 'nots' | 't2e2' | 'wall' | 'mystery' | 'pf-a' | 'pf-d2' | 'pf-d3' | 'simp' | 'simp2' | 'dual' | 'dm' | 'bar' | 'sw-AND' | 'sw-OR' | 'sw-NOT' | 'gate-AND' | 'gate-OR' | 'gate-NOT'
export type Block =
  | { t: 'h' | 'p' | 'def' | 'exam' | 'sum'; x: Tx }
  | { t: 'ul' | 'ol'; x: Tx[] }
  | { t: 'eq'; x: string[] }
  /** প্রমাণ বা সরলীকরণ: প্রতিটি সারি আগেরটির সমান */
  /** স্বতঃসিদ্ধ ও উপপাদ্যের সারণি, নাম দুই ভাষায় */
  /** সাত গেটের প্রতীক ও সমীকরণ */
  | { t: 'sym' }
  /** গেটের ছয় অংশের শিরোনাম, ১–৬ */
  | { t: 'step'; n: 1 | 2 | 3 | 4 | 5 | 6 }
  | { t: 'laws'; g: LawGroup[] }
  | { t: 'prf'; x: [string, Tx?][] }
  | { t: 'tbl'; head: Tx[]; rows: Tx[][]; mono?: boolean }
  | { t: 'w'; w: Widget; cap?: Tx }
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
