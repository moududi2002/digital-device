import type { Page } from './types'
import { A1 } from './a1'
import { A2 } from './a2'
import { A3 } from './a3'
import { A4 } from './a4'
import { A5 } from './a5'
import { A6 } from './a6'
import { A7 } from './a7'
import { A8 } from './a8'
import { A9 } from './a9'
import { A10 } from './a10'

const body: Page[] = [
  { id: 'cover', kind: 'cover' },
  { id: 'inside', kind: 'inside' },
  { id: 'toc-1', kind: 'toc', part: 0, title: ['সূচিপত্র', 'Contents'], open: true },
  { id: 'toc-2', kind: 'toc', part: 1, title: ['সূচিপত্র', 'Contents'], open: true },
  ...A1, ...A2, ...A3, ...A4, ...A5, ...A6, ...A7, ...A8, ...A9, ...A10,
]
// মলাট বন্ধ হতে পৃষ্ঠাসংখ্যা জোড় হতে হয়
if (body.length % 2 === 0) body.push({ id: 'inside-back', kind: 'inside' })
export const PAGES: Page[] = [...body, { id: 'back', kind: 'back' }]
export const pageOfTopic = (n: number) => PAGES.findIndex((p) => p.topic === n)
