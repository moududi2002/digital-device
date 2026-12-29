import type { Tx } from '../lib/i18n'
export type LawGroup = 'post' | 'basic' | 'alg' | 'special'
/** স্বতঃসিদ্ধ ও উপপাদ্যের পূর্ণ তালিকা। নাম সব সময় দুই ভাষাতেই দেখানো হয় */
export const LAWTABLE: Record<LawGroup, { title: Tx; cols: Tx[]; rows: { name?: Tx; f: string[][] }[] }> = {
  post: { title: ['বুলিয়ান স্বতঃসিদ্ধ', 'Boolean Postulates'], cols: [['যোগের স্বতঃসিদ্ধ', 'OR Postulates'], ['গুণের স্বতঃসিদ্ধ', 'AND Postulates'], ['পূরকের স্বতঃসিদ্ধ', 'NOT Postulates']], rows: [
    { f: [['0+0 = 0'], ['0.0 = 0'], ["0' = 1"]] }, { f: [['0+1 = 1'], ['0.1 = 0'], ["1' = 0"]] }, { f: [['1+0 = 1'], ['1.0 = 0'], []] }, { f: [['1+1 = 1'], ['1.1 = 1'], []] },
  ] },
  basic: { title: ['মৌলিক উপপাদ্য', 'Basic Theorems'], cols: [['উপপাদ্য / সূত্র', 'Theorem / Law'], ['যোগের রূপ', 'OR (Sum) Form'], ['গুণের রূপ', 'AND (Product) Form']], rows: [
    { name: ['পরিচিতি সূত্র', 'Identity Law'], f: [['A+0 = A'], ['A.1 = A']] },
    { name: ['কর্তৃত্ব সূত্র', 'Null / Dominance Law'], f: [['A+1 = 1'], ['A.0 = 0']] },
    { name: ['অপরিবর্তনীয় সূত্র', 'Idempotent Law'], f: [['A+A = A'], ['A.A = A']] },
    { name: ['পূরক সূত্র', 'Complement / Inverse Law'], f: [["A+A' = 1"], ["A.A' = 0"]] },
    { name: ['দ্বৈত পরিপূরক সূত্র', 'Involution / Double Negation Law'], f: [["(A')' = A"]] },
  ] },
  alg: { title: ['বীজগাণিতিক উপপাদ্য', 'Algebraic Theorems'], cols: [['উপপাদ্য / সূত্র', 'Theorem / Law'], ['যোগের রূপ', 'OR (Sum) Form'], ['গুণের রূপ', 'AND (Product) Form']], rows: [
    { name: ['বিনিময় সূত্র', 'Commutative Law'], f: [['A+B = B+A'], ['A.B = B.A']] },
    { name: ['অনুষঙ্গ সূত্র', 'Associative Law'], f: [['(A+B)+C = A+(B+C)'], ['(A.B).C = A.(B.C)']] },
    { name: ['বিভাজন সূত্র', 'Distributive Law'], f: [['A+B.C = (A+B).(A+C)'], ['A.(B+C) = A.B+A.C']] },
  ] },
  special: { title: ['বিশেষ উপপাদ্য', 'Special Theorems'], cols: [['উপপাদ্য / সূত্র', 'Theorem / Law'], ['যোগের রূপ', 'OR (Sum) Form'], ['গুণের রূপ', 'AND (Product) Form']], rows: [
    { name: ['সহায়ক সূত্র', 'Absorption Law'], f: [['A+A.B = A', "A+A'.B = A+B"], ['A.(A+B) = A', "A.(A'+B) = A.B"]] },
    { name: ['ডি-মরগ্যানের উপপাদ্য', "De Morgan's Theorems"], f: [["(A+B)' = A'.B'"], ["(A.B)' = A'+B'"]] },
  ] },
}
