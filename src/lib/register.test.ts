import { describe, expect, it } from 'vitest'
import { toBits, toNum } from './coder'
import type { Bit } from './logic'
import { next } from './flipflop'
import { countOf, ffNeeded, rippleFrames, shift, syncNext, syncT } from './register'

const lsb = (n: number, w: number) => toBits(n, w).reverse()
describe('রেজিস্টার ও কাউন্টার', () => {
  it('শিফট: ডানে সরানো মানে 2 দিয়ে ভাগ, বামে মানে 2 দিয়ে গুণ, বেরোনো বিটসহ', () => {
    for (let n = 0; n < 16; n++) for (const b of [0, 1] as Bit[]) {
      const r = shift(toBits(n, 4), 'right', b), l = shift(toBits(n, 4), 'left', b)
      expect([toNum(r.r), r.out]).toEqual([(n >> 1) + 8 * b, n & 1]); expect([toNum(l.r), l.out]).toEqual([((n << 1) & 15) + b, n >> 3])
    }
  })
  it('রিপল ও সিনক্রোনাস দুটিই এক করে গোনে, শেষে শূন্যে ফেরে', () => {
    for (const w of [2, 3, 4]) for (let n = 0; n < 2 ** w; n++) {
      const q = lsb(n, w), M = 2 ** w, up = rippleFrames(q), dn = rippleFrames(q, 'down')
      expect(countOf(up.at(-1)!)).toBe((n + 1) % M); expect(countOf(dn.at(-1)!)).toBe((n + M - 1) % M); expect(countOf(syncNext(q))).toBe((n + 1) % M)
      for (const f of [up, dn]) for (let i = 1; i < f.length; i++) expect(f[i].filter((b, k) => b !== f[i - 1][k]).length).toBe(1)
      // T ফ্লিপ-ফ্লপের সংজ্ঞার সঙ্গে মেলে
      expect(syncNext(q)).toEqual(q.map((b, i) => next('T', { T: syncT(q)[i] }, b)))
    }
  })
  it('মডিউলাস', () => { expect([2, 3, 4, 5, 8, 9, 10, 16, 60].map(ffNeeded)).toEqual([1, 2, 2, 3, 3, 4, 4, 4, 6]) })
})
