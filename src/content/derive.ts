import { combinations, evaluate, parse, toEnv, type Bit } from '../lib/logic'
import type { Tx } from '../lib/i18n'
type Step = [string, Tx]
/** সত্যক সারণি থেকে SOP ও POS। প্রথম সারি (মিনটার্ম/ম্যাক্সটার্ম) সারণি থেকে নিজে তৈরি হয়, পরের ধাপগুলো এখানে */
export interface Case { out: string; eq: string; inputs: string[]; /** যেসব সারি বাস্তবে ঘটে; না দিলে সব */ rows?: Bit[][]; sop: Step[]; pos: Step[] }
const AB = ['A', 'B'], ABC = ['A', 'B', 'C_i'], I4 = ['I_0', 'I_1', 'I_2', 'I_3']
const ONE: Bit[][] = I4.map((_, i) => I4.map((_, k) => +(i === k) as Bit))
const dist: Tx = ['বিভাজন', 'distributive'], comp: Tx = ['পূরক', 'complement'], dm: Tx = ['ডি-মরগ্যান', 'De Morgan'], abs: Tx = ['সহায়ক', 'absorption'], open: Tx = ['গুণ', 'expand']
const xor: Tx = ['XOR এর সংজ্ঞা', 'definition of XOR'], line: Tx = ['এক লাইন 1 হলে বাকি সব 0', 'one line is 1, the rest are 0']

export const CASES = {
  NOT: { out: 'Y', eq: "A'", inputs: ['A'], sop: [], pos: [] },
  OR: { out: 'Y', eq: 'A+B', inputs: AB, sop: [["A'.B+A.(B'+B)", dist], ["A'.B+A", comp], ['A+B', abs]], pos: [] },
  AND: { out: 'Y', eq: 'A.B', inputs: AB, sop: [], pos: [["(A+B.B').(A'+B)", dist], ["A.(A'+B)", comp], ['A.B', abs]] },
  NAND: { out: 'Y', eq: "(A.B)'", inputs: AB, sop: [["A'.(B'+B)+A.B'", dist], ["A'+A.B'", comp], ["A'+B'", abs], ["(A.B)'", dm]], pos: [["(A.B)'", dm]] },
  NOR: { out: 'Y', eq: "(A+B)'", inputs: AB, sop: [["(A+B)'", dm]], pos: [["(A+B').(A'+B.B')", dist], ["(A+B').A'", comp], ["A'.B'", abs], ["(A+B)'", dm]] },
  XOR: { out: 'Y', eq: 'A⊕B', inputs: AB, sop: [['A⊕B', xor]], pos: [["A.A'+A.B'+A'.B+B.B'", open], ["A.B'+A'.B", comp], ['A⊕B', xor]] },
  XNOR: { out: 'Y', eq: "(A⊕B)'", inputs: AB, sop: [["(A⊕B)'", ['XNOR এর সংজ্ঞা', 'definition of XNOR']]], pos: [["A.A'+A.B+A'.B'+B.B'", open], ["A.B+A'.B'", comp], ["(A⊕B)'", ['XNOR এর সংজ্ঞা', 'definition of XNOR']]] },
  'ha-S': { out: 'S', eq: 'A⊕B', inputs: AB, sop: [['A⊕B', xor]], pos: [["A.A'+A.B'+A'.B+B.B'", open], ["A.B'+A'.B", comp], ['A⊕B', xor]] },
  'ha-C': { out: 'C', eq: 'A.B', inputs: AB, sop: [], pos: [["(A+B.B').(A'+B)", dist], ["A.(A'+B)", comp], ['A.B', abs]] },
  'fa-S': { out: 'S', eq: 'A⊕B⊕C_i', inputs: ABC,
    sop: [["A'.(B'.C_i+B.C_i')+A.(B'.C_i'+B.C_i)", dist], ["A'.(B⊕C_i)+A.(B⊕C_i)'", xor], ['A⊕B⊕C_i', xor]],
    pos: [["(A+(B+C_i).(B'+C_i')).(A'+(B+C_i').(B'+C_i))", dist], ["(A+(B⊕C_i)).(A'+(B⊕C_i)')", xor], ["A.(B⊕C_i)'+A'.(B⊕C_i)", open], ['A⊕B⊕C_i', xor]] },
  'fa-C': { out: 'C_o', eq: 'A.B+B.C_i+A.C_i', inputs: ABC,
    sop: [["B.C_i.(A'+A)+A.C_i.(B'+B)+A.B.(C_i'+C_i)", ['শেষ পদ তিনবার', 'last term 3 times']], ['A.B+B.C_i+A.C_i', comp]],
    pos: [["(A+B+C_i.C_i').(A+C_i+B.B').(B+C_i+A.A')", ['প্রথম পদ তিনবার', 'first term 3 times']], ['(A+B).(A+C_i).(B+C_i)', comp], ['(A+B.C_i).(B+C_i)', dist], ['A.B+A.C_i+B.C_i', open]] },
  'enc-A': { out: 'A', eq: 'I_2+I_3', inputs: I4, rows: ONE, sop: [['I_2+I_3', line]], pos: [["I_0'.I_1'", ['$I_0$ ও $I_1$ কোনোটিই 1 নয়', 'neither $I_0$ nor $I_1$ is 1']], ['I_2+I_3', ['তাহলে 1 আছে বাকি দুটির একটিতে', 'so the 1 is on one of the other two']]] },
  'enc-B': { out: 'B', eq: 'I_1+I_3', inputs: I4, rows: ONE, sop: [['I_1+I_3', line]], pos: [["I_0'.I_2'", ['$I_0$ ও $I_2$ কোনোটিই 1 নয়', 'neither $I_0$ nor $I_2$ is 1']], ['I_1+I_3', ['তাহলে 1 আছে বাকি দুটির একটিতে', 'so the 1 is on one of the other two']]] },
  'dec-0': { out: 'D_0', eq: "A'.B'", inputs: AB, sop: [], pos: [["(A+B').(A'+B.B')", dist], ["(A+B').A'", comp], ["A'.B'", abs]] },
  'dec-1': { out: 'D_1', eq: "A'.B", inputs: AB, sop: [], pos: [["(A+B).(A'+B.B')", dist], ["(A+B).A'", comp], ["A'.B", abs]] },
  'dec-2': { out: 'D_2', eq: "A.B'", inputs: AB, sop: [], pos: [["(A+B.B').(A'+B')", dist], ["A.(A'+B')", comp], ["A.B'", abs]] },
  'dec-3': { out: 'D_3', eq: 'A.B', inputs: AB, sop: [], pos: [["(A+B.B').(A'+B)", dist], ["A.(A'+B)", comp], ['A.B', abs]] },
} satisfies Record<string, Case>
export type CaseId = keyof typeof CASES

export const minterm = (inputs: string[], r: Bit[]) => r.map((b, i) => inputs[i] + (b ? '' : "'")).join('.')
export const maxterm = (inputs: string[], r: Bit[]) => r.map((b, i) => inputs[i] + (b ? "'" : '')).join('+')
/** সারি, আউটপুট এবং দুই আকারের প্রথম সমীকরণ */
export function derive(c: Case) {
  const e = parse(c.eq), rows = (c.rows ?? combinations(c.inputs.length)).map((r) => ({ r, y: evaluate(e, toEnv(c.inputs, r)) }))
  const ones = rows.filter((x) => x.y).map((x) => minterm(c.inputs, x.r)), zeros = rows.filter((x) => !x.y).map((x) => maxterm(c.inputs, x.r))
  return { rows, sop: ones.join('+'), pos: zeros.map((z) => (zeros.length > 1 ? `(${z})` : z)).join('.') }
}
