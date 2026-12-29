import type { Net } from '../lib/netlist'
/** দুই ইনপুটের গেট ধরে সবচেয়ে কম কয়টি লাগে (টেস্টে সব সম্ভাব্য বর্তনী খুঁজে যাচাই করা) */
export const MIN_GATES = {
  NAND: { NOT: 1, AND: 2, OR: 3, NAND: 1, NOR: 4, XOR: 4, XNOR: 5 },
  NOR: { NOT: 1, OR: 2, AND: 3, NOR: 1, NAND: 4, XNOR: 4, XOR: 5 },
}
const four = (op: 'NAND' | 'NOR'): Net => ({ inputs: ['A', 'B'], gates: [{ id: 'g1', op, in: ['A', 'B'] }, { id: 'g2', op, in: ['A', 'g1'] }, { id: 'g3', op, in: ['g1', 'B'] }, { id: 'g4', op, in: ['g2', 'g3'] }], outs: [{ name: 'Y', from: 'g4' }] })
/** চার NAND এ XOR, চার NOR এ XNOR */
export const XOR4 = { NAND: four('NAND'), NOR: four('NOR') }
