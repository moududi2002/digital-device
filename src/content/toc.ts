import type { Tx } from '../lib/i18n'
export const PARTS: { name: Tx; topics: Tx[] }[] = [
  { name: ['ক. বুলিয়ান বীজগণিত', 'A. Boolean Algebra'], topics: [
    ['বুলিয়ান বীজগণিতের পরিচিতি', 'Introduction to Boolean Algebra'],
    ['মূলনীতি ও মৌলিক ধারণা', 'Principles and Basic Ideas'],
    ['বুলিয়ান ধ্রুবক ও চলক', 'Boolean Constants and Variables'],
    ['বুলিয়ান অপারেশন: AND, OR, NOT', 'Boolean Operations: AND, OR, NOT'],
    ['বুলিয়ান উপপাদ্য', 'Boolean Theorems'],
    ['উপপাদ্যের সাহায্যে সরলীকরণ', 'Simplifying with Theorems'],
    ['দ্বৈত নীতি', 'Principle of Duality'],
    ['ডি-মরগ্যানের সূত্র', 'De Morgan\'s Theorems'],
    ['ডি-মরগ্যানের সূত্রের প্রমাণ', 'Proof of De Morgan\'s Theorems'],
    ['লজিক ফাংশন সরলীকরণ', 'Logic Function Simplification'],
  ] },
  { name: ['খ. সত্যক সারণি ও লজিক গেট', 'B. Truth Table and Logic Gates'], topics: [
    ['সত্যক সারণি', 'Truth Table'], ['সত্যক সারণি তৈরির নিয়ম', 'Building a Truth Table'],
    ['মৌলিক গেট: AND, OR, NOT', 'Basic Gates: AND, OR, NOT'], ['যৌগিক গেট: NAND, NOR', 'Compound Gates: NAND, NOR'],
    ['বিশেষ গেট: XOR, XNOR', 'Special Gates: XOR, XNOR'], ['প্রতীক, সমীকরণ ও কার্যপ্রণালি', 'Symbols, Equations and Working'],
    ['সর্বজনীন গেট', 'Universal Gates'], ['NAND গেটের সর্বজনীনতা', 'Universality of NAND'], ['NOR গেটের সর্বজনীনতা', 'Universality of NOR'],
    ['শুধু NAND দিয়ে বাস্তবায়ন', 'NAND-only Implementation'], ['শুধু NOR দিয়ে বাস্তবায়ন', 'NOR-only Implementation'],
  ] },
  { name: ['গ. সমীকরণ ও লজিক বর্তনী', 'C. Equations and Logic Circuits'], topics: [
    ['সারণি থেকে সমীকরণ', 'Truth Table to Equation'], ['সমীকরণ থেকে সারণি', 'Equation to Truth Table'], ['SOP ও POS', 'SOP and POS'],
    ['সমীকরণ থেকে বর্তনী', 'Equation to Circuit'], ['বর্তনী থেকে সমীকরণ', 'Circuit to Equation'],
    ['জটিল বর্তনী বিশ্লেষণ', 'Analysing Larger Circuits'], ['সমতুল্য বর্তনী', 'Equivalent Circuits'],
  ] },
  { name: ['ঘ. ডিজিটাল ডিভাইস', 'D. Digital Devices'], topics: [
    ['এনকোডার', 'Encoder'], ['ডিকোডার', 'Decoder'], ['ফ্লিপ-ফ্লপ', 'Flip-Flop'], ['SR, D, JK ও T ফ্লিপ-ফ্লপ', 'SR, D, JK and T Flip-Flops'],
    ['অ্যাডার', 'Adder'], ['হাফ অ্যাডার', 'Half Adder'], ['ফুল অ্যাডার', 'Full Adder'], ['দুটি হাফ অ্যাডারে ফুল অ্যাডার', 'Full Adder from Two Half Adders'],
    ['NAND দিয়ে হাফ অ্যাডার', 'Half Adder with NAND'], ['NOR দিয়ে হাফ অ্যাডার', 'Half Adder with NOR'], ['NAND দিয়ে ফুল অ্যাডার', 'Full Adder with NAND'], ['NOR দিয়ে ফুল অ্যাডার', 'Full Adder with NOR'],
    ['সিরিয়াল অ্যাডার', 'Serial Binary Adder'], ['প্যারালাল অ্যাডার', 'Parallel Binary Adder'], ['সিরিয়াল ও প্যারালালের পার্থক্য', 'Serial versus Parallel'],
    ['রেজিস্টার', 'Register'], ['রেজিস্টারের কার্যপ্রণালি', 'How a Register Works'], ['কাউন্টার', 'Counter'], ['কাউন্টারের কার্যপ্রণালি', 'How a Counter Works'],
  ] },
]
export const TOPICS: Tx[] = PARTS.flatMap((p) => p.topics)
