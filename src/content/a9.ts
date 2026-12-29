import { s, type Page } from './types'

const T = (rows: string[]) => rows.map((r) => r.split(' ').map((x) => s(x)))
const FA = ['0 0 0 0 0', '0 0 1 1 0', '0 1 0 1 0', '0 1 1 0 1', '1 0 0 1 0', '1 0 1 0 1', '1 1 0 0 1', '1 1 1 1 1']

export const A9: Page[] = [
  // ───── বিষয় ৩৩
  { id: '33-1', topic: 33, open: true, blocks: [
    { t: 'p', x: ['কম্পিউটার বিয়োগ, গুণ ও ভাগও শেষ পর্যন্ত যোগের মাধ্যমে করে। তাই যোগ করার বর্তনীটিই তার হিসাবের মূল যন্ত্র।', 'A computer ends up doing subtraction, multiplication and division through addition. So the circuit that adds is the heart of its arithmetic.'] },
    { t: 'def', x: ['যে সমবায় বর্তনী বাইনারি সংখ্যা যোগ করে, তাকে **অ্যাডার (Adder)** বা যোগের বর্তনী বলে।', 'An **adder (অ্যাডার)** is a combinational circuit that adds binary numbers.'] },
    { t: 'h', x: ['এক বিটের যোগ', 'Adding single bits'] },
    { t: 'tbl', mono: true, head: [['যোগ', 'Sum'], ['দশমিকে', 'In decimal'], ['বাইনারিতে', 'In binary'], ['নিচে বসে', 'Write'], ['হাতে থাকে', 'Carry']], rows: [[s('0 + 0'), s('0'), s('0'), s('0'), s('0')], [s('0 + 1'), s('1'), s('1'), s('1'), s('0')], [s('1 + 0'), s('1'), s('1'), s('1'), s('0')], [s('1 + 1'), s('2'), s('10'), s('0'), s('1')], [s('1 + 1 + 1'), s('3'), s('11'), s('1'), s('1')]] },
    { t: 'p', x: ['নিচে যা বসে তা **যোগফল (Sum, S)**, আর পরের ঘরে যা যায় তা **ক্যারি (Carry, C)** বা হাতের সংখ্যা।', 'What you write down is the **sum (যোগফল, S)**. What goes to the next column is the **carry (ক্যারি, C)**.'] },
    { t: 'exam', x: ['বাইনারি যোগে 1 + 1 = 10, কিন্তু বুলিয়ান যোগে §1+1 = 1§। প্রথমটি সংখ্যার যোগ, দ্বিতীয়টি OR। গুলিয়ে ফেলো না।', 'In binary addition 1 + 1 = 10, but in Boolean addition §1+1 = 1§. The first adds numbers; the second is OR. Do not confuse them.'] },
  ] },
  { id: '33-2', topic: 33, blocks: [
    { t: 'h', x: ['খাতার নিয়মে যোগ', 'Adding as on paper'] },
    { t: 'w', w: 'coladd', cap: ['বিটে চাপ দিলে সংখ্যা বদলায়', 'Press a bit to change the number'] },
    { t: 'p', x: ['ডানের ঘরে হাতের কিছু থাকে না, তাই সেখানে যোগ হয় **দুটি** বিট। বাকি সব ঘরে হাতের সংখ্যাসহ **তিনটি**। এ কারণেই অ্যাডার দুই রকম:', 'The right-hand column has no incoming carry, so only **two** bits are added there. Every other column adds **three**, including the carry. That is why there are two kinds of adder:'] },
    { t: 'ul', x: [['**হাফ অ্যাডার (Half Adder)**: দুটি বিট যোগ করে।', 'The **half adder (হাফ অ্যাডার)** adds two bits.'], ['**ফুল অ্যাডার (Full Adder)**: আগের ক্যারিসহ তিনটি বিট যোগ করে।', 'The **full adder (ফুল অ্যাডার)** adds three bits, including the incoming carry.']] },
    { t: 'mcq', x: [{ q: ['বাইনারি 1 + 1 + 1 এর যোগফল ও ক্যারি কত?', 'What are the sum and carry of binary 1 + 1 + 1?'], o: [['S = 0, C = 1', 'S = 0, C = 1'], s('S = 1, C = 0'), s('S = 1, C = 1'), s('S = 0, C = 0')], a: 2, w: ['দশমিকে 3, বাইনারিতে 11। তাই দুটিই 1।', '3 in decimal is 11 in binary, so both are 1.'] }] },
  ] },

  // ───── বিষয় ৩৪
  { id: '34-1', topic: 34, open: true, blocks: [
    { t: 'def', x: ['যে অ্যাডার **দুটি বিট** যোগ করে একটি যোগফল ও একটি ক্যারি দেয়, তাকে **হাফ অ্যাডার (Half Adder)** বলে।', 'A **half adder (হাফ অ্যাডার)** adds **two bits** and gives a sum and a carry.'] },
    { t: 'tbl', mono: true, head: [s('A'), s('B'), s('S'), s('C')], rows: T(['0 0 0 0', '0 1 1 0', '1 0 1 0', '1 1 0 1']) },
    { t: 'h', x: ['সারণি থেকে সমীকরণ', 'Equations from the table'] },
    { t: 'ul', x: [
      ["$S = 1$ দ্বিতীয় ও তৃতীয় সারিতে: $S = A'.B+A.B'$, অর্থাৎ $S = A⊕B$।", "$S = 1$ in the second and third rows: $S = A'.B+A.B'$, that is, $S = A⊕B$."],
      ['$C = 1$ কেবল শেষ সারিতে: $C = A.B$।', '$C = 1$ only in the last row: $C = A.B$.'],
    ] },
    { t: 'p', x: ['তাই একটি XOR ও একটি AND গেটেই হাফ অ্যাডার হয়। মৌলিক গেট দিয়ে বানালে XOR এর জায়গায় লাগে ২টি NOT, ২টি AND ও ১টি OR।', 'So one XOR and one AND gate make a half adder. With basic gates, the XOR is replaced by 2 NOT, 2 AND and 1 OR.'] },
    { t: 'h', x: ['"হাফ" কেন', 'Why "half"'] },
    { t: 'p', x: ['এতে আগের ঘরের ক্যারি ঢোকানোর পথ নেই। তাই কয়েক অঙ্কের সংখ্যা যোগে কেবল সবচেয়ে ডানের ঘরে এটি চলে, কাজের অর্ধেকটা যেন বাকি থাকে।', 'It has no way to take in the carry from the previous column. For longer numbers it works only in the right-most column, so half the job is still left.'] },
    { t: 'exam', x: ['উত্তরে দাও সংজ্ঞা, সত্যক সারণি, সমীকরণ ও বর্তনী।', 'Give the definition, truth table, equations and circuit.'] },
  ] },
  { id: '34-1b', topic: 34, blocks: [
    { t: 'h', x: ['যোগফল S: টেবিল থেকে সমীকরণ', 'Sum S: from the table to the equation'] },
    { t: 'ul', x: [
      ['**মিনটার্ম**: $S = 1$ এর সারি। মান 1 হলে চলক, 0 হলে পূরক, তারপর গুণ। মিনটার্মগুলো যোগ করলে SOP।', '**Minterm**: a row with $S = 1$. Take the variable for 1, its complement for 0, and multiply. Add the minterms to get SOP.'],
      ['**ম্যাক্সটার্ম**: $S = 0$ এর সারি। মান 0 হলে চলক, 1 হলে পূরক, তারপর যোগ। ম্যাক্সটার্মগুলো গুণ করলে POS।', '**Maxterm**: a row with $S = 0$. Take the variable for 0, its complement for 1, and add. Multiply the maxterms to get POS.'],
    ] },
    { t: 'w', w: 'dv-ha-S', cap: ['সারিতে চাপ দাও, পদটি কীভাবে হলো দেখাবে', 'Press a row to see how its term is made'] },
    { t: 'p', x: ['দুই পথে গিয়ে একই ফল: $S = A⊕B$।', 'Both routes end at the same place: $S = A⊕B$.'] },
  ] },
  { id: '34-1c', topic: 34, blocks: [
    { t: 'h', x: ['ক্যারি C: টেবিল থেকে সমীকরণ', 'Carry C: from the table to the equation'] },
    { t: 'w', w: 'dv-ha-C', cap: ['ক্যারির কলামে 1 একটিই, তাই মিনটার্মও একটি', 'The carry column has a single 1, so there is one minterm'] },
    { t: 'p', x: ['SOP এ এক ধাপেই $C = A.B$। POS এ তিনটি ম্যাক্সটার্ম সরল করতে হয়। তাই কলামে 1 কম থাকলে SOP, আর 0 কম থাকলে POS ধরলে কাজ কমে।', 'SOP gives $C = A.B$ in one step, while POS needs three maxterms simplified. So use SOP when a column has few 1s and POS when it has few 0s.'] },
  ] },
  { id: '34-2', topic: 34, blocks: [
    { t: 'h', x: ['হাফ অ্যাডার চালাও', 'Run the half adder'] },
    { t: 'w', w: 'ha', cap: ['একই সারণি, দুই রকম বর্তনী', 'One table, two circuits'] },
    { t: 'mcq', x: [
      { q: ['হাফ অ্যাডারে $S = 0$, $C = 1$ হলে $A,B$ কত?', 'In a half adder $S = 0$ and $C = 1$. What are $A,B$?'], o: [s('0, 0'), s('0, 1'), s('1, 0'), s('1, 1')], a: 3, w: ['$C = A.B$, তাই দুটিই 1 হতে হবে।', '$C = A.B$, so both must be 1.'] },
    ] },
  ] },

  { id: '34-3', topic: 34, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'mcq', x: [
      { q: ['কোন ফল হাফ অ্যাডারে কখনো আসে না?', 'Which result never comes out of a half adder?'], o: [s('S = 0, C = 0'), s('S = 1, C = 0'), s('S = 0, C = 1'), s('S = 1, C = 1')], a: 3, w: ['দুই বিটের যোগ সর্বোচ্চ 2, বাইনারিতে 10। 11 মানে 3, তাতে তিনটি 1 লাগে।', 'Two bits add up to at most 2, which is 10. 11 means 3 and needs three 1s.'] },
      { q: ['হাফ অ্যাডারের $S$ গেটটি ভুল করে OR দিয়ে বানানো হলো। কোন ইনপুটে ভুল ধরা পড়বে?', 'The $S$ gate of a half adder was built with OR by mistake. Which input shows the fault?'], o: [s('00'), s('01'), s('10'), s('11')], a: 3, w: ['11 তে XOR দেয় 0, কিন্তু OR দেয় 1। বাকি তিনটিতে দুটির ফল একই।', 'For 11, XOR gives 0 but OR gives 1. For the other three they agree.'] },
    ] },
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ['একটি খেলায় দুজন খেলোয়াড় একটি করে বোতাম চাপতে পারে। যন্ত্রটি দুটি বাতিতে বাইনারিতে দেখায় মোট কয়টি বোতাম চাপা হয়েছে।', 'In a game two players may each press a button. Two lamps show in binary how many buttons are pressed.'], parts: [
      { q: ['ক. ক্যারি কী?', 'a. What is a carry?'], a: ['কোনো ঘরের যোগফল এক অঙ্কে না ধরলে যে অংশ পরের ঘরে যোগ হতে যায়।', 'The part of a column\'s sum that does not fit in one digit and goes to the next column.'] },
      { q: ['খ. বাতি দুটি লাগে কেন?', 'b. Why are two lamps needed?'], a: ['ফল হতে পারে 0, 1 বা 2। 2 এর বাইনারি 10, যা লিখতে দুই বিট লাগে।', 'The result can be 0, 1 or 2. In binary 2 is 10, which needs two bits.'] },
      { q: ['গ. যন্ত্রটির সত্যক সারণি ও সমীকরণ লেখো।', 'c. Give its truth table and equations.'], a: ['এটি হাফ অ্যাডার। 00 এ 00, 01 ও 10 এ 01, 11 তে 10 (বামে ক্যারি, ডানে যোগফল)। $S = A⊕B$, $C = A.B$।', 'It is a half adder. 00 gives 00, 01 and 10 give 01, and 11 gives 10 (carry on the left, sum on the right). $S = A⊕B$, $C = A.B$.'] },
      { q: ['ঘ. তিনজন খেলোয়াড় হলে একই যন্ত্র চলবে? কী বদলাতে হবে?', 'd. Would the same device work for three players? What must change?'], a: ['চলবে না, কারণ হাফ অ্যাডারে তৃতীয় ইনপুটের জায়গা নেই। ফুল অ্যাডার লাগবে। তিনটি বোতামে ফল সর্বোচ্চ 3, বাইনারিতে 11, তাই বাতি দুটিই যথেষ্ট।', 'No, a half adder has no third input. A full adder is needed. With three buttons the most is 3, or 11 in binary, so two lamps are still enough.'] },
    ] } },
  ] },

  // ───── বিষয় ৩৫
  { id: '35-1', topic: 35, open: true, blocks: [
    { t: 'def', x: ['যে অ্যাডার **ক্যারিসহ তিনটি বিট** যোগ করে একটি যোগফল ও একটি ক্যারি দেয়, তাকে **ফুল অ্যাডার (Full Adder)** বলে।', 'A **full adder (ফুল অ্যাডার)** adds **three bits, one of them a carry**, and gives a sum and a carry.'] },
    { t: 'p', x: ['$C_i$ হলো আগের ঘর থেকে আসা ক্যারি (Carry in), আর $C_o$ পরের ঘরে যাওয়া ক্যারি (Carry out)।', '$C_i$ is the carry coming in from the previous column (carry in), and $C_o$ is the carry going out to the next (carry out).'] },
    { t: 'tbl', mono: true, head: [s('A'), s('B'), s('$C_i$'), s('S'), s('$C_o$')], rows: T(FA) },
    { t: 'p', x: ['মনে রাখার উপায়: 1 এর সংখ্যা **বিজোড়** হলে $S = 1$। 1 এর সংখ্যা **দুই বা তিন** হলে $C_o = 1$।', 'To remember it: $S = 1$ when the number of 1s is **odd**. $C_o = 1$ when there are **two or three** 1s.'] },
    { t: 'eq', x: ["S = A'.B'.C_i+A'.B.C_i'+A.B'.C_i'+A.B.C_i", "C_o = A'.B.C_i+A.B'.C_i+A.B.C_i'+A.B.C_i"] },
  ] },
  { id: '35-1b', topic: 35, blocks: [
    { t: 'h', x: ['যোগফল S: টেবিল থেকে সমীকরণ', 'Sum S: from the table to the equation'] },
    { t: 'w', w: 'dv-fa-S', cap: ['চারটি মিনটার্ম, চারটি ম্যাক্সটার্ম, একই ফল', 'Four minterms, four maxterms, one result'] },
  ] },
  { id: '35-1c', topic: 35, blocks: [
    { t: 'h', x: ['ক্যারি: টেবিল থেকে সমীকরণ', 'Carry: from the table to the equation'] },
    { t: 'w', w: 'dv-fa-C', cap: ['অর্থাৎ যেকোনো দুটি ইনপুট 1 হলেই ক্যারি আসে', 'In words: a carry appears when any two inputs are 1'] },
  ] },
  { id: '35-2', topic: 35, blocks: [
    { t: 'h', x: ['যোগফলের সরলীকরণ', 'Simplifying the sum'] },
    { t: 'prf', x: [["A'.B'.C_i+A'.B.C_i'+A.B'.C_i'+A.B.C_i", s('$S$')], ["A'.(B'.C_i+B.C_i')+A.(B'.C_i'+B.C_i)", ["$A'$ ও $A$ সাধারণ", "$A'$ and $A$ are common"]], ["A'.(B⊕C_i)+A.(B⊕C_i)'", ['XOR ও XNOR এর সংজ্ঞা', 'definitions of XOR and XNOR']], ['A⊕(B⊕C_i)', s("§A'.X+A.X' = A⊕X§")], ['A⊕B⊕C_i', ['বন্ধনী লাগে না', 'no brackets needed']]] },
    { t: 'h', x: ['ক্যারির সরলীকরণ', 'Simplifying the carry'] },
    { t: 'p', x: ['$A.B.C_i$ পদটিকে আরও দুবার লেখা যায়, কারণ §X+X = X§। তাতে তিন জোড়া তৈরি হয়।', 'The term $A.B.C_i$ may be written twice more because §X+X = X§. That makes three pairs.'] },
    { t: 'prf', x: [["A'.B.C_i+A.B'.C_i+A.B.C_i'+A.B.C_i", s('$C_o$')], ["(A'.B.C_i+A.B.C_i)+(A.B'.C_i+A.B.C_i)+(A.B.C_i'+A.B.C_i)", ['জোড়া বানিয়ে', 'make pairs']], ["B.C_i.(A'+A)+A.C_i.(B'+B)+A.B.(C_i'+C_i)", ['বিভাজন', 'distributive']], ['B.C_i+A.C_i+A.B', s("§X'+X = 1§")]] },
    { t: 'h', x: ['মনে রাখার সমীকরণ', 'The equations to remember'] },
    { t: 'eq', x: ['S = A⊕B⊕C_i', 'C_o = A.B+B.C_i+A.C_i'] },
    { t: 'exam', x: ['প্রশ্নে "সত্যক সারণি থেকে সমীকরণ প্রমাণ করো" থাকলে উপরের দুটি সরলীকরণই দিতে হবে।', 'If the question asks you to derive the equations from the truth table, show both simplifications above.'] },
  ] },
  { id: '35-3', topic: 35, blocks: [
    { t: 'h', x: ['ফুল অ্যাডার চালাও', 'Run the full adder'] },
    { t: 'w', w: 'fa' },
  ] },
  { id: '35-4', topic: 35, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'mcq', x: [
      { q: ['ফুল অ্যাডারে $A = 1$, $B = 0$, $C_i = 1$। $S$ ও $C_o$ কত?', 'In a full adder $A = 1$, $B = 0$, $C_i = 1$. What are $S$ and $C_o$?'], o: [s('0, 1'), s('1, 0'), s('1, 1'), s('0, 0')], a: 0, w: ['1 + 0 + 1 = 2, বাইনারিতে 10। তাই S = 0, ক্যারি 1।', '1 + 0 + 1 = 2, which is 10. So S = 0 and the carry is 1.'] },
      { q: ['$C_i = 0$ রাখলে ফুল অ্যাডার কীসের মতো কাজ করে?', 'With $C_i = 0$, what does a full adder behave like?'], o: [['ডিকোডার', 'decoder'], ['হাফ অ্যাডার', 'half adder'], ['OR গেট', 'OR gate'], ['রেজিস্টার', 'register']], a: 1, w: ['$S = A⊕B$ ও $C_o = A.B$ হয়ে যায়।', 'It becomes $S = A⊕B$ and $C_o = A.B$.'] },
    ] },
    { t: 'h', x: ['হাফ ও ফুল অ্যাডারের পার্থক্য', 'Half and full adder compared'] },
    { t: 'tbl', head: [['বিষয়', 'Point'], ['হাফ অ্যাডার', 'Half adder'], ['ফুল অ্যাডার', 'Full adder']], rows: [
      [['ইনপুট', 'Inputs'], ['২টি', '2'], ['৩টি', '3']], [['সত্যক সারণির সারি', 'Rows in the table'], ['৪', '4'], ['৮', '8']], [['আগের ক্যারি', 'Incoming carry'], ['নিতে পারে না', 'cannot take it'], ['নিতে পারে', 'takes it']], [['গেট', 'Gates'], ['১ XOR, ১ AND', '1 XOR, 1 AND'], ['২ XOR, ৩ AND, ১ OR', '2 XOR, 3 AND, 1 OR']],
    ] },
    { t: 'h', x: ['সমস্যা সমাধান', 'Problem solving'] },
    { t: 'qa', x: [
      { q: ['কোন কোন ইনপুটে ফুল অ্যাডারের $S$ ও $C_o$ সমান?', 'For which inputs are $S$ and $C_o$ equal?'], a: ['দুটিই 0 যখন ইনপুট 000, আর দুটিই 1 যখন 111। বাকি ছয় সারিতে আলাদা।', 'Both are 0 for 000 and both are 1 for 111. They differ in the other six rows.'] },
      { q: ['$C_o = A.B+C_i.(A⊕B)$ ও কি ঠিক?', 'Is $C_o = A.B+C_i.(A⊕B)$ also correct?'], a: ['হ্যাঁ, §A.B+C_i.(A⊕B) = A.B+B.C_i+A.C_i§। দুটিই 1 হলে $A.B$ ধরে নেয়, একটিমাত্র 1 হলে ক্যারি নির্ভর করে $C_i$ এর উপর। দুই হাফ অ্যাডারে এই রূপটিই লাগে।', 'Yes, §A.B+C_i.(A⊕B) = A.B+B.C_i+A.C_i§. If both are 1, $A.B$ covers it; if only one is 1, the carry depends on $C_i$. The two-half-adder circuit uses this form.'] },
    ] },
  ] },

  // ───── বিষয় ৩৬
  { id: '36-1', topic: 36, open: true, blocks: [
    { t: 'p', x: ['তিনটি সংখ্যা যোগ করতে আমরা আগে দুটি যোগ করি, তারপর তৃতীয়টি। ফুল অ্যাডারও ঠিক তা-ই করতে পারে: পরপর **দুটি হাফ অ্যাডার**, আর ক্যারি মেলাতে **একটি OR গেট**।', 'To add three numbers we first add two, then the third. A full adder can do the same: **two half adders** in a row and **one OR gate** to join the carries.'] },
    { t: 'ol', x: [
      ['প্রথম হাফ অ্যাডার: $S_1 = A⊕B$, $C_1 = A.B$', 'First half adder: $S_1 = A⊕B$, $C_1 = A.B$'],
      ['দ্বিতীয় হাফ অ্যাডার: $S_2 = S_1⊕C_i$, $C_2 = S_1.C_i$', 'Second half adder: $S_2 = S_1⊕C_i$, $C_2 = S_1.C_i$'],
      ['শেষ ফল: $S = S_2$ এবং $C_o = C_1+C_2$', 'Final result: $S = S_2$ and $C_o = C_1+C_2$'],
    ] },
    { t: 'h', x: ['প্রমাণ', 'Proof'] },
    { t: 'p', x: ['যোগফল: $S_2 = (A⊕B)⊕C_i$, যা ফুল অ্যাডারের $S$। ক্যারির জন্য ফুল অ্যাডারের সারণি থেকে শুরু করি।', 'Sum: $S_2 = (A⊕B)⊕C_i$, which is the $S$ of a full adder. For the carry, start from the full adder\'s table.'] },
    { t: 'prf', x: [["A'.B.C_i+A.B'.C_i+A.B.C_i'+A.B.C_i", s('$C_o$')], ["C_i.(A'.B+A.B')+A.B.(C_i'+C_i)", ['বিভাজন', 'distributive']], ['C_i.(A⊕B)+A.B', s("§C_i'+C_i = 1§")]] },
    { t: 'p', x: ['প্রথম পদ $C_2$, দ্বিতীয় পদ $C_1$। তাই $C_o = C_1+C_2$।', 'The first term is $C_2$ and the second is $C_1$, so $C_o = C_1+C_2$.'] },
    { t: 'exam', x: ['বোর্ডে খুব বেশি আসা প্রশ্ন। চিত্রে $S_1$, $C_1$, $C_2$ নামগুলো লিখে দাও, তারপর প্রমাণ।', 'A very common board question. Label $S_1$, $C_1$ and $C_2$ in the figure, then give the proof.'] },
  ] },
  { id: '36-2', topic: 36, blocks: [
    { t: 'h', x: ['দুটি হাফ অ্যাডার, একটি ফুল অ্যাডার', 'Two half adders, one full adder'] },
    { t: 'w', w: 'twoha', cap: ['সংকেত আগে প্রথম হাফ অ্যাডার পার হয়, তারপর দ্বিতীয়টি', 'The signal passes the first half adder, then the second'] },
  ] },
  { id: '36-3', topic: 36, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'mcq', x: [
      { q: ['দুটি হাফ অ্যাডার দিয়ে ফুল অ্যাডার বানাতে বাড়তি কোন গেট লাগে?', 'Which extra gate is needed to make a full adder from two half adders?'], o: [s('AND'), s('OR'), s('NOT'), s('NOR')], a: 1, w: ['দুটি ক্যারির যেকোনো একটি 1 হলেই শেষ ক্যারি 1।', 'The final carry is 1 if either of the two carries is 1.'] },
      { q: ['$C_1$ ও $C_2$ একসঙ্গে 1 হতে পারে কি?', 'Can $C_1$ and $C_2$ both be 1?'], o: [['হ্যাঁ, 111 তে', 'yes, for 111'], ['হ্যাঁ, 110 তে', 'yes, for 110'], ['না, কখনো নয়', 'no, never'], ['ক্লকের উপর নির্ভর করে', 'it depends on the clock']], a: 2, w: ['$C_1 = 1$ হলে $A = B = 1$, তখন $S_1 = 0$, তাই $C_2 = 0$। এ কারণে OR এর বদলে XOR দিলেও চলত।', 'If $C_1 = 1$ then $A = B = 1$, so $S_1 = 0$ and $C_2 = 0$. That is why XOR would also work in place of OR.'] },
    ] },
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ['একটি বর্তনী $A$ ও $B$ যোগ করে $S_1$ ও $C_1$ দেয়। একই রকম আরেকটি বর্তনী $S_1$ এর সঙ্গে $C_i$ যোগ করে। শেষে একটি গেট দুই ক্যারি মিলিয়ে দেয়।', 'A circuit adds $A$ and $B$ to give $S_1$ and $C_1$. Another circuit of the same kind adds $C_i$ to $S_1$. A final gate joins the two carries.'], parts: [
      { q: ['ক. হাফ অ্যাডার কী?', 'a. What is a half adder?'], a: ['যে সমবায় বর্তনী দুটি বিট যোগ করে যোগফল ও ক্যারি দেয়।', 'A combinational circuit that adds two bits and gives a sum and a carry.'] },
      { q: ['খ. 1 + 1 = 1 এবং 1 + 1 = 10, দুটিই ঠিক হতে পারে কীভাবে?', 'b. How can both 1 + 1 = 1 and 1 + 1 = 10 be right?'], a: ['প্রথমটি বুলিয়ান যোগ, অর্থাৎ OR। দ্বিতীয়টি বাইনারি সংখ্যার যোগ, যেখানে 10 মানে দশমিক 2।', 'The first is Boolean addition, that is, OR. The second adds binary numbers, where 10 means decimal 2.'] },
      { q: ['গ. $A = 1$, $B = 1$, $C_i = 1$ হলে প্রতিটি অংশের আউটপুট দেখাও।', 'c. Show the output of each part for $A = 1$, $B = 1$, $C_i = 1$.'], a: ['প্রথমটি: $S_1 = 0$, $C_1 = 1$। দ্বিতীয়টি: $S = 0⊕1$, অর্থাৎ 1, আর $C_2 = 0$। শেষ গেট: $C_o = 1$। ফল 11, দশমিকে 3।', 'First: $S_1 = 0$, $C_1 = 1$. Second: $S = 0⊕1$, which is 1, and $C_2 = 0$. Final gate: $C_o = 1$. The result is 11, or 3.'] },
      { q: ['ঘ. দেখাও যে পুরো বর্তনীটি একটি ফুল অ্যাডার।', 'd. Show that the whole circuit is a full adder.'], a: ['$S = (A⊕B)⊕C_i$ সরাসরি মেলে। ক্যারি $A.B+C_i.(A⊕B)$, আর §A.B+C_i.(A⊕B) = A.B+B.C_i+A.C_i§। দুটিই ফুল অ্যাডারের সমীকরণ।', '$S = (A⊕B)⊕C_i$ matches at once. The carry is $A.B+C_i.(A⊕B)$, and §A.B+C_i.(A⊕B) = A.B+B.C_i+A.C_i§. Both are the full adder\'s equations.'] },
    ] } },
  ] },

  // ───── বিষয় ৩৭–৪০
  { id: '37-1', topic: 37, open: true, blocks: [
    { t: 'p', x: ['XOR বানাতে ৪টি NAND লাগে, সেটি ২০ নম্বর বিষয়ে দেখেছ। তার প্রথম গেটটিই দেয় $(A.B)\'$। সেটি একবার উল্টে দিলেই ক্যারি। তাই মোট ৫টি NAND।', 'You saw in topic 20 that XOR takes 4 NANDs. Its first gate already gives $(A.B)\'$. Invert that once and you have the carry, so 5 NANDs do it all.'] },
    { t: 'prf', x: [["A.B'+A'.B", s('$S$')], ["A.(A'+B')+B.(A'+B')", s("§A.A' = 0§")], ["A.(A.B)'+B.(A.B)'", ['ডি-মরগ্যান', 'De Morgan']], ["((A.(A.B)')'.(B.(A.B)')')'", ['দুটি দাগ ও ডি-মরগ্যান', 'two bars, then De Morgan']]] },
    { t: 'prf', x: [['A.B', s('$C$')], ["((A.B)')'", ['দুটি দাগ', 'two bars']]] },
    { t: 'h', x: ['গেট ধরে ধরে', 'Gate by gate'] },
    { t: 'ol', x: [
      ["$A$ ও $B$ এর NAND: $(A.B)'$। এটিই সবার কাজে লাগে।", "NAND of $A$ and $B$: $(A.B)'$. Everything else uses it."],
      ['$A$ এর সঙ্গে সেটির NAND।', 'NAND of $A$ with it.'],
      ['প্রথম গেটের আউটপুট একটি NAND এর দুই ইনপুটেই দাও: $C$।', 'Feed the first output to both inputs of a NAND: this is $C$.'],
      ['$B$ এর সঙ্গে সেটির NAND।', 'NAND of $B$ with it.'],
      ['দ্বিতীয় ও চতুর্থটির NAND: এটিই $S$।', 'NAND of the second and fourth: this is $S$.'],
    ] },
  ] },
  { id: '37-2', topic: 37, blocks: [
    { t: 'h', x: ['৫টি NAND এ হাফ অ্যাডার', 'A half adder from 5 NANDs'] },
    { t: 'w', w: 'ha-nand' },
    { t: 'mcq', x: [{ q: ['হাফ অ্যাডারের NAND বর্তনীতে ক্যারি পেতে কোনটি উল্টাতে হয়?', 'Which signal is inverted to get the carry in the NAND half adder?'], o: [s('$A⊕B$'), s("$(A.B)'$"), s("$A'$"), s('$A+B$')], a: 1, w: ["প্রথম গেটেই $(A.B)'$ তৈরি, উল্টালে $A.B$।", "The first gate gives $(A.B)'$; inverted, it is $A.B$."] }] },
  ] },
  { id: '38-1', topic: 38, open: true, blocks: [
    { t: 'p', x: ['NOR এও লাগে ৫টি। এখানে আগে বানাও ক্যারি, তারপর তাকে যোগফলে কাজে লাগাও।', 'NOR also needs 5. Here you make the carry first and then use it for the sum.'] },
    { t: 'prf', x: [['A.B', s('$C$')], ["(A'+B')'", ['ডি-মরগ্যান', 'De Morgan']]] },
    { t: 'prf', x: [["A.B'+A'.B", s('$S$')], ["(A+B).(A'+B')", ['POS আকার', 'POS form']], ["(A+B).(A.B)'", ['ডি-মরগ্যান', 'De Morgan']], ["((A+B)'+A.B)'", ['ডি-মরগ্যান', 'De Morgan']]] },
    { t: 'h', x: ['গেট ধরে ধরে', 'Gate by gate'] },
    { t: 'ul', x: [
      ['$A$ এর NOT, $B$ এর NOT: দুটি NOR, প্রতিটির দুই ইনপুট জোড়া।', 'NOT of $A$ and NOT of $B$: two NORs, each with its inputs joined.'],
      ['দুটি পূরকের NOR: $C$।', 'NOR of the two complements: $C$.'],
      ["$A$ ও $B$ এর NOR: $(A+B)'$।", "NOR of $A$ and $B$: $(A+B)'$."],
      ["$C$ ও $(A+B)'$ এর NOR: $S$।", "NOR of $C$ and $(A+B)'$: $S$."],
    ] },
  ] },
  { id: '38-2', topic: 38, blocks: [
    { t: 'h', x: ['৫টি NOR এ হাফ অ্যাডার', 'A half adder from 5 NORs'] },
    { t: 'w', w: 'ha-nor' },
    { t: 'mcq', x: [{ q: ["$(A+B)'$ ও $A.B$ দুটিই 0 হলে ইনপুট কেমন?", "What are the inputs when $(A+B)'$ and $A.B$ are both 0?"], o: [['দুটিই 0', 'both 0'], ['দুটিই 1', 'both 1'], ['দুটি আলাদা', 'different'], ['যেকোনো', 'any']], a: 2, w: ['প্রথমটি 0 মানে অন্তত একটি 1, দ্বিতীয়টি 0 মানে দুটিই 1 নয়। তাই আলাদা, আর তখনই $S = 1$।', 'The first being 0 means at least one 1; the second being 0 means not both. So they differ, and that is when $S = 1$.'] }] },
  ] },
  { id: '39-1', topic: 39, open: true, blocks: [
    { t: 'p', x: ['দুটি হাফ অ্যাডার পরপর বসাও। প্রতিটির XOR এ ৪টি NAND, আর শেষে OR এর কাজ করে ১টি। মোট ৯টি।', 'Put two half adders in a row. Each XOR takes 4 NANDs, and 1 more does the job of the OR. That makes 9.'] },
    { t: 'prf', x: [['A.B+C_i.(A⊕B)', s('$C_o$')], ["((A.B)'.(C_i.(A⊕B))')'", ['দুটি দাগ ও ডি-মরগ্যান', 'two bars, then De Morgan']]] },
    { t: 'p', x: ["$(A.B)'$ ও $(C_i.(A⊕B))'$ দুটিই XOR এর ভেতরে আগে থেকে তৈরি। তাই ক্যারির জন্য বাড়তি লাগে একটিমাত্র গেট।", "Both $(A.B)'$ and $(C_i.(A⊕B))'$ already exist inside the XORs, so the carry needs just one more gate."] },
    { t: 'h', x: ['গেট ধরে ধরে', 'Gate by gate'] },
    { t: 'ol', x: [
      ['প্রথম ৪টি NAND: $A⊕B$।', 'The first 4 NANDs: $A⊕B$.'],
      ['পরের ৪টি NAND: $(A⊕B)⊕C_i$, অর্থাৎ $S$।', 'The next 4 NANDs: $(A⊕B)⊕C_i$, that is, $S$.'],
      ['শেষটি দুই XOR এর প্রথম গেট দুটিকে মেলায়: $C_o$।', 'The last joins the first gate of each XOR: $C_o$.'],
    ] },
  ] },
  { id: '39-2', topic: 39, blocks: [
    { t: 'h', x: ['৯টি NAND এ ফুল অ্যাডার', 'A full adder from 9 NANDs'] },
    { t: 'w', w: 'fa-nand' },
  ] },
  { id: '40-1', topic: 40, open: true, blocks: [
    { t: 'p', x: ["একই নকশায় NAND এর জায়গায় NOR বসাও। চারটি NOR দেয় XNOR, কিন্তু পরপর দুবার XNOR করলে আবার XOR এর ফলই আসে।", "Take the same layout and put NOR in place of NAND. Four NORs give XNOR, but doing XNOR twice brings back the XOR result."] },
    { t: 'prf', x: [['A⊕B⊕C_i', s('$S$')], ["((A⊕B)'⊕C_i)'", ['দুটি পূরক কেটে যায়', 'the two complements cancel']]] },
    { t: 'prf', x: [['A.B+C_i.(A⊕B)', s('$C_o$')], ["(A+B).((A⊕B)'+C_i)", ['POS আকার', 'POS form']], ["((A+B)'+((A⊕B)'+C_i)')'", ['ডি-মরগ্যান', 'De Morgan']]] },
    { t: 'h', x: ['গেট ধরে ধরে', 'Gate by gate'] },
    { t: 'ol', x: [
      ["প্রথম ৪টি NOR: $(A⊕B)'$।", "The first 4 NORs: $(A⊕B)'$."],
      ['পরের ৪টি NOR: তার সঙ্গে $C_i$ এর XNOR, অর্থাৎ $S$।', 'The next 4 NORs: its XNOR with $C_i$, that is, $S$.'],
      ['শেষটি দুই XNOR এর প্রথম গেট দুটিকে মেলায়: $C_o$।', 'The last joins the first gate of each XNOR: $C_o$.'],
    ] },
  ] },
  { id: '40-2', topic: 40, blocks: [
    { t: 'h', x: ['৯টি NOR এ ফুল অ্যাডার', 'A full adder from 9 NORs'] },
    { t: 'w', w: 'fa-nor' },
  ] },
  { id: '40-3', topic: 40, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'tbl', mono: true, head: [['অ্যাডার', 'Adder'], ['শুধু NAND', 'NAND only'], ['শুধু NOR', 'NOR only']], rows: [[['হাফ', 'Half'], s('5'), s('5')], [['ফুল', 'Full'], s('9'), s('9')]] },
    { t: 'mcq', x: [
      { q: ['ফুল অ্যাডার বানাতে XOR এর জন্য কয়টি NAND লাগে?', 'How many NANDs are used for the XORs in a full adder?'], o: [s('4'), s('5'), s('8'), s('9')], a: 2, w: ['দুটি XOR, প্রতিটিতে 4টি, মোট 8টি। নবমটি ক্যারির।', 'Two XORs with 4 each make 8. The ninth is for the carry.'] },
    ] },
    { t: 'h', x: ['সমস্যা সমাধান', 'Problem solving'] },
    { t: 'qa', x: [
      { q: ['হাতে শুধু 7400 আইসি, প্রতিটিতে ৪টি NAND। হাফ ও ফুল অ্যাডারে কয়টি করে আইসি লাগবে?', 'You have only 7400 chips with 4 NANDs each. How many chips for a half and a full adder?'], a: ['হাফ অ্যাডারে 5টি গেট, তাই 2টি আইসি। ফুল অ্যাডারে 9টি গেট, তাই 3টি আইসি।', 'A half adder has 5 gates, so 2 chips. A full adder has 9 gates, so 3 chips.'] },
      { q: ['কারখানায় শুধু এক রকম গেট ব্যবহারের সুবিধা কী?', 'Why would a factory use only one kind of gate?'], a: ['একটিমাত্র যন্ত্রাংশ বানাতে, কিনতে ও মজুত রাখতে হয়। তাতে খরচ ও ভুল দুটিই কমে।', 'Only one part has to be made, bought and stored, which cuts both cost and mistakes.'] },
    ] },
    { t: 'sum', x: ['XOR এর ভেতরে তৈরি হওয়া মাঝের মানগুলো আবার ব্যবহার করলেই গেট কমে।', 'Gates are saved by reusing the values already made inside the XOR.'] },
  ] },

  // ───── বিষয় ৪১
  { id: '41-1', topic: 41, open: true, blocks: [
    { t: 'p', x: ['একটি ফুল অ্যাডার এক ঘরের যোগ পারে। চার ঘরের সংখ্যা যোগ করতে হলে কী করবে? একটি উপায়: **একটিই** ফুল অ্যাডার, তাকে দিয়ে এক এক করে প্রতিটি ঘর করানো।', 'One full adder can add one column. What about a four-column number? One way is to use a **single** full adder and give it the columns one after another.'] },
    { t: 'def', x: ['যে অ্যাডার একটিমাত্র ফুল অ্যাডার দিয়ে **প্রতি ক্লক পালসে এক জোড়া বিট** করে ডান থেকে বামে যোগ করে, তাকে **সিরিয়াল অ্যাডার (Serial Adder)** বলে।', 'A **serial adder (সিরিয়াল অ্যাডার)** uses one full adder to add **one pair of bits on each clock pulse**, from right to left.'] },
    { t: 'h', x: ['কী কী লাগে', 'What it needs'] },
    { t: 'tbl', head: [['অংশ', 'Part'], ['কাজ', 'Job']], rows: [
      [['দুটি শিফট রেজিস্টার', 'Two shift registers'], ['A ও B রাখে, প্রতি পালসে এক ঘর ডানে সরায়', 'hold A and B, shifting one place right on each pulse']],
      [['ফুল অ্যাডার', 'Full adder'], ['ডানের দুটি বিট ও ক্যারি যোগ করে', 'adds the two right-hand bits and the carry']],
      [['একটি D ফ্লিপ-ফ্লপ', 'One D flip-flop'], ['ক্যারি পরের পালস পর্যন্ত ধরে রাখে', 'keeps the carry until the next pulse']],
      [['যোগফলের রেজিস্টার', 'Sum register'], ['S গুলো একে একে জমা করে', 'collects the S bits one by one']],
      [['ক্লক পালস', 'Clock pulse'], ['সবাইকে একই তালে চালায়', 'keeps everything in step']],
    ] },
    { t: 'p', x: ['**শিফট রেজিস্টার (Shift Register)** হলো পাশাপাশি কয়েকটি ফ্লিপ-ফ্লপ, যেখানে প্রতি পালসে প্রতিটি বিট পাশের ঘরে চলে যায়। রেজিস্টার নিয়ে বিস্তারিত আসছে শেষ ধাপে।', 'A **shift register (শিফট রেজিস্টার)** is a row of flip-flops in which every bit moves to the next place on each pulse. Registers are covered in detail later.'] },
    { t: 'p', x: ['n বিট যোগ করতে লাগে **n টি পালস**। ক্যারি শুরুতে 0।', 'Adding n bits takes **n pulses**. The carry starts at 0.'] },
  ] },
  { id: '41-2', topic: 41, blocks: [
    { t: 'h', x: ['সিরিয়াল অ্যাডার চালাও', 'Run the serial adder'] },
    { t: 'w', w: 'ser', cap: ['নীল ঘেরের বিট দুটি এখন যোগ হচ্ছে', 'The two bits in blue frames are being added now'] },
  ] },

  // ───── বিষয় ৪২
  { id: '42-1', topic: 42, open: true, blocks: [
    { t: 'p', x: ['দ্বিতীয় উপায়: প্রতিটি ঘরের জন্য **আলাদা** ফুল অ্যাডার। সবাই একসঙ্গে কাজ করে, তাই অপেক্ষা কমে।', 'The second way is a **separate** full adder for every column. They all work together, so there is less waiting.'] },
    { t: 'def', x: ['যে অ্যাডার প্রতিটি বিটের জন্য একটি করে ফুল অ্যাডার ব্যবহার করে সব বিট **একসঙ্গে** যোগ করে, তাকে **প্যারালাল অ্যাডার (Parallel Adder)** বলে।', 'A **parallel adder (প্যারালাল অ্যাডার)** uses one full adder per bit and adds all the bits **at once**.'] },
    { t: 'ul', x: [
      ['n বিটের জন্য লাগে n টি ফুল অ্যাডার।', 'n bits need n full adders.'],
      ['একটির $C_o$ যায় বামের পরেরটির $C_i$ তে। একে বলে **ক্যারি প্রবাহ (Carry Propagation)**।', 'The $C_o$ of one goes to the $C_i$ of the next on its left. This is **carry propagation (ক্যারি প্রবাহ)**.'],
      ['সবচেয়ে ডানেরটির $C_i = 0$। তাই সেখানে একটি হাফ অ্যাডারও চলে।', 'For the right-most one $C_i = 0$, so a half adder would do there.'],
      ['শেষ ক্যারি 1 হলে ফল এক বিট বড় হয়।', 'If the last carry is 1, the result is one bit longer.'],
    ] },
    { t: 'h', x: ['একটু অপেক্ষা থেকেই যায়', 'A little waiting remains'] },
    { t: 'p', x: ['সব বিট একসঙ্গে ঢোকে ঠিকই, কিন্তু বাঁ দিকের অ্যাডারকে ডানের ক্যারির জন্য একটু অপেক্ষা করতে হয়। এই দেরি কেবল কয়েকটি গেটের, পুরো একটি ক্লক পালসের নয়।', 'All the bits go in together, but an adder on the left must wait a moment for the carry from its right. The delay is only that of a few gates, not of a whole clock pulse for each bit.'] },
  ] },
  { id: '42-2', topic: 42, blocks: [
    { t: 'h', x: ['৪ বিটের প্যারালাল অ্যাডার', 'A 4-bit parallel adder'] },
    { t: 'w', w: 'par', cap: ['1111 ও 0001 যোগ করে ক্যারির পুরো পথটি দেখো', 'Add 1111 and 0001 to see the carry travel all the way'] },
    { t: 'mcq', x: [
      { q: ['৮ বিটের দুটি সংখ্যা যোগ করতে প্যারালাল অ্যাডারে কয়টি ফুল অ্যাডার লাগে?', 'How many full adders does a parallel adder need for two 8-bit numbers?'], o: [s('1'), s('4'), s('8'), s('16')], a: 2, w: ['প্রতি বিটে একটি, মোট 8টি। সর্বডানেরটির জায়গায় হাফ অ্যাডার দিলে 7টি ফুল ও 1টি হাফ।', 'One per bit, so 8. With a half adder at the right end it is 7 full and 1 half.'] },
    ] },
  ] },

  // ───── বিষয় ৪৩
  { id: '43-1', topic: 43, open: true, blocks: [
    { t: 'tbl', head: [['বিষয়', 'Point'], ['সিরিয়াল অ্যাডার', 'Serial adder'], ['প্যারালাল অ্যাডার', 'Parallel adder']], rows: [
      [['ফুল অ্যাডার', 'Full adders'], ['একটি', 'one'], ['প্রতি বিটে একটি', 'one per bit']],
      [['n বিটে সময়', 'Time for n bits'], ['n টি পালস', 'n pulses'], ['এক ধাপ', 'one step']],
      [['গতি', 'Speed'], ['ধীর', 'slow'], ['দ্রুত', 'fast']],
      [['বর্তনী ও খরচ', 'Circuit and cost'], ['ছোট, সস্তা', 'small, cheap'], ['বড়, খরচ বেশি', 'large, costs more']],
      [['ক্যারি', 'Carry'], ['ফ্লিপ-ফ্লপে জমা থাকে', 'kept in a flip-flop'], ['সরাসরি পরের অ্যাডারে যায়', 'goes straight to the next adder']],
      [['বর্তনীর ধরন', 'Kind of circuit'], ['পর্যায়ক্রমিক', 'sequential'], ['সমবায়', 'combinational']],
    ] },
    { t: 'h', x: ['পাশাপাশি চালিয়ে দেখো', 'Run them side by side'] },
    { t: 'w', w: 'race' },
    { t: 'p', x: ['আজকের কম্পিউটারে গতি জরুরি, তাই প্যারালাল পদ্ধতিই চলে।', 'Speed matters in today\'s computers, so the parallel way is used.'] },
  ] },
  { id: '43-2', topic: 43, title: ['অনুশীলন', 'Practice'], blocks: [
    { t: 'mcq', x: [
      { q: ['১৬ বিট যোগ করতে সিরিয়াল অ্যাডারের কয়টি পালস লাগে?', 'How many pulses does a serial adder need for 16 bits?'], o: [s('1'), s('4'), s('8'), s('16')], a: 3, w: ['প্রতি পালসে এক জোড়া বিট।', 'One pair of bits per pulse.'] },
    ] },
    { t: 'h', x: ['সৃজনশীল প্রশ্ন', 'Board-style question'] },
    { t: 'cq', x: { stem: ['রাফি একটি খেলনা ক্যালকুলেটর বানাবে, দাম কম হওয়া চাই। মিতু বানাবে আবহাওয়ার হিসাবের যন্ত্র, সেখানে প্রতি সেকেন্ডে কোটি কোটি যোগ লাগে।', 'Rafi wants to build a toy calculator that must be cheap. Mitu is building a weather computer that needs millions of additions every second.'], parts: [
      { q: ['ক. ক্যারি প্রবাহ কী?', 'a. What is carry propagation?'], a: ['প্যারালাল অ্যাডারে এক ঘরের ক্যারি পরের ঘরের ফুল অ্যাডারে যাওয়াকে ক্যারি প্রবাহ বলে।', 'The passing of the carry from one full adder to the next in a parallel adder.'] },
      { q: ['খ. সিরিয়াল অ্যাডারে ফ্লিপ-ফ্লপ লাগে কেন?', 'b. Why does a serial adder need a flip-flop?'], a: ['এক পালসের ক্যারি পরের পালসে লাগে। ফুল অ্যাডার নিজে কিছু মনে রাখে না, তাই ফ্লিপ-ফ্লপ তা ধরে রাখে।', 'The carry of one pulse is needed in the next. The full adder has no memory, so a flip-flop keeps it.'] },
      { q: ['গ. 1011 ও 0110 সিরিয়াল পদ্ধতিতে যোগ করে প্রতি পালসের S ও ক্যারি দেখাও।', 'c. Add 1011 and 0110 serially, showing S and the carry for each pulse.'], a: ['পালস ১: 1 + 0 + 0, S = 1, ক্যারি 0। পালস ২: 1 + 1 + 0, S = 0, ক্যারি 1। পালস ৩: 0 + 1 + 1, S = 0, ক্যারি 1। পালস ৪: 1 + 0 + 1, S = 0, ক্যারি 1। ফল 10001, দশমিকে 17।', 'Pulse 1: 1 + 0 + 0, S = 1, carry 0. Pulse 2: 1 + 1 + 0, S = 0, carry 1. Pulse 3: 0 + 1 + 1, S = 0, carry 1. Pulse 4: 1 + 0 + 1, S = 0, carry 1. The result is 10001, or 17.'] },
      { q: ['ঘ. কার জন্য কোন অ্যাডার উপযুক্ত? যুক্তি দাও।', 'd. Which adder suits whom? Give reasons.'], a: ['রাফির জন্য সিরিয়াল: একটিমাত্র ফুল অ্যাডার, তাই সস্তা, আর মানুষের চোখে কয়েক পালসের দেরি ধরা পড়ে না। মিতুর জন্য প্যারালাল: যন্ত্রাংশ বেশি লাগলেও প্রতি যোগে n পালস অপেক্ষা করতে হয় না।', 'Serial for Rafi: one full adder keeps it cheap, and nobody notices a delay of a few pulses. Parallel for Mitu: it needs more parts, but there is no waiting n pulses for each addition.'] },
    ] } },
    { t: 'sum', x: ['সিরিয়াল বাঁচায় যন্ত্রাংশ, প্যারালাল বাঁচায় সময়।', 'Serial saves parts; parallel saves time.'] },
  ] },

  // ───── পুনরালোচনা
  { id: 'rev-7', title: ['সূত্রপত্র: অ্যাডার', 'Formula sheet: adders'], open: true, blocks: [
    { t: 'tbl', head: [['অ্যাডার', 'Adder'], ['যোগফল', 'Sum'], ['ক্যারি', 'Carry']], rows: [
      [['হাফ', 'Half'], s('$S = A⊕B$'), s('$C = A.B$')],
      [['ফুল', 'Full'], s('$S = A⊕B⊕C_i$'), s('$C_o = A.B+B.C_i+A.C_i$')],
      [['দুই হাফ অ্যাডারে', 'From two halves'], s('$S = S_1⊕C_i$'), s('$C_o = C_1+C_2$')],
    ] },
    { t: 'h', x: ['গেটের হিসাব', 'Gate counts'] },
    { t: 'tbl', head: [['অ্যাডার', 'Adder'], ['সাধারণ গেটে', 'Ordinary gates'], ['শুধু NAND', 'NAND only'], ['শুধু NOR', 'NOR only']], rows: [
      [['হাফ', 'Half'], ['১ XOR, ১ AND', '1 XOR, 1 AND'], s('5'), s('5')], [['ফুল', 'Full'], ['২ XOR, ৩ AND, ১ OR', '2 XOR, 3 AND, 1 OR'], s('9'), s('9')], [['দুই হাফে ফুল', 'Two halves'], ['২ XOR, ২ AND, ১ OR', '2 XOR, 2 AND, 1 OR'], s('9'), s('9')],
    ] },
    { t: 'h', x: ['n বিটের যোগ', 'Adding n bits'] },
    { t: 'tbl', head: [['ধরন', 'Kind'], ['ফুল অ্যাডার', 'Full adders'], ['পালস', 'Pulses']], rows: [[['সিরিয়াল', 'Serial'], s('1'), s('n')], [['প্যারালাল', 'Parallel'], s('n'), s('1')]] },
    { t: 'h', x: ['দ্রুত ঝালাই', 'Quick revision'] },
    { t: 'ul', x: [
      ['1 এর সংখ্যা বিজোড় হলে S = 1, দুই বা তার বেশি হলে ক্যারি 1।', 'S = 1 for an odd number of 1s; the carry is 1 for two or more.'],
      ['ফুল অ্যাডারে $C_i = 0$ দিলে হাফ অ্যাডার।', 'A full adder with $C_i = 0$ is a half adder.'],
    ] },
  ] },
  { id: 'test-13', title: ['অনুশীলন পরীক্ষা: অ্যাডার', 'Practice test: adders'], open: true, blocks: [
    { t: 'mcq', x: [
      { q: ['হাফ অ্যাডারের যোগফল কোন গেটের আউটপুটের সমান?', 'The sum of a half adder is the output of which gate?'], o: [s('AND'), s('OR'), s('XOR'), s('XNOR')], a: 2, w: ['ইনপুট আলাদা হলে 1, তাই XOR।', 'It is 1 when the inputs differ, so XOR.'] },
      { q: ['ফুল অ্যাডারের সত্যক সারণিতে $C_o = 1$ কয়টি সারিতে?', 'In how many rows of the full adder table is $C_o = 1$?'], o: [s('2'), s('3'), s('4'), s('5')], a: 2, w: ['011, 101, 110 ও 111, মোট 4টি।', '011, 101, 110 and 111, so 4.'] },
      { q: ['দুটি হাফ অ্যাডারে তৈরি ফুল অ্যাডারে $A = 0$, $B = 1$, $C_i = 1$। $C_1$ ও $C_2$ কত?', 'In a full adder from two half adders $A = 0$, $B = 1$, $C_i = 1$. What are $C_1$ and $C_2$?'], o: [s('0, 0'), s('0, 1'), s('1, 0'), s('1, 1')], a: 1, w: ['$C_1 = A.B$ তাই 0। $S_1 = 1$, আর $C_2 = S_1.C_i$ তাই 1।', '$C_1 = A.B$ is 0. $S_1 = 1$, so $C_2 = S_1.C_i$ is 1.'] },
      { q: ['শুধু NOR দিয়ে হাফ অ্যাডার বানাতে কমপক্ষে কয়টি গেট লাগে?', 'What is the least number of NOR gates for a half adder?'], o: [s('3'), s('4'), s('5'), s('6')], a: 2, w: ['দুটি পূরক, ক্যারি, $(A+B)\'$ ও যোগফল: মোট 5টি।', 'Two complements, the carry, $(A+B)\'$ and the sum: 5 in all.'] },
    ] },
  ] },
  { id: 'test-14', title: ['অনুশীলন পরীক্ষা: অ্যাডার', 'Practice test: adders'], blocks: [
    { t: 'mcq', from: 5, x: [
      { q: ['সিরিয়াল অ্যাডারে ক্যারি কোথায় জমা থাকে?', 'Where is the carry kept in a serial adder?'], o: [['OR গেটে', 'in an OR gate'], ['ফ্লিপ-ফ্লপে', 'in a flip-flop'], ['ডিকোডারে', 'in a decoder'], ['যোগফলের রেজিস্টারে', 'in the sum register']], a: 1, w: ['এক বিট মনে রাখতে একটি D ফ্লিপ-ফ্লপই যথেষ্ট।', 'One D flip-flop is enough to remember one bit.'] },
      { q: ['1111 ও 0001 এর যোগফল কত?', 'What is 1111 plus 0001?'], o: [s('0000'), s('1110'), s('10000'), s('11111')], a: 2, w: ['15 + 1 = 16, বাইনারিতে 10000। শেষ ক্যারিটি বাদ দিলে ভুল হবে।', '15 + 1 = 16, which is 10000. Do not drop the last carry.'] },
      { q: ['প্যারালাল অ্যাডারের সবচেয়ে ডানের ফুল অ্যাডারে $C_i$ কত?', 'What is $C_i$ of the right-most full adder in a parallel adder?'], o: [s('0'), s('1'), ['আগের যোগের ক্যারি', 'the carry of the last addition'], ['অনির্ধারিত', 'undefined']], a: 0, w: ['তার ডানে কোনো ঘর নেই, তাই কোনো ক্যারি আসে না।', 'There is no column to its right, so no carry comes in.'] },
      { q: ['কোন যন্ত্রাংশ সিরিয়াল অ্যাডারে লাগে, কিন্তু প্যারালাল অ্যাডারের যোগে লাগে না?', 'Which part does a serial adder need that parallel addition does not?'], o: [['XOR গেট', 'XOR gate'], ['ফুল অ্যাডার', 'full adder'], ['AND গেট', 'AND gate'], ['ক্লক পালস', 'clock pulse']], a: 3, w: ['প্যারালাল অ্যাডার সমবায় বর্তনী, ইনপুট দিলেই ফল আসে।', 'A parallel adder is combinational: give the inputs and the result appears.'] },
    ] },
    { t: 'p', x: ['দুই পৃষ্ঠায় ৮টির মধ্যে ৬টির কম ঠিক হলে ৩৫ ও ৩৬ নম্বর বিষয় আরেকবার পড়ো।', 'Fewer than 6 of 8 right? Read topics 35 and 36 again.'] },
  ] },
]
